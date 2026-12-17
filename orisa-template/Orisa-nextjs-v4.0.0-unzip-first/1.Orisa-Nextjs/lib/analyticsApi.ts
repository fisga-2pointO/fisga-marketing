// Reading side of the traffic analytics: sign in, then pull rows.
//
// Supabase's REST and Auth endpoints are called directly with fetch rather than
// through @supabase/supabase-js, which keeps a client library (and its weight)
// out of a static marketing site for the sake of one private page.
//
// Reading is allowed only for a signed-in user, enforced by RLS in the
// database. The anon key below is public by design and grants nothing on its
// own. See supabase/site_events.sql.

import { isCountedPath } from "./analytics";

const URL_BASE = process.env.NEXT_PUBLIC_SUPABASE_URL;
const KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const TOKEN_KEY = "fz_admin_token";

export type EventRow = {
    ts: string;
    kind: "view" | "click";
    path: string;
    label: string | null;
    ref_host: string | null;
    utm_source: string | null;
    utm_medium: string | null;
    utm_campaign: string | null;
    tag: string | null;
    visit: string | null;
    device: string | null;
    country: string | null;
    country_code: string | null;
    region: string | null;
    city: string | null;
    org: string | null;
    /** What the visitor called itself, when that was a crawler. Null for people. */
    bot: string | null;
};

/** One request from a declared crawler, read from the server logs. */
export type CrawlerRow = {
    ts: string;
    bot: string;
    ip: string | null;
    path: string;
    status: number | null;
};

export function isConfigured(): boolean {
    return Boolean(URL_BASE && KEY);
}

function readStoredToken(): string | null {
    try {
        return sessionStorage.getItem(TOKEN_KEY);
    } catch {
        return null;
    }
}

// The access token is held as a tiny external store rather than component
// state. sessionStorage cannot be read while the page is being prerendered, so
// a component reading it would otherwise have to set state on mount and render
// twice. useSyncExternalStore is built for exactly this: null during prerender,
// the real value once the browser takes over.
let current: string | null = null;
let hydrated = false;
const listeners = new Set<() => void>();

export function subscribeToken(onChange: () => void): () => void {
    listeners.add(onChange);
    return () => {
        listeners.delete(onChange);
    };
}

export function tokenSnapshot(): string | null {
    if (!hydrated) {
        hydrated = true;
        current = readStoredToken();
    }
    return current;
}

/** Prerender and hydration both start from "signed out". */
export function tokenServerSnapshot(): string | null {
    return null;
}

function publish(value: string | null): void {
    current = value;
    hydrated = true;
    for (const fn of listeners) fn();
}

export function savedToken(): string | null {
    return tokenSnapshot();
}

export function forgetToken(): void {
    try {
        sessionStorage.removeItem(TOKEN_KEY);
    } catch {
        // Nothing to clear.
    }
    publish(null);
}

/** Exchange email and password for an access token. Throws with a readable message. */
export async function signIn(email: string, password: string): Promise<string> {
    if (!isConfigured()) {
        throw new Error("This page is not connected to the database yet.");
    }

    const res = await fetch(`${URL_BASE}/auth/v1/token?grant_type=password`, {
        method: "POST",
        headers: { "Content-Type": "application/json", apikey: KEY as string },
        body: JSON.stringify({ email, password }),
    });

    if (!res.ok) {
        // Supabase returns 400 for both a wrong password and an unknown email,
        // and we deliberately do not tell them apart.
        throw new Error("That email and password did not match.");
    }

    const data = (await res.json()) as { access_token?: string };
    if (!data.access_token) throw new Error("Sign in failed. Please try again.");

    try {
        sessionStorage.setItem(TOKEN_KEY, data.access_token);
    } catch {
        // Storage blocked. The session still works until the page is reloaded.
    }
    publish(data.access_token);
    return data.access_token;
}

const COLUMNS_BEFORE_BOT =
    "ts,kind,path,label,ref_host,utm_source,utm_medium,utm_campaign,tag,visit,device," +
    "country,country_code,region,city,org";
const COLUMNS = `${COLUMNS_BEFORE_BOT},bot`;
const PAGE_SIZE = 1000;
const MAX_PAGES = 25;

/**
 * Every event since `since`, oldest request first.
 *
 * PostgREST caps a single response at 1000 rows, so this walks the result with
 * Range headers instead of asking for everything at once and silently getting a
 * truncated answer. `capped` says the walk hit its own ceiling, so the page can
 * say so rather than quietly under-reporting.
 *
 * Views of the dashboard itself are dropped here. The site stopped recording
 * them, but rows written before that are still stored, and counting them would
 * mean every figure on this page included the act of reading it.
 */
export async function fetchEvents(
    token: string,
    since: Date
): Promise<{ rows: EventRow[]; capped: boolean }> {
    try {
        return await fetchEventsWith(token, since, COLUMNS);
    } catch (err) {
        // A column the migration has not added yet makes PostgREST reject the
        // whole query. Falling back means the dashboard keeps working before
        // the migration is run, instead of showing an error that looks like a
        // sign-in problem. Anything else is a real failure and is rethrown.
        if (err instanceof MissingColumn) {
            return fetchEventsWith(token, since, COLUMNS_BEFORE_BOT);
        }
        throw err;
    }
}

class MissingColumn extends Error {}

async function fetchEventsWith(
    token: string,
    since: Date,
    columns: string
): Promise<{ rows: EventRow[]; capped: boolean }> {
    if (!isConfigured()) return { rows: [], capped: false };

    const query =
        `${URL_BASE}/rest/v1/site_events` +
        `?select=${columns}` +
        `&ts=gte.${encodeURIComponent(since.toISOString())}` +
        `&order=ts.asc`;

    const rows: EventRow[] = [];
    for (let page = 0; page < MAX_PAGES; page++) {
        const from = page * PAGE_SIZE;
        const res = await fetch(query, {
            headers: {
                apikey: KEY as string,
                Authorization: `Bearer ${token}`,
                Range: `${from}-${from + PAGE_SIZE - 1}`,
            },
        });

        if (res.status === 401 || res.status === 403) {
            forgetToken();
            throw new Error("Your session expired. Please sign in again.");
        }
        if (res.status === 400) throw new MissingColumn();
        if (!res.ok) throw new Error("Could not load the numbers. Please try again.");

        const batch = (await res.json()) as EventRow[];
        rows.push(...batch.filter((r) => isCountedPath(r.path)));
        // The cap is about how much was fetched, not how much survived the
        // filter, so this tests the batch rather than what was kept.
        if (batch.length < PAGE_SIZE) return { rows, capped: false };
    }
    return { rows, capped: true };
}

/**
 * Crawler requests taken from the server logs.
 *
 * These cannot come from the page beacon: almost every crawler ignores
 * JavaScript, so it never runs. They are imported separately by
 * scripts/import-crawler-hits.mjs.
 *
 * Returns an empty list rather than throwing when the table does not exist
 * yet, so the dashboard still works before the migration has been run.
 */
export async function fetchCrawlerHits(
    token: string,
    since: Date
): Promise<CrawlerRow[]> {
    if (!isConfigured()) return [];

    const query =
        `${URL_BASE}/rest/v1/crawler_hits` +
        `?select=ts,bot,ip,path,status` +
        `&ts=gte.${encodeURIComponent(since.toISOString())}` +
        `&order=ts.desc`;

    const rows: CrawlerRow[] = [];
    for (let page = 0; page < MAX_PAGES; page++) {
        const from = page * PAGE_SIZE;
        const res = await fetch(query, {
            headers: {
                apikey: KEY as string,
                Authorization: `Bearer ${token}`,
                Range: `${from}-${from + PAGE_SIZE - 1}`,
            },
        });

        if (res.status === 401 || res.status === 403) {
            forgetToken();
            throw new Error("Your session expired. Please sign in again.");
        }
        // 404 is "the migration has not been run". That is a normal state on a
        // fresh install and must not take the rest of the page down with it.
        if (res.status === 404) return [];
        if (!res.ok) return rows;

        const batch = (await res.json()) as CrawlerRow[];
        rows.push(...batch);
        if (batch.length < PAGE_SIZE) break;
    }
    return rows;
}
