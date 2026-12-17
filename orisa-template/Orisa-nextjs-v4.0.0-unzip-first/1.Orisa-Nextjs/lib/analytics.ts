// First-party traffic analytics for fisga.co.
//
// Rows go straight from the browser to the site_events table in Supabase with
// the public anon key, which is insert-only by RLS. See supabase/site_events.sql.
//
// Nothing here identifies a person: no cookie, no IP address, no fingerprint.
// The only id is `visit`, a random string held in sessionStorage that dies with
// the tab. That is enough to tell one visit from another and nothing more, so
// the site needs no cookie banner for it. A rough location comes from lib/geo,
// which never stores the address it was derived from.

import { cachedGeo, lookupGeo, type Geo } from "./geo";
import { botName } from "./botCheck";

const ENDPOINT = process.env.NEXT_PUBLIC_SUPABASE_URL;
const KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Only the real site reports. Local dev, Railway preview builds and anyone
// running a copy stay out of the numbers.
const LIVE_HOSTS = ["fisga.co", "www.fisga.co"];

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;
type UtmKey = (typeof UTM_KEYS)[number];
export type Utm = Partial<Record<UtmKey, string>> & { tag?: string };

const VISIT_KEY = "fz_visit";
const FIRST_TOUCH_KEY = "fz_first";

// Pages that must never count as traffic.
//
// The traffic dashboard is itself a page on the site, so without this, opening
// it to look at the numbers adds to them. It was reliably the most visited page
// on fisga.co, which made the figures mostly a record of us checking the
// figures. The /__ paths are the throwaway ones used to verify an install.
const NOT_TRAFFIC = [/^\/analytics(\/|$)/, /^\/__/];

/** False for pages whose views are our own doing rather than real traffic. */
export function isCountedPath(path: string): boolean {
    return !NOT_TRAFFIC.some((re) => re.test(path));
}

type Event = {
    kind: "view" | "click";
    path: string;
    label?: string | null;
};

function configured(): boolean {
    return Boolean(ENDPOINT && KEY);
}

function onLiveSite(): boolean {
    return typeof window !== "undefined" && LIVE_HOSTS.includes(window.location.hostname);
}

/** A random id for this browser tab. Cleared when the tab closes. */
function visitId(): string | null {
    try {
        let v = sessionStorage.getItem(VISIT_KEY);
        if (!v) {
            v = Math.random().toString(36).slice(2, 12);
            sessionStorage.setItem(VISIT_KEY, v);
        }
        return v;
    } catch {
        // Private mode, or storage blocked. The event still counts, it just
        // cannot be grouped with the rest of the visit.
        return null;
    }
}

function device(): "phone" | "tablet" | "desktop" {
    const w = window.innerWidth;
    if (w < 640) return "phone";
    if (w < 1024) return "tablet";
    return "desktop";
}

/** Referring hostname only, and only when it is somewhere else. */
function refHost(): string | null {
    try {
        if (!document.referrer) return null;
        const r = new URL(document.referrer);
        return r.hostname === window.location.hostname ? null : r.hostname;
    } catch {
        return null;
    }
}

/** The campaign tags on the current URL, if any. */
export function utmFromUrl(): Utm {
    const out: Utm = {};
    try {
        const q = new URLSearchParams(window.location.search);
        for (const k of UTM_KEYS) {
            const v = q.get(k);
            if (v) out[k] = v.slice(0, 128);
        }
        const tag = q.get("fz");
        if (tag) out.tag = tag.slice(0, 64);
    } catch {
        // Nothing to read.
    }
    return out;
}

/**
 * The campaign that first brought this visit, kept for the whole session.
 *
 * Someone arrives on a campaign link, clicks around, then fills in the contact
 * form three pages later. Without this the lead would look like it came from
 * nowhere, because by then the tags have fallen off the URL.
 */
export function firstTouch(): Utm {
    try {
        const stored = sessionStorage.getItem(FIRST_TOUCH_KEY);
        if (stored) return JSON.parse(stored) as Utm;
        const now = utmFromUrl();
        if (Object.keys(now).length) {
            sessionStorage.setItem(FIRST_TOUCH_KEY, JSON.stringify(now));
            return now;
        }
    } catch {
        // Storage unavailable, or a stored value we cannot parse.
    }
    return {};
}

function write(body: Record<string, unknown>): Promise<Response | null> {
    return fetch(`${ENDPOINT}/rest/v1/site_events`, {
        method: "POST",
        // The click handler fires while the browser is already leaving the
        // page, so the request has to be allowed to outlive it.
        keepalive: true,
        headers: {
            "Content-Type": "application/json",
            apikey: KEY as string,
            Authorization: `Bearer ${KEY}`,
            Prefer: "return=minimal",
        },
        body: JSON.stringify(body),
    }).catch(() => null);
}

/**
 * Record one row, falling back to a row without the newer columns.
 *
 * The location and crawler columns are added by separate migrations, and a
 * table that has not had them run yet rejects the whole row for naming columns
 * it does not have. Without this, deploying the site before running a
 * migration would stop every event being recorded, not just the new field, and
 * would do it silently. The retry keeps plain traffic working either way, so
 * the deploy and the migration can happen in either order.
 *
 * `extra` must therefore hold every column added after the original table, and
 * nothing else: it is exactly the set the retry gives up.
 */
function post(body: Record<string, unknown>, extra?: Record<string, unknown>): void {
    try {
        const full = extra ? { ...body, ...extra } : body;
        void write(full).then((res) => {
            if (!extra || !res || res.ok) return;
            // 400 here means a column does not exist. Anything else will fail
            // the same way a second time, so only that one is worth retrying.
            if (res.status === 400) void write(body);
        });
    } catch {
        // A blocked or failed beacon must never affect the page.
    }
}

function send(event: Event): void {
    if (!configured() || !onLiveSite()) return;
    if (!isCountedPath(event.path)) return;

    const utm = utmFromUrl();
    const body = {
        kind: event.kind,
        path: event.path.slice(0, 512),
        label: event.label ?? null,
        ref_host: refHost(),
        utm_source: utm.utm_source ?? null,
        utm_medium: utm.utm_medium ?? null,
        utm_campaign: utm.utm_campaign ?? null,
        utm_content: utm.utm_content ?? null,
        utm_term: utm.utm_term ?? null,
        tag: utm.tag ?? null,
        visit: visitId(),
        device: device(),
    };

    // Crawlers that run a browser engine reach this code and otherwise look
    // exactly like people. Recording what they call themselves lets the
    // dashboard take them out of the human numbers instead of guessing later.
    const bot = botName();

    // Known already, which is every page after the first in a visit.
    const here = cachedGeo();
    if (here) {
        post(body, { ...here, bot });
        return;
    }

    // A click happens as the browser is leaving, so it goes at once and takes
    // whatever we have. The page view that follows carries the location.
    if (event.kind === "click") {
        post(body, { bot });
        void lookupGeo();
        return;
    }

    // First view of a visit: worth the short wait, because a visit that only
    // ever loads one page would otherwise never appear on the map. lookupGeo
    // gives up by itself rather than holding the beacon open.
    void lookupGeo().then((geo: Geo) => post(body, { ...geo, bot }));
}

export function recordView(path: string): void {
    firstTouch(); // capture the campaign before any later page drops it
    send({ kind: "view", path });
}

/**
 * Work out whether a clicked link is one worth counting, and what to call it.
 * Returns null for ordinary links within the site, which the next page view
 * already records.
 */
export function labelForLink(href: string, host: string): string | null {
    if (!href) return null;
    if (/^mailto:/i.test(href)) return "email";
    if (/^tel:/i.test(href)) return "phone";
    if (/\.vcf($|\?)/i.test(href)) return "contact-card";
    if (/^https?:/i.test(href)) {
        try {
            const u = new URL(href);
            if (u.hostname !== host) return `out:${u.hostname}`.slice(0, 128);
        } catch {
            return null;
        }
    }
    return null;
}

export function recordClick(path: string, label: string): void {
    send({ kind: "click", path, label });
}
