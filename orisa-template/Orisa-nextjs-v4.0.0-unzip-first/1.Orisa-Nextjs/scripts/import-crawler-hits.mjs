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
//     node scripts/import-crawler-hits.mjs            # the whole available log
//     node scripts/import-crawler-hits.mjs --dry-run  # print, write nothing
//
// Needs the Railway CLI logged in (`railway whoami`) and the project linked.
// Re-running over an overlapping window is safe: duplicates are ignored by a
// unique index on (ts, ip, path).
//
// HOW FAR BACK IT CAN SEE, which is less than you would expect:
// Railway serves only the running container's own log, and caps a single
// request at 5000 lines. A deploy starts a new container and the old log is
// gone. In practice that is about a day of traffic, less after a busy day, and
// nothing at all from before the last deploy. `--since 7d` does not reach any
// further back than `--since 24h`; it just asks for a window the log cannot
// fill. So run this daily to keep a history, and run it before deploying
// anything, or that day's crawler activity is lost for good. The script prints
// the span it actually read, which is the figure to trust.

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
// Railway rejects anything above 5000 with an opaque "Error in limit" message.
const LINE_CAP = 5000;
const LINES = String(Math.min(Number(valueOf("--lines") ?? LINE_CAP) || LINE_CAP, LINE_CAP));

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
    // Two rows of the same window with the same key would collide on the
    // unique index and take the whole batch down with them, so collapse them
    // here. Rows already stored from an earlier run are dropped by the
    // crawler_hits_skip_dupe trigger instead; this script cannot check for
    // them, because the public key may insert but not read.
    const seen = new Set();
    const fresh = rows.filter((r) => {
        const key = `${r.ts}|${r.ip}|${r.path}`;
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
    });

    let written = 0;
    for (let i = 0; i < fresh.length; i += 500) {
        const batch = fresh.slice(i, i + 500);
        // A plain insert, deliberately not PostgREST's `?on_conflict=` upsert.
        // That spelling is ON CONFLICT DO UPDATE underneath, so it demands an
        // update policy, and granting one would let anyone holding this public
        // key rewrite stored rows rather than only add to them.
        const res = await fetch(`${SUPABASE_URL}/rest/v1/crawler_hits`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                apikey: SUPABASE_KEY,
                Authorization: `Bearer ${SUPABASE_KEY}`,
                Prefer: "return=minimal",
            },
            body: JSON.stringify(batch),
        });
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

// Report the span actually read, not the span asked for: the log is usually
// shorter than the request, and a figure without its range invites trust it
// has not earned.
const stamps = rows.map((r) => r.ts).sort();
const spanned = stamps.length
    ? `${stamps[0]} to ${stamps[stamps.length - 1]}`
    : "nothing in range";
console.log(`Asked for: last ${SINCE}`);
console.log(`Actually read: ${spanned}`);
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
