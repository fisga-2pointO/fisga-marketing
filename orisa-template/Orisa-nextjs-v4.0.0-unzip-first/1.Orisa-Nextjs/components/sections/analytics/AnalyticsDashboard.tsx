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
    forgetToken,
    isConfigured,
    signIn,
    subscribeToken,
    tokenServerSnapshot,
    tokenSnapshot,
    type EventRow,
} from "@/lib/analyticsApi";
import { assistantFor } from "@/lib/aiSources";
import UtmBuilder from "./UtmBuilder";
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
    { id: "ai", label: "AI visits" },
    { id: "campaigns", label: "Campaigns" },
    { id: "live", label: "Live" },
] as const;
type ViewId = (typeof VIEWS)[number]["id"];

const LIVE_WINDOW_MIN = 30;
const LIVE_POLL_MS = 20000;

type Tally = { key: string; count: number };

function tally(rows: EventRow[], pick: (r: EventRow) => string | null): Tally[] {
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

function TallyTable({ rows, head, empty }: { rows: Tally[]; head: string; empty: string }) {
    if (!rows.length) return <p className={styles.empty}>{empty}</p>;
    const top = rows.slice(0, 8);
    const max = top[0].count;
    return (
        <div className={styles.tableWrap}>
            <table className={styles.table}>
                <thead>
                    <tr>
                        <th scope="col">{head}</th>
                        <th scope="col" className={styles.num}>
                            Views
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

    const current = useMemo(() => rows.filter((r) => r.ts >= cutoff), [rows, cutoff]);
    const previous = useMemo(() => rows.filter((r) => r.ts < cutoff), [rows, cutoff]);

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
                                the rest, never run JavaScript and so never appear here. Those are
                                only visible in the server or CDN logs.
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
