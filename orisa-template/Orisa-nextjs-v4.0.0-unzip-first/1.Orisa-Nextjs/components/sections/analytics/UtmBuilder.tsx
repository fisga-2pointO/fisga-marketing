"use client";

import { useMemo, useState } from "react";
import styles from "./analytics.module.css";

const SITE = "https://www.fisga.co";

// The pages worth sending campaign traffic to. Anything else can be typed in.
const DESTINATIONS = [
    { value: "/", label: "Home" },
    { value: "/contact", label: "Contact" },
    { value: "/case-studies", label: "Case studies" },
    { value: "/methodology", label: "Methodology" },
    { value: "/faq", label: "FAQ" },
    { value: "/learn", label: "Learn" },
    { value: "/ed", label: "Ed's card" },
    { value: "/luis", label: "Luis's card" },
];

// Offered as suggestions, not a closed list. Consistency is the whole point:
// "LinkedIn" and "linkedin" would otherwise show up as two different sources.
const SOURCES = ["linkedin", "newsletter", "email", "business-card", "greenbook", "quirks", "podcast", "referral"];
const MEDIUMS = ["social", "email", "print", "directory", "paid", "referral", "qr"];

/** Lower case, spaces to hyphens, nothing exotic. Keeps reports from fragmenting. */
function tidy(value: string): string {
    return value
        .trim()
        .toLowerCase()
        .replace(/\s+/g, "-")
        .replace(/[^a-z0-9._-]/g, "");
}

export default function UtmBuilder() {
    const [destination, setDestination] = useState("/");
    const [custom, setCustom] = useState("");
    const [source, setSource] = useState("");
    const [medium, setMedium] = useState("");
    const [campaign, setCampaign] = useState("");
    const [content, setContent] = useState("");
    const [copied, setCopied] = useState(false);

    const path = destination === "other" ? custom : destination;

    const url = useMemo(() => {
        const clean = path.startsWith("/") ? path : `/${path}`;
        const params = new URLSearchParams();
        if (tidy(source)) params.set("utm_source", tidy(source));
        if (tidy(medium)) params.set("utm_medium", tidy(medium));
        if (tidy(campaign)) params.set("utm_campaign", tidy(campaign));
        if (tidy(content)) params.set("utm_content", tidy(content));
        const q = params.toString();
        return `${SITE}${clean === "/" ? "/" : clean}${q ? `?${q}` : ""}`;
    }, [path, source, medium, campaign, content]);

    const ready = Boolean(tidy(source) && tidy(medium) && tidy(campaign));

    async function copy() {
        try {
            await navigator.clipboard.writeText(url);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 2500);
        } catch {
            // Clipboard refused (older browsers, or a permissions policy).
            // The URL is on screen and selectable, so nothing is lost.
            setCopied(false);
        }
    }

    return (
        <section className={styles.panel} aria-labelledby="utm-heading">
            <div className={styles.panelHead}>
                <h2 className={styles.panelTitle} id="utm-heading">
                    Make a tracked link
                </h2>
                <span className={styles.panelNote}>Tags are tidied automatically</span>
            </div>

            <div className={styles.panelBody}>
              <div className={styles.fieldGrid}>
                <label className={`${styles.field} ${styles.fieldWide}`}>
                    <span className={styles.label}>Where should it go?</span>
                    <select
                        className={styles.select}
                        value={destination}
                        onChange={(e) => setDestination(e.target.value)}
                    >
                        {DESTINATIONS.map((d) => (
                            <option key={d.value} value={d.value}>
                                {d.label} ({d.value})
                            </option>
                        ))}
                        <option value="other">Another page on fisga.co</option>
                    </select>
                </label>

                {destination === "other" && (
                    <label className={`${styles.field} ${styles.fieldWide}`}>
                        <span className={styles.label}>
                            Which page?
                            <span className={styles.hint}>For example /case-studies/go-to-market-pricing-porsche-912</span>
                        </span>
                        <input
                            className={styles.input}
                            type="text"
                            value={custom}
                            onChange={(e) => setCustom(e.target.value)}
                            placeholder="/some-page"
                        />
                    </label>
                )}

                <label className={styles.field}>
                    <span className={styles.label}>
                        Where are you posting it?
                        <span className={styles.hint}>The site or place people will click it from</span>
                    </span>
                    <input
                        className={styles.input}
                        type="text"
                        list="utm-sources"
                        value={source}
                        onChange={(e) => setSource(e.target.value)}
                        placeholder="linkedin"
                    />
                    <datalist id="utm-sources">
                        {SOURCES.map((s) => (
                            <option key={s} value={s} />
                        ))}
                    </datalist>
                </label>

                <label className={styles.field}>
                    <span className={styles.label}>
                        How are they getting it?
                        <span className={styles.hint}>A post, an email, something printed</span>
                    </span>
                    <input
                        className={styles.input}
                        type="text"
                        list="utm-mediums"
                        value={medium}
                        onChange={(e) => setMedium(e.target.value)}
                        placeholder="social"
                    />
                    <datalist id="utm-mediums">
                        {MEDIUMS.map((m) => (
                            <option key={m} value={m} />
                        ))}
                    </datalist>
                </label>

                <label className={styles.field}>
                    <span className={styles.label}>
                        Which push is this?
                        <span className={styles.hint}>Use the same name on every link in the same campaign</span>
                    </span>
                    <input
                        className={styles.input}
                        type="text"
                        value={campaign}
                        onChange={(e) => setCampaign(e.target.value)}
                        placeholder="cookie-study-launch"
                    />
                </label>

                <label className={styles.field}>
                    <span className={styles.label}>
                        Which version? <span className={styles.hint}>Optional. Use it to tell two posts apart.</span>
                    </span>
                    <input
                        className={styles.input}
                        type="text"
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        placeholder="carousel-a"
                    />
                </label>

              </div>

                <p className={styles.label} id="utm-output-label">
                    Your link
                </p>
                <output className={styles.output} aria-labelledby="utm-output-label">
                    {url}
                </output>

                <div className={styles.outputRow}>
                    <button type="button" className={styles.button} onClick={copy} disabled={!ready}>
                        Copy link
                    </button>
                    <span className={styles.copied} role="status">
                        {copied ? "Copied." : !ready ? "Fill in the three questions above." : ""}
                    </span>
                </div>
            </div>
        </section>
    );
}
