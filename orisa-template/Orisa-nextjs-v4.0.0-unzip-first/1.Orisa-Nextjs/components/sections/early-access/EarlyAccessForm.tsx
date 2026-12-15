"use client";

import { useState, type FormEvent } from "react";
import { GOOGLE_SHEETS_ENDPOINT } from "@/lib/leadFormEndpoint";
import { firstTouch } from "@/lib/analytics";

// Early Access lead-capture form, used in both the hero and the closing CTA.

const ROLE_OPTIONS = [
    "Independent consultant",
    "Agency or consultancy",
    "Brand or operator",
    "Investor or advisor",
];

// Placeholder and disposable-inbox domains, blocked so early-access requests
// come from a real work email. Free providers (Gmail, Yahoo, etc.) are
// allowed, since plenty of legitimate consultants use personal email.
const DISPOSABLE_EMAIL_DOMAINS = new Set([
    "example.com", "example.org", "example.net", "test.com", "test.org",
    "mailinator.com", "guerrillamail.com", "guerrillamail.info", "10minutemail.com",
    "10minutemail.net", "tempmail.com", "temp-mail.org", "throwawaymail.com",
    "yopmail.com", "trashmail.com", "getnada.com", "dispostable.com",
    "fakeinbox.com", "sharklasers.com", "maildrop.cc", "mintemail.com",
    "mailnesia.com", "spamgourmet.com", "mohmal.com", "mytemp.email",
    "emailondeck.com", "moakt.com", "inboxkitten.com", "burnermail.io",
    "discard.email", "spambog.com",
]);

function isDisposableEmail(email: string): boolean {
    const domain = email.split("@")[1]?.toLowerCase().trim();
    return !!domain && DISPOSABLE_EMAIL_DOMAINS.has(domain);
}

const ARROW_SVG = (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
        <path
            d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
            fill="currentColor"
        />
    </svg>
);

type Status = "idle" | "sending" | "sent" | "error";

export default function EarlyAccessForm({ idPrefix }: { idPrefix: string }) {
    const [status, setStatus] = useState<Status>("idle");
    const [emailError, setEmailError] = useState<string | null>(null);

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const form = e.currentTarget;
        const data = new FormData(form);
        const name = String(data.get("name") || "");
        const company = String(data.get("company") || "");
        const email = String(data.get("email") || "");
        const role = String(data.get("role") || "");

        // Honeypot: real visitors never see or fill this field; a bot that
        // auto-fills every input will. Pretend success so it doesn't learn
        // it was caught, without actually sending anything anywhere.
        if (data.get("website")) {
            setStatus("sent");
            form.reset();
            return;
        }

        if (isDisposableEmail(email)) {
            setEmailError("Please use a real work email, not a disposable or placeholder address.");
            return;
        }
        setEmailError(null);

        if (!GOOGLE_SHEETS_ENDPOINT) {
            const body = `Company: ${company}\nRole: ${role}`;
            window.location.href = `mailto:hello@fisga.co?subject=${encodeURIComponent(
                "Early access request: " + name
            )}&body=${encodeURIComponent(body)}`;
            return;
        }

        setStatus("sending");
        try {
            // Apps Script Web Apps don't return CORS headers, so the response
            // is opaque (mode: "no-cors"). A resolved fetch is the only signal
            // we get; Apps Script itself logs/report failures on their side.
            await fetch(GOOGLE_SHEETS_ENDPOINT, {
                method: "POST",
                mode: "no-cors",
                headers: { "Content-Type": "application/x-www-form-urlencoded" },
                body: new URLSearchParams({ form: "early_access", name, company, email, role, ...firstTouch() }),
            });
            setStatus("sent");
            form.reset();
        } catch {
            setStatus("error");
        }
    }

    if (status === "sent") {
        return (
            <div
                className="p-30"
                style={{ background: "rgba(235,252,114,0.08)", border: "1px solid var(--at-theme-primary)", borderRadius: 12 }}
                role="status"
            >
                <p className="fz-font-lg fw-600 mb-2" style={{ color: "var(--at-theme-primary)" }}>
                    Request received
                </p>
                <p className="fz-font-md neutral-100 mb-0">
                    You&apos;re on the list. Expect a message from us personally.
                </p>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} noValidate className="d-flex flex-column gap-3">
            <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0, pointerEvents: "none" }}
            />
            <input
                type="text"
                name="name"
                id={`${idPrefix}-name`}
                placeholder="Your name"
                required
                autoComplete="name"
                aria-label="Your name"
                className="bg-neutral-900 neutral-0 px-4 border-0 rounded-3 w-100"
            />
            <input
                type="text"
                name="company"
                id={`${idPrefix}-company`}
                placeholder="Company or consultancy"
                required
                autoComplete="organization"
                aria-label="Company or consultancy"
                className="bg-neutral-900 neutral-0 px-4 border-0 rounded-3 w-100"
            />
            <input
                type="email"
                name="email"
                id={`${idPrefix}-email`}
                placeholder="Your work email"
                required
                autoComplete="email"
                aria-label="Your work email"
                aria-invalid={emailError ? true : undefined}
                onChange={() => emailError && setEmailError(null)}
                className="bg-neutral-900 neutral-0 px-4 border-0 rounded-3 w-100"
            />
            {emailError && (
                <p className="fz-font-sm mb-0" style={{ color: "#ff8a8a" }}>
                    {emailError}
                </p>
            )}
            <select
                name="role"
                id={`${idPrefix}-role`}
                required
                defaultValue=""
                aria-label="What best describes you?"
                className="form-select bg-neutral-900 neutral-0 px-4 border-0 rounded-3 w-100"
            >
                <option value="" disabled>
                    What best describes you?
                </option>
                {ROLE_OPTIONS.map((role) => (
                    <option key={role} value={role} className="neutral-900">
                        {role}
                    </option>
                ))}
            </select>
            <button type="submit" disabled={status === "sending"} className="at-btn bg-theme-primary common-black justify-content-center mt-2">
                <span>
                    <span className="text-1">{status === "sending" ? "Sending…" : "Request Early Access"}</span>
                    <span className="text-2">{status === "sending" ? "Sending…" : "Request Early Access"}</span>
                </span>
                <i>
                    {ARROW_SVG}
                    {ARROW_SVG}
                </i>
            </button>
            {status === "error" && (
                <p className="fz-font-sm mb-0" style={{ color: "#ff8a8a" }}>
                    Something went wrong sending that. Try again, or email hello@fisga.co directly.
                </p>
            )}
        </form>
    );
}
