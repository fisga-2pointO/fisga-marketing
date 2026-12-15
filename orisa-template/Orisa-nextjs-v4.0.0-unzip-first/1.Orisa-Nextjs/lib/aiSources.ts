// Which visits arrived from an AI assistant.
//
// Two different things get called "LLM traffic". This file is about the one we
// can actually see: a person who asked an assistant a question, got an answer
// mentioning Fisga, and clicked through. Those load the page and run the
// beacon like any other visitor.
//
// The other kind, the crawlers that read the site to build those answers, never
// run JavaScript and so never appear here. They are only visible in the server
// or CDN logs.

const ASSISTANTS: { name: string; hosts: string[] }[] = [
    { name: "ChatGPT", hosts: ["chatgpt.com", "chat.openai.com", "openai.com"] },
    { name: "Perplexity", hosts: ["perplexity.ai"] },
    { name: "Claude", hosts: ["claude.ai", "anthropic.com"] },
    { name: "Gemini", hosts: ["gemini.google.com", "bard.google.com"] },
    { name: "Copilot", hosts: ["copilot.microsoft.com", "bing.com"] },
    { name: "You.com", hosts: ["you.com"] },
    { name: "Poe", hosts: ["poe.com"] },
    { name: "Grok", hosts: ["grok.com", "x.ai"] },
    { name: "DeepSeek", hosts: ["chat.deepseek.com", "deepseek.com"] },
    { name: "Mistral", hosts: ["chat.mistral.ai"] },
];

/** Strip a leading www. and lower case, so "www.Perplexity.ai" matches. */
function tidyHost(value: string): string {
    return value.trim().toLowerCase().replace(/^www\./, "");
}

/**
 * The assistant a visit came from, or null.
 *
 * Checks the referring host and the campaign source, because OpenAI now tags
 * its outbound links with utm_source=chatgpt.com, which arrives as a campaign
 * rather than as a referrer.
 */
export function assistantFor(
    refHost: string | null,
    utmSource: string | null
): string | null {
    for (const candidate of [refHost, utmSource]) {
        if (!candidate) continue;
        const host = tidyHost(candidate);
        for (const a of ASSISTANTS) {
            if (a.hosts.some((h) => host === h || host.endsWith(`.${h}`))) return a.name;
        }
    }
    return null;
}

export const ASSISTANT_NAMES = ASSISTANTS.map((a) => a.name);
