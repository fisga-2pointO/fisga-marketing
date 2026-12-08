"use client";

/* The address is assembled at click time rather than written anywhere
   as "ed@fisga.co" or "mailto:ed@...": the user part comes from char
   codes (not a plain string a minifier could constant-fold back
   together) and the domain comes from the page's own hostname at
   runtime, not a literal. So no scraper reading the built HTML or JS
   -- even post-minification -- finds a usable address to harvest.
   Anyone with a real browser still gets a normal mail-client popup. */

function buildMailto() {
    const user = String.fromCharCode(101, 100);
    const host = typeof window !== "undefined" ? window.location.hostname.replace(/^www\./, "") : "fisga.co";
    return "mailto:" + user + String.fromCharCode(64) + host;
}

export default function EmailButton({ label, className, style }: { label: string; className: string; style?: React.CSSProperties }) {
    return (
        <button
            type="button"
            className={className}
            style={style}
            onClick={() => {
                window.location.href = buildMailto();
            }}
        >
            {label}
        </button>
    );
}
