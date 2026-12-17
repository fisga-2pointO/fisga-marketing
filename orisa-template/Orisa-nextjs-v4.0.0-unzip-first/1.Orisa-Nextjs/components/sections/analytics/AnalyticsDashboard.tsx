"use client";

import {
    useCallback,
    useEffect,
    useMemo,
    useState,
    useSyncExternalStore,
    type FormEvent,
} from "react";
import {
    fetchEvents,
    fetchCrawlerHits,
    type CrawlerRow,
    forgetToken,
    isConfigured,
    signIn,
    subscribeToken,
    tokenServerSnapshot,
    tokenSnapshot,
    type EventRow,
} from "@/lib/analyticsApi";
import { assistantFor } from "@/lib/aiSources";
import { COUNTRY_NAMES } from "@/lib/worldMap";
import UtmBuilder from "./UtmBuilder";
import WorldMap, { type CountryCount } from "./WorldMap";
import styles from "./analytics.module.css";

const RANGES = [
    { days: 7, label: "7 days" },
    { days: 30, label: "30 days" },
    { days: 90, label: "90 days" },
];

// Each view has its own address, so "take me straight to the AI numbers" is a
// bookmark: fisga.co/analytics#ai
const VIEWS = [
    { id: "overview", label: "Overview" },
    { id: "places", label: "Places" },
    { id: "ai", label: "AI visits" },
    { id: "crawlers", label: "Crawlers" },
    { id: "campaigns", label: "Campaigns" },
    { id: "live", label: "Live" },
] as const;
type ViewId = (typeof VIEWS)[number]["id"];

const LIVE_WINDOW_MIN = 30;
const LIVE_POLL_MS = 20000;

/**
 * The crawlers that feed AI assistants, as opposed to search engines and SEO
 * tools. These are the ones worth watching: they are how Fisga gets quoted
 * when someone asks an assistant about market research.
 *
 * ChatGPT-User is the odd one out and the most interesting. It is not a
 * crawler building an index, it fires when a person inside ChatGPT asks it to
 * open a link. One of those is a human being sent to the site.
 */
const AI_CRAWLERS = new Set([
    "GPTBot",
    "OAI-SearchBot",
    "ChatGPT-User",
    "ClaudeBot",
    "PerplexityBot",
    "Applebot",
    "Amazonbot",
    "Bytespider",
    "CCBot",
    "Meta",
]);

type Tally = { key: string; count: number };

function tally<T>(rows: T[], pick: (r: T) => string | null): Tally[] {
    const counts = new Map<string, number>();
    for (const r of rows) {
        const k = pick(r);
        if (!k) continue;
        counts.set(k, (counts.get(k) ?? 0) + 1);
    }
    return [...counts.entries()]
        .map(([key, count]) => ({ key, count }))
        .sort((a, b) => b.count - a.count);
}

/**
 * Distinct visits per key, rather than page views.
 *
 * For places this is the honest unit: someone reading six pages from Lisbon is
 * one person in Lisbon, not six. A visit is counted under the first place we
 * managed to resolve for it.
 */
function tallyVisits(rows: EventRow[], pick: (r: EventRow) => string | null): Tally[] {
    const seen = new Map<string, Set<string>>();
    for (const r of rows) {
        const k = pick(r);
        if (!k) continue;
        // A visit with storage blocked has no id; count the row on its own so
        // it is not silently dropped.
        const who = r.visit ?? `row:${r.ts}`;
        const set = seen.get(k) ?? new Set<string>();
        set.add(who);
        seen.set(k, set);
    }
    return [...seen.entries()]
        .map(([key, who]) => ({ key, count: who.size }))
        .sort((a, b) => b.count - a.count);
}

function buildDays(views: EventRow[], days: number): { day: string; count: number }[] {
    const counts = new Map<string, number>();
    for (const v of views) {
        const k = v.ts.slice(0, 10);
        counts.set(k, (counts.get(k) ?? 0) + 1);
    }
    const out: { day: string; count: number }[] = [];
    const today = new Date();
    for (let i = days - 1; i >= 0; i--) {
        const d = new Date(today);
        d.setDate(today.getDate() - i);
        const key = d.toISOString().slice(0, 10);
        out.push({ day: key, count: counts.get(key) ?? 0 });
    }
    return out;
}

function shortDay(day: string): string {
    return new Date(`${day}T12:00:00Z`).toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
    });
}

function timeOnly(iso: string): string {
    return new Date(iso).toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" });
}

function agoFrom(iso: string): string {
    const mins = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 60000));
    if (mins < 1) return "just now";
    if (mins === 1) return "1 min ago";
    return `${mins} mins ago`;
}

/** Percent change against the period before. Null when there is nothing to compare. */
function change(now: number, before: number): number | null {
    if (before === 0) return null;
    return Math.round(((now - before) / before) * 100);
}

function Delta({ value }: { value: number | null }) {
    if (value === null) return null;
    const flat = value === 0;
    const tone = flat ? "" : value > 0 ? styles.deltaUp : styles.deltaDown;
    return (
        <span className={`${styles.delta} ${tone}`}>
            {flat ? "no change" : `${value > 0 ? "+" : ""}${value}% vs previous`}
        </span>
    );
}

function Bars({ data }: { data: { day: string; count: number }[] }) {
    const W = 760;
    const H = 190;
    const PAD_B = 22;
    const PAD_T = 10;
    const PAD_L = 30;
    const max = Math.max(1, ...data.map((d) => d.count));
    const innerW = W - PAD_L;
    const innerH = H - PAD_B - PAD_T;
    const slot = innerW / data.length;
    const barW = Math.max(1, slot * 0.68);
    const total = data.reduce((s, d) => s + d.count, 0);
    const busiest = data.reduce((a, b) => (b.count > a.count ? b : a), data[0]);
    const step = Math.max(1, Math.ceil(max / 3));
    const scale = Math.max(max, step * 3);
    const lines = [0, step, step * 2, step * 3].filter((v) => v <= scale);

    return (
        <div className={styles.chartWrap}>
            <svg
                className={styles.chart}
                viewBox={`0 0 ${W} ${H}`}
                role="img"
                aria-label={`Page views per day. ${total} in total across ${data.length} days. Busiest day ${shortDay(
                    busiest.day
                )} with ${busiest.count}.`}
            >
                {lines.map((v) => {
                    const y = PAD_T + innerH - (v / scale) * innerH;
                    return (
                        <g key={v}>
                            <line className={styles.chartGrid} x1={PAD_L} y1={y} x2={W} y2={y} />
                            <text className={styles.chartAxis} x={0} y={y + 3.5}>
                                {v}
                            </text>
                        </g>
                    );
                })}
                {data.map((d, i) => {
                    const h = (d.count / scale) * innerH;
                    return (
                        <rect
                            key={d.day}
                            className={styles.chartBar}
                            x={PAD_L + i * slot + (slot - barW) / 2}
                            y={PAD_T + innerH - h}
                            width={barW}
                            height={Math.max(d.count > 0 ? 1.5 : 0, h)}
                        >
                            <title>{`${shortDay(d.day)}: ${d.count} ${d.count === 1 ? "view" : "views"}`}</title>
                        </rect>
                    );
                })}
                <text className={styles.chartAxis} x={PAD_L} y={H - 6}>
                    {shortDay(data[0].day)}
                </text>
                <text className={styles.chartAxis} x={W} y={H - 6} textAnchor="end">
                    {shortDay(data[data.length - 1].day)}
                </text>
            </svg>
        </div>
    );
}

function TallyTable({
    rows,
    head,
    empty,
    unit = "Views",
    limit = 8,
}: {
    rows: Tally[];
    head: string;
    empty: string;
    unit?: string;
    limit?: number;
}) {
    if (!rows.length) return <p className={styles.empty}>{empty}</p>;
    const top = rows.slice(0, limit);
    const max = top[0].count;
    return (
        <div className={styles.tableWrap}>
            <table className={styles.table}>
                <thead>
                    <tr>
                        <th scope="col">{head}</th>
                        <th scope="col" className={styles.num}>
                            {unit}
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {top.map((r) => (
                        <tr key={r.key}>
                            <td className={styles.pathCell}>
                                {r.key}
                                <span className={styles.meter}>
                                    <span
                                        className={styles.meterFill}
                                        style={{ width: `${(r.count / max) * 100}%` }}
                                    />
                                </span>
                            </td>
                            <td className={styles.num}>{r.count}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

function Panel({
    title,
    note,
    id,
    children,
}: {
    title: string;
    note?: string;
    id: string;
    children: React.ReactNode;
}) {
    return (
        <section className={styles.panel} aria-labelledby={id}>
            <div className={styles.panelHead}>
                <h2 className={styles.panelTitle} id={id}>
                    {title}
                </h2>
                {note && <span className={styles.panelNote}>{note}</span>}
            </div>
            <div className={styles.panelBody}>{children}</div>
        </section>
    );
}

export default function AnalyticsDashboard() {
    const token = useSyncExternalStore(subscribeToken, tokenSnapshot, tokenServerSnapshot);

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [signingIn, setSigningIn] = useState(false);
    const [loginError, setLoginError] = useState("");

    const [view, setView] = useState<ViewId>("overview");
    const [days, setDays] = useState(30);
    const [rows, setRows] = useState<EventRow[]>([]);
    const [loading, setLoading] = useState(false);
    const [dataError, setDataError] = useState("");
    const [capped, setCapped] = useState(false);

    const [liveRows, setLiveRows] = useState<EventRow[]>([]);
    const [liveOn, setLiveOn] = useState(true);
    const [liveAt, setLiveAt] = useState("");

    // Read from the server logs, not the beacon, because almost no crawler
    // runs JavaScript. Imported by scripts/import-crawler-hits.mjs.
    const [crawlers, setCrawlers] = useState<CrawlerRow[]>([]);

    // The open view lives in the address, so it can be bookmarked and shared.
    useEffect(() => {
        function fromHash() {
            const h = window.location.hash.replace("#", "");
            if (VIEWS.some((v) => v.id === h)) setView(h as ViewId);
        }
        fromHash();
        window.addEventListener("hashchange", fromHash);
        return () => window.removeEventListener("hashchange", fromHash);
    }, []);

    function openView(id: ViewId) {
        setView(id);
        if (window.location.hash !== `#${id}`) {
            window.history.replaceState(null, "", `#${id}`);
        }
    }

    // Twice the range, so every figure can be set against the period before it.
    const load = useCallback(async (activeToken: string, windowDays: number) => {
        setLoading(true);
        setDataError("");
        const since = new Date();
        since.setDate(since.getDate() - (windowDays * 2 - 1));
        since.setHours(0, 0, 0, 0);
        try {
            const { rows: got, capped: hitCap } = await fetchEvents(activeToken, since);
            setRows(got);
            setCapped(hitCap);
            // Separate table, and its absence must not break the page, so it
            // is fetched after the numbers that matter and never rethrows.
            fetchCrawlerHits(activeToken, since)
                .then(setCrawlers)
                .catch(() => setCrawlers([]));
        } catch (err) {
            setDataError(err instanceof Error ? err.message : "Something went wrong.");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        if (!token) return;
        const handle = window.setTimeout(() => void load(token, days), 0);
        return () => window.clearTimeout(handle);
    }, [token, days, load]);

    // Live view: poll only while it is open, switched on, and the tab is
    // visible, so it never quietly burns requests in a background tab.
    useEffect(() => {
        if (!token || view !== "live" || !liveOn) return;
        let stopped = false;

        async function tick() {
            if (stopped || document.visibilityState === "hidden") return;
            const since = new Date(Date.now() - LIVE_WINDOW_MIN * 60000);
            try {
                const { rows: got } = await fetchEvents(token as string, since);
                if (!stopped) {
                    setLiveRows(got);
                    setLiveAt(new Date().toISOString());
                }
            } catch {
                // A failed poll is not worth interrupting the view for.
            }
        }

        void tick();
        const id = window.setInterval(() => void tick(), LIVE_POLL_MS);
        return () => {
            stopped = true;
            window.clearInterval(id);
        };
    }, [token, view, liveOn]);

    async function onSignIn(e: FormEvent) {
        e.preventDefault();
        setLoginError("");
        setSigningIn(true);
        try {
            await signIn(email, password);
            setPassword("");
        } catch (err) {
            setLoginError(err instanceof Error ? err.message : "Sign in failed.");
        } finally {
            setSigningIn(false);
        }
    }

    function onSignOut() {
        forgetToken();
        setRows([]);
        setLiveRows([]);
    }

    const cutoff = useMemo(() => {
        const d = new Date();
        d.setDate(d.getDate() - (days - 1));
        d.setHours(0, 0, 0, 0);
        return d.toISOString();
    }, [days]);

    // Crawlers that run a browser engine reach the beacon and look exactly
    // like people. Baidu's renderer was the great majority of what this page
    // used to call visits, and because each rendered page gets its own
    // browsing context, every one arrived as a separate session. Splitting
    // them out here means every number below this line is about people.
    const human = useMemo(() => rows.filter((r) => !r.bot), [rows]);
    const botRows = useMemo(() => rows.filter((r) => r.bot), [rows]);

    const current = useMemo(() => human.filter((r) => r.ts >= cutoff), [human, cutoff]);
    const previous = useMemo(() => human.filter((r) => r.ts < cutoff), [human, cutoff]);

    const botViews = useMemo(
        () => botRows.filter((r) => r.ts >= cutoff && r.kind === "view"),
        [botRows, cutoff]
    );

    const views = useMemo(() => current.filter((r) => r.kind === "view"), [current]);
    const prevViews = useMemo(() => previous.filter((r) => r.kind === "view"), [previous]);
    const clicks = useMemo(() => current.filter((r) => r.kind === "click"), [current]);

    const visits = useMemo(() => new Set(views.map((v) => v.visit).filter(Boolean)).size, [views]);
    const prevVisits = useMemo(
        () => new Set(prevViews.map((v) => v.visit).filter(Boolean)).size,
        [prevViews]
    );

    const byDay = useMemo(() => buildDays(views, days), [views, days]);
    const pages = useMemo(() => tally(views, (r) => r.path), [views]);
    const sources = useMemo(
        () => tally(views, (r) => r.utm_source || r.ref_host || "direct"),
        [views]
    );
    const campaigns = useMemo(() => tally(views, (r) => r.utm_campaign), [views]);
    const linkClicks = useMemo(() => tally(clicks, (r) => r.label), [clicks]);

    const assistants = useMemo(
        () => tally(views, (r) => assistantFor(r.ref_host, r.utm_source)),
        [views]
    );
    const prevAssistants = useMemo(
        () => tally(prevViews, (r) => assistantFor(r.ref_host, r.utm_source)),
        [prevViews]
    );
    const fromAi = useMemo(() => assistants.reduce((s, a) => s + a.count, 0), [assistants]);
    const prevFromAi = useMemo(
        () => prevAssistants.reduce((s, a) => s + a.count, 0),
        [prevAssistants]
    );
    const aiLandings = useMemo(
        () => tally(views.filter((r) => assistantFor(r.ref_host, r.utm_source)), (r) => r.path),
        [views]
    );

    // Places. Counted by visit, and only over rows a location was resolved for.
    const placed = useMemo(() => views.filter((r) => r.country_code), [views]);
    const locatedVisits = useMemo(
        () => new Set(placed.map((r) => r.visit).filter(Boolean)).size,
        [placed]
    );

    const countries = useMemo(
        () => tallyVisits(placed, (r) => r.country_code),
        [placed]
    );
    const mapData = useMemo<CountryCount[]>(
        () =>
            countries.map((c) => ({
                code: c.key,
                name: COUNTRY_NAMES[c.key] ?? c.key,
                count: c.count,
            })),
        [countries]
    );
    const countryRows = useMemo(
        () => mapData.map((c) => ({ key: c.name, count: c.count })),
        [mapData]
    );
    const regions = useMemo(
        () =>
            tallyVisits(placed, (r) =>
                r.region ? `${r.region}, ${r.country_code}` : null
            ),
        [placed]
    );
    const cities = useMemo(
        () =>
            tallyVisits(placed, (r) =>
                r.city ? `${r.city}, ${r.region ?? r.country_code}` : null
            ),
        [placed]
    );
    const orgs = useMemo(() => tallyVisits(placed, (r) => r.org), [placed]);

    // --- Crawlers -----------------------------------------------------------

    const crawlerIn = useMemo(
        () => crawlers.filter((c) => c.ts >= cutoff),
        [crawlers, cutoff]
    );

    /** Every crawler that read the site, from the logs and from the beacon. */
    const crawlerTally = useMemo(() => {
        const n = new Map<string, number>();
        for (const c of crawlerIn) n.set(c.bot, (n.get(c.bot) ?? 0) + 1);
        // Browser-engine crawlers reach the beacon too. Counting both means a
        // crawler is not missing from this list just because it renders.
        for (const r of botViews) {
            const k = r.bot as string;
            n.set(k, (n.get(k) ?? 0) + 1);
        }
        return [...n.entries()]
            .map(([key, count]) => ({ key, count }))
            .sort((a, b) => b.count - a.count);
    }, [crawlerIn, botViews]);

    const assistantCrawlers = useMemo(
        () => crawlerTally.filter((c) => AI_CRAWLERS.has(c.key)),
        [crawlerTally]
    );

    const crawlerPages = useMemo(
        () => tally(crawlerIn.filter((c) => !c.path.startsWith("/robots") &&
            !c.path.startsWith("/sitemap")), (c) => c.path),
        [crawlerIn]
    );

    /** When each crawler was last here, newest first. Answers "is it still coming back?" */
    const lastSeen = useMemo(() => {
        const seen = new Map<string, string>();
        for (const c of crawlers) {
            const prev = seen.get(c.bot);
            if (!prev || c.ts > prev) seen.set(c.bot, c.ts);
        }
        return [...seen.entries()]
            .sort((a, b) => (a[1] < b[1] ? 1 : -1))
            .map(([key, ts]) => ({ key, ts }));
    }, [crawlers]);

    const liveFeed = useMemo(
        () => [...liveRows].sort((a, b) => (a.ts < b.ts ? 1 : -1)).slice(0, 40),
        [liveRows]
    );
    const liveVisits = useMemo(
        () => new Set(liveRows.map((r) => r.visit).filter(Boolean)).size,
        [liveRows]
    );

    if (!isConfigured()) {
        return (
            <main className={styles.page}>
                <div className={styles.shell}>
                    <div className={styles.login}>
                        <h1 className={styles.loginTitle}>
                            <span className={styles.mark} aria-hidden="true" />
                            Not connected yet
                        </h1>
                        <p className={styles.loginSub}>
                            This page needs the two Supabase values set as build variables before it
                            can show anything. See ANALYTICS_SETUP.md.
                        </p>
                    </div>
                </div>
            </main>
        );
    }

    if (!token) {
        return (
            <main className={styles.page}>
                <div className={styles.shell}>
                    <form className={styles.login} onSubmit={onSignIn}>
                        <h1 className={styles.loginTitle}>
                            <span className={styles.mark} aria-hidden="true" />
                            Fisga traffic
                        </h1>
                        <p className={styles.loginSub}>Private. Sign in to see the numbers.</p>
                        {loginError && (
                            <p className={styles.error} role="alert">
                                {loginError}
                            </p>
                        )}
                        <label className={styles.field}>
                            <span className={styles.label}>Email</span>
                            <input
                                className={styles.input}
                                type="email"
                                autoComplete="username"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </label>
                        <label className={styles.field}>
                            <span className={styles.label}>Password</span>
                            <input
                                className={styles.input}
                                type="password"
                                autoComplete="current-password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </label>
                        <button className={styles.button} type="submit" disabled={signingIn}>
                            {signingIn ? "Signing in" : "Sign in"}
                        </button>
                    </form>
                </div>
            </main>
        );
    }

    const dash = loading ? "—" : null;

    return (
        <main className={styles.page}>
            <div className={styles.shell}>
                <header className={styles.head}>
                    <div>
                        <h1 className={styles.title}>
                            <span className={styles.mark} aria-hidden="true" />
                            Fisga traffic
                        </h1>
                        <p className={styles.sub}>
                            fisga.co
                            {view === "live"
                                ? `, last ${LIVE_WINDOW_MIN} minutes`
                                : `, last ${days} days`}
                        </p>
                    </div>
                    <div className={styles.headActions}>
                        {view !== "live" && (
                            <div className={styles.ranges} role="group" aria-label="Time range">
                                {RANGES.map((r) => (
                                    <button
                                        key={r.days}
                                        type="button"
                                        className={`${styles.range} ${days === r.days ? styles.rangeOn : ""}`}
                                        aria-pressed={days === r.days}
                                        onClick={() => setDays(r.days)}
                                    >
                                        {r.label}
                                    </button>
                                ))}
                            </div>
                        )}
                        <button type="button" className={styles.ghostButton} onClick={onSignOut}>
                            Sign out
                        </button>
                    </div>
                </header>

                <nav className={styles.tabs} aria-label="Sections">
                    {VIEWS.map((v) => (
                        <button
                            key={v.id}
                            type="button"
                            className={`${styles.tab} ${view === v.id ? styles.tabOn : ""}`}
                            aria-current={view === v.id ? "page" : undefined}
                            onClick={() => openView(v.id)}
                        >
                            {v.id === "live" && <span className={styles.liveDot} aria-hidden="true" />}
                            {v.label}
                            {v.id === "ai" && fromAi > 0 && (
                                <span className={styles.tabCount}>{fromAi}</span>
                            )}
                        </button>
                    ))}
                </nav>

                {dataError && (
                    <p className={styles.error} role="alert">
                        {dataError}
                    </p>
                )}
                {capped && view !== "live" && (
                    <p className={styles.error} role="status">
                        This range has more events than the page loads at once. Pick a shorter range
                        for an exact count.
                    </p>
                )}

                {view === "overview" && (
                    <>
                        <section className={styles.kpis} aria-busy={loading}>
                            <div className={styles.kpi}>
                                <p className={styles.kpiLabel}>Page views</p>
                                <p className={styles.kpiValue}>{dash ?? views.length}</p>
                                {!loading && <Delta value={change(views.length, prevViews.length)} />}
                            </div>
                            <div className={styles.kpi}>
                                <p className={styles.kpiLabel}>Visits</p>
                                <p className={styles.kpiValue}>{dash ?? visits}</p>
                                {!loading && <Delta value={change(visits, prevVisits)} />}
                            </div>
                            <div className={styles.kpi}>
                                <p className={styles.kpiLabel}>From AI</p>
                                <p className={styles.kpiValue}>{dash ?? fromAi}</p>
                                {!loading && <Delta value={change(fromAi, prevFromAi)} />}
                            </div>
                            <div className={styles.kpi}>
                                <p className={styles.kpiLabel}>Link taps</p>
                                <p className={styles.kpiValue}>{dash ?? clicks.length}</p>
                                <p className={styles.kpiNote}>Email, calls, LinkedIn, contact card</p>
                            </div>
                        </section>

                        <Panel title="Views per day" note="Hover a bar for the exact day" id="trend-h">
                            {loading ? (
                                <div className={`${styles.skeleton} ${styles.skelChart}`} aria-hidden="true" />
                            ) : (
                                <Bars data={byDay} />
                            )}
                        </Panel>

                        <div className={styles.cols}>
                            <Panel title="Most read pages" id="pages-h">
                                <TallyTable rows={pages} head="Page" empty="No page views yet." />
                            </Panel>
                            <Panel title="Where they came from" note="Direct means no referrer" id="src-h">
                                <TallyTable rows={sources} head="Source" empty="Nothing recorded yet." />
                            </Panel>
                        </div>
                    </>
                )}

                {view === "places" && (
                    <>
                        <section className={styles.kpis} aria-busy={loading}>
                            <div className={styles.kpi}>
                                <p className={styles.kpiLabel}>Countries</p>
                                <p className={styles.kpiValue}>{dash ?? countries.length}</p>
                            </div>
                            <div className={styles.kpi}>
                                <p className={styles.kpiLabel}>Cities</p>
                                <p className={styles.kpiValue}>{dash ?? cities.length}</p>
                            </div>
                            <div className={styles.kpi}>
                                <p className={styles.kpiLabel}>Top country</p>
                                <p className={styles.kpiValue}>
                                    {dash ?? (mapData.length ? mapData[0].name : "None yet")}
                                </p>
                                {!loading && mapData.length > 0 && (
                                    <p className={styles.kpiNote}>
                                        {mapData[0].count}{" "}
                                        {mapData[0].count === 1 ? "visit" : "visits"}
                                    </p>
                                )}
                            </div>
                            <div className={styles.kpi}>
                                <p className={styles.kpiLabel}>Visits placed</p>
                                <p className={styles.kpiValue}>
                                    {dash ?? `${locatedVisits} of ${visits}`}
                                </p>
                                <p className={styles.kpiNote}>
                                    The rest blocked the lookup or arrived before it was added
                                </p>
                            </div>
                        </section>

                        <Panel
                            title="Where they are"
                            note="Hover a country for its count"
                            id="map-h"
                        >
                            {loading ? (
                                <div
                                    className={`${styles.skeleton} ${styles.skelChart}`}
                                    aria-hidden="true"
                                />
                            ) : (
                                <>
                                    <WorldMap data={mapData} />
                                    {mapData.length === 0 && (
                                        <p className={styles.empty}>
                                            No visit has been placed yet. The map fills in as
                                            people arrive.
                                        </p>
                                    )}
                                </>
                            )}
                        </Panel>

                        <div className={styles.cols}>
                            <Panel title="Countries" id="country-h">
                                <TallyTable
                                    rows={countryRows}
                                    head="Country"
                                    unit="Visits"
                                    empty="Nothing placed yet."
                                />
                            </Panel>
                            <Panel title="States and regions" id="region-h">
                                <TallyTable
                                    rows={regions}
                                    head="Region"
                                    unit="Visits"
                                    empty="Nothing placed yet."
                                />
                            </Panel>
                        </div>

                        <div className={styles.cols}>
                            <Panel title="Cities" id="city-h">
                                <TallyTable
                                    rows={cities}
                                    head="City"
                                    unit="Visits"
                                    empty="Nothing placed yet."
                                />
                            </Panel>
                            <Panel
                                title="Networks they came in on"
                                note="Often the employer, often just an ISP"
                                id="org-h"
                            >
                                <TallyTable
                                    rows={orgs}
                                    head="Network"
                                    unit="Visits"
                                    empty="Nothing recorded yet."
                                />
                            </Panel>
                        </div>

                        <aside className={styles.note}>
                            <h3 className={styles.noteTitle}>How close this gets</h3>
                            <p>
                                Location comes from the network the visit arrived on, not from
                                the device. Country is almost always right. City is a good guess
                                and can be off by a long way, because it points at wherever the
                                provider routes the connection, which for a phone on mobile data
                                may be a different state entirely.
                            </p>
                            <p>
                                The network name is the closest honest answer to which company is
                                visiting. Someone browsing from an office often shows their
                                employer. Everyone else shows a broadband or mobile provider,
                                which says nothing about who they are. A VPN makes both the place
                                and the network meaningless.
                            </p>
                            <p>
                                No IP address is stored. The lookup happens in the visitor&rsquo;s
                                browser and only its answer is kept.
                            </p>
                        </aside>
                    </>
                )}

                {view === "ai" && (
                    <>
                        <section className={styles.kpis} aria-busy={loading}>
                            <div className={styles.kpi}>
                                <p className={styles.kpiLabel}>From AI</p>
                                <p className={styles.kpiValue}>{dash ?? fromAi}</p>
                                {!loading && <Delta value={change(fromAi, prevFromAi)} />}
                            </div>
                            <div className={styles.kpi}>
                                <p className={styles.kpiLabel}>Share of all views</p>
                                <p className={styles.kpiValue}>
                                    {dash ??
                                        (views.length
                                            ? `${Math.round((fromAi / views.length) * 100)}%`
                                            : "0%")}
                                </p>
                            </div>
                            <div className={styles.kpi}>
                                <p className={styles.kpiLabel}>Assistants sending</p>
                                <p className={styles.kpiValue}>{dash ?? assistants.length}</p>
                            </div>
                            <div className={styles.kpi}>
                                <p className={styles.kpiLabel}>Sending most</p>
                                <p className={styles.kpiValue}>
                                    {dash ?? (assistants.length ? assistants[0].key : "None yet")}
                                </p>
                                {!loading && assistants.length > 0 && (
                                    <p className={styles.kpiNote}>{assistants[0].count} views</p>
                                )}
                            </div>
                        </section>

                        <div className={styles.cols}>
                            <Panel title="Which assistant" note="People, not crawlers" id="ai-h">
                                <TallyTable
                                    rows={assistants}
                                    head="Assistant"
                                    empty="Nobody has arrived from an assistant yet."
                                />
                            </Panel>
                            <Panel
                                title="What AI sent them to read"
                                note="Your best clue to the question"
                                id="ai-land-h"
                            >
                                <TallyTable
                                    rows={aiLandings}
                                    head="Landing page"
                                    empty="No assistant has sent anyone yet."
                                />
                            </Panel>
                        </div>

                        <aside className={styles.note}>
                            <h3 className={styles.noteTitle}>What this can and cannot see</h3>
                            <p>
                                These are people who asked an assistant something, saw Fisga in the
                                answer, and clicked through. The question itself never reaches us,
                                so the page they landed on is the closest clue to what was asked.
                            </p>
                            <p>
                                The crawlers that read the site to build those answers, GPTBot and
                                the rest, never run JavaScript and so never appear here. They are
                                on the Crawlers tab, read from the server logs. A zero here with
                                activity there is the normal early state: assistants have indexed
                                Fisga, but nobody has clicked through from one yet.
                            </p>
                        </aside>
                    </>
                )}

                {view === "crawlers" && (
                    <>
                        <section className={styles.kpis} aria-busy={loading}>
                            <div className={styles.kpi}>
                                <p className={styles.kpiLabel}>AI crawlers here</p>
                                <p className={styles.kpiValue}>
                                    {dash ?? assistantCrawlers.length}
                                </p>
                                <p className={styles.kpiNote}>
                                    of {crawlerTally.length} crawlers in all
                                </p>
                            </div>
                            <div className={styles.kpi}>
                                <p className={styles.kpiLabel}>Pages they read</p>
                                <p className={styles.kpiValue}>{dash ?? crawlerPages.length}</p>
                            </div>
                            <div className={styles.kpi}>
                                <p className={styles.kpiLabel}>Crawler requests</p>
                                <p className={styles.kpiValue}>
                                    {dash ?? crawlerIn.length + botViews.length}
                                </p>
                            </div>
                            <div className={styles.kpi}>
                                <p className={styles.kpiLabel}>Busiest</p>
                                <p className={styles.kpiValue}>
                                    {dash ??
                                        (crawlerTally.length ? crawlerTally[0].key : "None yet")}
                                </p>
                                {!loading && crawlerTally.length > 0 && (
                                    <p className={styles.kpiNote}>
                                        {crawlerTally[0].count} requests
                                    </p>
                                )}
                            </div>
                        </section>

                        <div className={styles.cols}>
                            <Panel
                                title="Assistant crawlers"
                                note="The ones that decide whether Fisga gets quoted"
                                id="crawl-ai-h"
                            >
                                <TallyTable
                                    rows={assistantCrawlers}
                                    head="Crawler"
                                    unit="Requests"
                                    empty="No assistant has read the site yet. Run the importer to check."
                                />
                            </Panel>
                            <Panel title="Every crawler" id="crawl-all-h">
                                <TallyTable
                                    rows={crawlerTally}
                                    head="Crawler"
                                    unit="Requests"
                                    empty="Nothing imported yet."
                                />
                            </Panel>
                        </div>

                        <div className={styles.cols}>
                            <Panel
                                title="What they read"
                                note="robots.txt and sitemap.xml left out"
                                id="crawl-pages-h"
                            >
                                <TallyTable
                                    rows={crawlerPages}
                                    head="Page"
                                    unit="Requests"
                                    empty="No content pages crawled in this window."
                                />
                            </Panel>
                            <Panel title="Last seen" note="Is it still coming back?" id="crawl-seen-h">
                                {lastSeen.length === 0 ? (
                                    <p className={styles.empty}>Nothing imported yet.</p>
                                ) : (
                                    <div className={styles.tableWrap}>
                                        <table className={styles.table}>
                                            <thead>
                                                <tr>
                                                    <th>Crawler</th>
                                                    <th>Last visit</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {lastSeen.slice(0, 10).map((c) => (
                                                    <tr key={c.key}>
                                                        <td>{c.key}</td>
                                                        <td className={styles.num}>
                                                            {agoFrom(c.ts)}
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                )}
                            </Panel>
                        </div>

                        <aside className={styles.note}>
                            <h3 className={styles.noteTitle}>Where these numbers come from</h3>
                            <p>
                                Not from this site&apos;s own beacon. Almost no crawler runs
                                JavaScript, so the beacon never fires for them, which is why this
                                page showed nothing at all while GPTBot was reading the sitemap.
                                These come from the web server&apos;s logs instead, imported by
                                hand.
                            </p>
                            <p>
                                They are a snapshot, not a live feed. Run{" "}
                                <code>node scripts/import-crawler-hits.mjs</code> to bring them up
                                to date.
                            </p>
                            <p>
                                The server only keeps about a day of log, and deploying clears it,
                                so anything not imported before a deploy is lost. Run the import
                                daily, and again before you deploy, or this tab will have gaps it
                                cannot tell you about.
                            </p>
                            <p>
                                <strong>ChatGPT-User is the one to watch.</strong> Every other name
                                here is a machine building an index. That one fires when a person
                                inside ChatGPT asks it to open a link, so it means someone was
                                actually sent here.
                            </p>
                            <p>
                                A crawler is only as trustworthy as its name, which anything can
                                copy. These are grouped by what each one called itself.
                            </p>
                        </aside>
                    </>
                )}

                {view === "campaigns" && (
                    <>
                        <div className={styles.cols}>
                            <Panel title="Campaigns" id="camp-h">
                                <TallyTable
                                    rows={campaigns}
                                    head="Campaign"
                                    empty="No tagged links have been clicked yet. Make one below."
                                />
                            </Panel>
                            <Panel title="What they tapped" id="clicks-h">
                                <TallyTable rows={linkClicks} head="Link" empty="No link taps yet." />
                            </Panel>
                        </div>
                        <UtmBuilder />
                    </>
                )}

                {view === "live" && (
                    <>
                        <section className={styles.kpis}>
                            <div className={styles.kpi}>
                                <p className={styles.kpiLabel}>Views</p>
                                <p className={styles.kpiValue}>
                                    {liveRows.filter((r) => r.kind === "view").length}
                                </p>
                                <p className={styles.kpiNote}>Last {LIVE_WINDOW_MIN} minutes</p>
                            </div>
                            <div className={styles.kpi}>
                                <p className={styles.kpiLabel}>People</p>
                                <p className={styles.kpiValue}>{liveVisits}</p>
                            </div>
                            <div className={styles.kpi}>
                                <p className={styles.kpiLabel}>Link taps</p>
                                <p className={styles.kpiValue}>
                                    {liveRows.filter((r) => r.kind === "click").length}
                                </p>
                            </div>
                            <div className={styles.kpi}>
                                <p className={styles.kpiLabel}>Updating</p>
                                <p className={styles.kpiValue}>{liveOn ? "On" : "Off"}</p>
                                <button
                                    type="button"
                                    className={styles.livePause}
                                    onClick={() => setLiveOn((v) => !v)}
                                >
                                    {liveOn ? "Pause" : "Resume"}
                                </button>
                            </div>
                        </section>

                        <Panel
                            title="Happening now"
                            note={liveAt ? `Checked ${timeOnly(liveAt)}, every 20 seconds` : "Checking"}
                            id="live-h"
                        >
                            {liveFeed.length === 0 ? (
                                <p className={styles.empty}>
                                    Nothing in the last {LIVE_WINDOW_MIN} minutes. Open fisga.co in
                                    another tab and it will show up here.
                                </p>
                            ) : (
                                <ol className={styles.feed}>
                                    {liveFeed.map((r, i) => (
                                        <li key={`${r.ts}-${i}`} className={styles.feedRow}>
                                            <span className={styles.feedWhen}>{agoFrom(r.ts)}</span>
                                            <span className={styles.feedWhat}>
                                                {r.kind === "click" ? `tapped ${r.label}` : r.path}
                                            </span>
                                            <span className={styles.feedWho}>
                                                {assistantFor(r.ref_host, r.utm_source) ||
                                                    r.utm_source ||
                                                    r.ref_host ||
                                                    "direct"}
                                                {r.device ? ` · ${r.device}` : ""}
                                            </span>
                                        </li>
                                    ))}
                                </ol>
                            )}
                        </Panel>
                    </>
                )}
            </div>
        </main>
    );
}
