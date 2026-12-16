// Where a visit is coming from, worked out once per browser tab.
//
// The site is a static export with no server of its own, so there is no request
// handler that could read the visitor's IP address. The browser asks a public
// lookup service instead, which sees the IP, returns the city it maps to, and
// is the only party that ever handles it. We store the city, region, country
// and the network's organisation. We never store the IP address itself.
//
// The answer is cached in sessionStorage, so this costs one request per visit
// rather than one per page, and it dies with the tab like the visit id does.

const SERVICE = "https://ipwho.is/";
const CACHE_KEY = "fz_geo";

// A visit that cannot be placed is recorded without a location. It is never
// worth holding up a page view for.
const TIMEOUT_MS = 1200;

export type Geo = {
    country: string | null;
    country_code: string | null;
    region: string | null;
    city: string | null;
    lat: number | null;
    lon: number | null;
    org: string | null;
};

export const EMPTY_GEO: Geo = {
    country: null,
    country_code: null,
    region: null,
    city: null,
    lat: null,
    lon: null,
    org: null,
};

/** One in-flight lookup per tab, shared by every caller. */
let pending: Promise<Geo> | null = null;

function clip(v: unknown, max: number): string | null {
    if (typeof v !== "string") return null;
    const s = v.trim();
    return s ? s.slice(0, max) : null;
}

function num(v: unknown): number | null {
    return typeof v === "number" && Number.isFinite(v) ? Math.round(v * 1000) / 1000 : null;
}

export function cachedGeo(): Geo | null {
    try {
        const raw = sessionStorage.getItem(CACHE_KEY);
        return raw ? (JSON.parse(raw) as Geo) : null;
    } catch {
        return null;
    }
}

function remember(geo: Geo): void {
    try {
        sessionStorage.setItem(CACHE_KEY, JSON.stringify(geo));
    } catch {
        // Storage blocked. The lookup still works, it just repeats next page.
    }
}

type Reply = {
    success?: boolean;
    country?: unknown;
    country_code?: unknown;
    region?: unknown;
    city?: unknown;
    latitude?: unknown;
    longitude?: unknown;
    connection?: { org?: unknown; isp?: unknown; domain?: unknown };
};

/**
 * The location for this visit, from cache when we already have it.
 *
 * Never rejects and never waits longer than TIMEOUT_MS: a lookup that is slow,
 * blocked by an ad blocker, or out of free quota returns an empty location and
 * the visit is still recorded, just without a place on the map.
 */
export function lookupGeo(): Promise<Geo> {
    const hit = cachedGeo();
    if (hit) return Promise.resolve(hit);
    if (pending) return pending;

    pending = new Promise<Geo>((resolve) => {
        const done = (geo: Geo) => {
            pending = null;
            resolve(geo);
        };

        const timer = setTimeout(() => done(EMPTY_GEO), TIMEOUT_MS);

        fetch(SERVICE, { referrerPolicy: "no-referrer" })
            .then((r) => (r.ok ? (r.json() as Promise<Reply>) : null))
            .then((d) => {
                clearTimeout(timer);
                if (!d || d.success === false) return done(EMPTY_GEO);

                const conn = d.connection ?? {};
                const geo: Geo = {
                    country: clip(d.country, 64),
                    country_code: clip(d.country_code, 2),
                    region: clip(d.region, 64),
                    city: clip(d.city, 64),
                    lat: num(d.latitude),
                    lon: num(d.longitude),
                    // The organisation that owns the network. For someone at
                    // work this is often their employer, which is the closest
                    // the site can honestly get to "which company is this".
                    // For everyone else it is just their broadband provider.
                    org: clip(conn.domain, 96) ?? clip(conn.org, 96) ?? clip(conn.isp, 96),
                };
                remember(geo);
                done(geo);
            })
            .catch(() => {
                clearTimeout(timer);
                done(EMPTY_GEO);
            });
    });

    return pending;
}
