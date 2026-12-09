import type { MetadataRoute } from "next";

export const dynamic = "force-static";

// Named explicitly (instead of relying on the "*" rule below to cover them)
// so an AI search/answer engine's crawler sees an unambiguous allow for this
// site, rather than inferring it from a wildcard.
const AI_SEARCH_USER_AGENTS = [
    "GPTBot",
    "ChatGPT-User",
    "OAI-SearchBot",
    "ClaudeBot",
    "Claude-Web",
    "Claude-SearchBot",
    "anthropic-ai",
    "PerplexityBot",
    "Perplexity-User",
    "Google-Extended",
    "Applebot-Extended",
    "Amazonbot",
    "cohere-ai",
    "meta-externalagent",
    "CCBot",
];

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            {
                userAgent: "*",
                allow: "/",
            },
            {
                userAgent: AI_SEARCH_USER_AGENTS,
                allow: "/",
            },
        ],
        sitemap: "https://www.fisga.co/sitemap.xml",
    };
}
