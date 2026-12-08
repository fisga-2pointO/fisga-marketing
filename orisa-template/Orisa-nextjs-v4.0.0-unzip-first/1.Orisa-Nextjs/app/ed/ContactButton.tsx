"use client";

/* Same anti-scraping approach as EmailButton: nothing gets assembled until
   click time, and nothing is written anywhere as a plain address or phone
   number. Char codes are used instead of string literals so a minifier
   can't constant-fold them back into a scrapeable value. */

export type ContactButtonProps = {
    label: string;
    className: string;
    style?: React.CSSProperties;
} & (
    | { kind: "email"; userCodes: number[] }
    | { kind: "tel"; digitCodes: number[] }
);

export default function ContactButton(props: ContactButtonProps) {
    const { label, className, style } = props;
    return (
        <button
            type="button"
            className={className}
            style={style}
            onClick={() => {
                if (props.kind === "email") {
                    const user = String.fromCharCode(...props.userCodes);
                    const host = typeof window !== "undefined" ? window.location.hostname.replace(/^www\./, "") : "fisga.co";
                    window.location.href = "mailto:" + user + String.fromCharCode(64) + host;
                } else {
                    const digits = String.fromCharCode(...props.digitCodes);
                    window.location.href = "tel:+" + digits;
                }
            }}
        >
            {label}
        </button>
    );
}
