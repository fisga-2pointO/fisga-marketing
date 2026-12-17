// Spotting crawlers that run JavaScript.
//
// Most crawlers never reach this code at all: GPTBot, Googlebot's plain
// fetcher and ordinary scrapers do not execute scripts, so the beacon never
// fires for them. They are counted from the server logs instead, by
// scripts/import-crawler-hits.mjs.
//
// A handful do run a real browser engine, and those land in our numbers
// looking exactly like people. Baidu's renderer is the one that matters here:
// it was responsible for the great majority of recorded "visits" on fisga.co,
// and because each rendered page gets a fresh browsing context, every single
// page view arrived as its own session. That is what made the visit count
// nearly equal the page view count, and it made the dashboard badly wrong.
//
// This is deliberately conservative. It only matches crawlers that say what
// they are. Nothing here tries to catch a crawler pretending to be a person:
// that needs signals the browser cannot give us honestly, and guessing would
// throw away real visitors, which is far worse than counting a few extra bots.

/** Crawlers that identify themselves, ordered so specific names win. */
const SIGNATURES: Array<[RegExp, string]> = [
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
    [/CCBot/i, "CCBot"],
    [/HeadlessChrome/i, "HeadlessChrome"],
    // Anything else that calls itself a bot. Last, so it never shadows a name
    // above, and broad enough to catch crawlers we have not met yet.
    [/\b(bot|spider|crawler)\b/i, "other"],
];

/**
 * The crawler's name, or null for anything that does not declare itself.
 *
 * Null means "no reason to think this is a crawler", not "definitely a
 * person". Treat it as the best available signal, not proof.
 */
export function botName(ua?: string): string | null {
    const s = ua ?? (typeof navigator === "undefined" ? "" : navigator.userAgent);
    if (!s) return null;
    for (const [re, name] of SIGNATURES) {
        if (re.test(s)) return name;
    }
    return null;
}
