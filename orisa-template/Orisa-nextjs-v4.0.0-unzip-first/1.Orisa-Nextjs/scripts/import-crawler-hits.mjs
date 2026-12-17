#!/usr/bin/env node
//
// Read Caddy's access logs off Railway and record every declared crawler in
// Supabase, so the dashboard can show the crawlers the page beacon can never
// see.
//
// The beacon only fires where JavaScript runs. GPTBot, OAI-SearchBot,
// Googlebot's plain fetcher and most others never execute a script, so from
// the dashboard's point of view they do not exist. That is why the site showed
// no AI activity at all while the logs showed GPTBot reading the sitemap.
//
// Usage, from this directory:
//
//     node scripts/import-crawler-hits.mjs            # last 24h
//     node scripts/import-crawler-hits.mjs --since 7d
//     node scripts/import-crawler-hits.mjs --dry-run  # print, write nothing
//
// Needs the Railway CLI logged in (`railway whoami`) and the project linked.
// Re-running over an overlapping window is safe: duplicates are ignored by a
// unique index on (ts, ip, path).

import { execFile } from "node:child_process";
import { promisify } from "node:util";

const run = promisify(execFile);

const SUPABASE_URL =
    process.env.NEXT_PUBLIC_SUPABASE_URL || "https://yakrfqkobcqwznherhph.supabase.co";
const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const SERVICE = process.env.RAILWAY_SERVICE || "fisga-marketing";

const args = process.argv.slice(2);
const DRY = args.includes("--dry-run");
const SINCE = valueOf("--since") ?? "24h";
const LINES = valueOf("--lines") ?? "5000";

function valueOf(flag) {
    const i = args.indexOf(flag);
    return i >= 0 ? args[i + 1] : undefined;
}

// Ordered so a specific name wins over the generic /bot/ catch-all below it.
// Keep in step with lib/botCheck.ts.
const SIGNATURES = [
    [/Baiduspider-render/i, "Baiduspider-render"],
    [/Baiduspider/i, "Baiduspider"],
    [/Googlebot/i, "Googlebot"],
    [/bingbot|BingPreview/i, "bingbot"],
    [/YandexBot/i, "YandexBot"],
    [/DuckDuckBot|DuckAssistBot/i, "DuckDuckBot"],
    [/Applebot/i, "Applebot"],
    [/Amazonbot/i, "Amazonbot"],
    [/Bytespider/i, "Bytespider"],
    [/GPTBot/i, "GPTBot"],
    [/OAI-SearchBot/i, "OAI-SearchBot"],
    [/ChatGPT-User/i, "ChatGPT-User"],
    [/ClaudeBot|Claude-Web|Claude-SearchBot|anthropic-ai/i, "ClaudeBot"],
    [/PerplexityBot|Perplexity-User/i, "PerplexityBot"],
    [/meta-externalagent|facebookexternalhit/i, "Meta"],
    [/AhrefsBot/i, "AhrefsBot"],
    [/SemrushBot/i, "SemrushBot"],
    [/SiteAuditBot/i, "SiteAuditBot"],
    [/CCBot/i, "CCBot"],
    [/\b(bot|spider|crawler)\b/i, "other"],
];

function botName(ua) {
    if (!ua) return null;
    for (const [re, name] of SIGNATURES) if (re.test(ua)) return name;
    return null;
}

// Our own tooling, which is not traffic and must never be recorded as such.
const OURS = /Claude\/|curl\//i;

// Assets are noise here. One page read by a crawler pulls dozens of them, and
// what matters is which pages it read, not how many images came with them.
const ASSET = /\.(js|css|png|jpe?g|svg|webp|ico|woff2?|ttf|map|mp4)$/i;

const LINE = /ts=(\d+\.\d+).*?request=(\{.*?\}\}) bytes_read=\d+ user_id="[^"]*" duration=[\d.]+ size=\d+ status=(\d+)/g;

async function fetchLogs() {
    const { stdout } = await run(
        "railway",
        ["logs", "--service", SERVICE, "--since", SINCE, "--lines", LINES],
        { maxBuffer: 256 * 1024 * 1024 },
    );
    return stdout;
}

function parse(text) {
    const out = [];
    for (const m of text.matchAll(LINE)) {
        let req;
        try {
            req = JSON.parse(m[2]);
        } catch {
            continue; // a truncated or interleaved line, not worth failing over
        }
        const ua = req.headers?.["User-Agent"]?.[0] ?? "";
        if (OURS.test(ua)) continue;
        const bot = botName(ua);
        if (!bot) continue;

        const path = (req.uri ?? "").split("?")[0];
        if (!path || ASSET.test(path)) continue;

        out.push({
            ts: new Date(Math.round(Number(m[1]) * 1000)).toISOString(),
            bot,
            // Always a string, never null: the dedupe index treats NULLs as
            // distinct, which would let duplicates through.
            ip: req.client_ip ?? "",
            path: path.slice(0, 512),
            status: Number(m[3]),
            ua: ua.slice(0, 512),
        });
    }
    return out;
}

async function push(rows) {
    if (!SUPABASE_KEY) {
        throw new Error(
            "NEXT_PUBLIC_SUPABASE_ANON_KEY is not set. Export it, or run with --dry-run.",
        );
    }
    let written = 0;
    for (let i = 0; i < rows.length; i += 500) {
        const batch = rows.slice(i, i + 500);
        const res = await fetch(
            `${SUPABASE_URL}/rest/v1/crawler_hits?on_conflict=ts,ip,path`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    apikey: SUPABASE_KEY,
                    Authorization: `Bearer ${SUPABASE_KEY}`,
                    // Re-importing an overlapping window is expected, so a row
                    // that is already there is a no-op rather than an error.
                    Prefer: "resolution=ignore-duplicates,return=minimal",
                },
                body: JSON.stringify(batch),
            },
        );
        if (!res.ok) {
            throw new Error(`Supabase refused the batch: ${res.status} ${await res.text()}`);
        }
        written += batch.length;
    }
    return written;
}

const text = await fetchLogs();
const rows = parse(text);

const byBot = new Map();
for (const r of rows) byBot.set(r.bot, (byBot.get(r.bot) ?? 0) + 1);

console.log(`Window: last ${SINCE}`);
console.log(`Crawler page requests found: ${rows.length}`);
for (const [bot, n] of [...byBot].sort((a, b) => b[1] - a[1])) {
    console.log(`  ${String(n).padStart(5)}  ${bot}`);
}

if (!rows.length) {
    console.log("Nothing to import.");
} else if (DRY) {
    console.log("\n--dry-run, nothing written. Sample:");
    for (const r of rows.slice(0, 5)) console.log(`  ${r.ts}  ${r.bot}  ${r.path}`);
} else {
    const n = await push(rows);
    console.log(`\nSent ${n} rows. Duplicates were ignored, so the stored count may be lower.`);
}
