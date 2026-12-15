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

type Tally = { key: string; count: number };

/** Count by one field, biggest first. */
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

function dayKey(iso: string): string {
    return iso.slice(0, 10);
}

/** Every day in the window, including the quiet ones, so the chart has no gaps. */
function buildDays(views: EventRow[], days: number): { day: string; count: number }[] {
    const counts = new Map<string, number>();
    for (const v of views) counts.set(dayKey(v.ts), (counts.get(dayKey(v.ts)) ?? 0) + 1);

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
    const d = new Date(`${day}T12:00:00Z`);
    return d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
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

    // Four gridlines, rounded so the labels are readable numbers.
    const step = Math.max(1, Math.ceil(max / 3));
    const lines = [0, step, step * 2, step * 3].filter((v) => v <= Math.max(max, step * 3));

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
                    const y = PAD_T + innerH - (v / Math.max(max, step * 3)) * innerH;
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
                    const h = (d.count / Math.max(max, step * 3)) * innerH;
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
}: {
    rows: Tally[];
    head: string;
    empty: string;
}) {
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


export default function AnalyticsDashboard() {
    const token = useSyncExternalStore(subscribeToken, tokenSnapshot, tokenServerSnapshot);

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [signingIn, setSigningIn] = useState(false);
    const [loginError, setLoginError] = useState("");

    const [days, setDays] = useState(30);
    const [rows, setRows] = useState<EventRow[]>([]);
    const [loading, setLoading] = useState(false);
    const [dataError, setDataError] = useState("");
    const [capped, setCapped] = useState(false);

    const load = useCallback(
        async (activeToken: string, windowDays: number) => {
            setLoading(true);
            setDataError("");
            const since = new Date();
            since.setDate(since.getDate() - (windowDays - 1));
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
        },
        []
    );

    useEffect(() => {
        if (!token) return;
        const handle = window.setTimeout(() => void load(token, days), 0);
        return () => window.clearTimeout(handle);
    }, [token, days, load]);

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
    }

    const views = useMemo(() => rows.filter((r) => r.kind === "view"), [rows]);
    const clicks = useMemo(() => rows.filter((r) => r.kind === "click"), [rows]);
    const visits = useMemo(
        () => new Set(views.map((v) => v.visit).filter(Boolean)).size,
        [views]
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
    const fromAi = useMemo(
        () => assistants.reduce((sum, a) => sum + a.count, 0),
        [assistants]
    );
    // Which page an assistant sent them to. The prompt itself never reaches
    // us, so the landing page is the closest thing to knowing what was asked:
    // somebody who lands on the cookie study was asking about concept testing,
    // somebody who lands on /methodology was asking how the numbers are made.
    const aiLandings = useMemo(
        () =>
            tally(
                views.filter((r) => assistantFor(r.ref_host, r.utm_source)),
                (r) => r.path
            ),
        [views]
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
                            can show anything. See supabase/site_events.sql for the setup steps.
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

    return (
        <main className={styles.page}>
            <div className={styles.shell}>
                <header className={styles.head}>
                    <div>
                        <h1 className={styles.title}>
                            <span className={styles.mark} aria-hidden="true" />
                            Fisga traffic
                        </h1>
                        <p className={styles.sub}>fisga.co, last {days} days</p>
                    </div>

                    <div className={styles.headActions}>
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
                        <button type="button" className={styles.ghostButton} onClick={onSignOut}>
                            Sign out
                        </button>
                    </div>
                </header>

                {dataError && (
                    <p className={styles.error} role="alert" style={{ marginTop: 22 }}>
                        {dataError}
                    </p>
                )}

                {capped && (
                    <p className={styles.error} role="status" style={{ marginTop: 22 }}>
                        This range has more events than the page loads at once. The numbers below
                        cover the earliest part of it only. Pick a shorter range for an exact count.
                    </p>
                )}

                <section className={styles.kpis} aria-busy={loading}>
                    <div className={styles.kpi}>
                        <p className={styles.kpiLabel}>Page views</p>
                        <p className={styles.kpiValue}>{loading ? "—" : views.length}</p>
                    </div>
                    <div className={styles.kpi}>
                        <p className={styles.kpiLabel}>Visits</p>
                        <p className={styles.kpiValue}>{loading ? "—" : visits}</p>
                        <p className={styles.kpiNote}>One person, one sitting</p>
                    </div>
                    <div className={styles.kpi}>
                        <p className={styles.kpiLabel}>Pages seen</p>
                        <p className={styles.kpiValue}>{loading ? "—" : pages.length}</p>
                    </div>
                    <div className={styles.kpi}>
                        <p className={styles.kpiLabel}>From AI</p>
                        <p className={styles.kpiValue}>{loading ? "\u2014" : fromAi}</p>
                        <p className={styles.kpiNote}>Clicked through from an assistant</p>
                    </div>
                    <div className={styles.kpi}>
                        <p className={styles.kpiLabel}>Link taps</p>
                        <p className={styles.kpiValue}>{loading ? "—" : clicks.length}</p>
                        <p className={styles.kpiNote}>Email, calls, LinkedIn, contact card</p>
                    </div>
                </section>

                <section className={styles.panel} aria-labelledby="trend-heading">
                    <div className={styles.panelHead}>
                        <h2 className={styles.panelTitle} id="trend-heading">
                            Views per day
                        </h2>
                        <span className={styles.panelNote}>Hover a bar for the exact day</span>
                    </div>
                    <div className={styles.panelBody}>
                        {loading ? (
                            <div className={`${styles.skeleton} ${styles.skelChart}`} aria-hidden="true" />
                        ) : (
                            <Bars data={byDay} />
                        )}
                    </div>
                </section>

                <div className={styles.cols}>
                    <section className={styles.panel} aria-labelledby="pages-heading">
                        <div className={styles.panelHead}>
                            <h2 className={styles.panelTitle} id="pages-heading">
                                Most read pages
                            </h2>
                        </div>
                        <div className={styles.panelBody}>
                            {loading ? (
                                <div className={`${styles.skeleton} ${styles.skelLine}`} aria-hidden="true" />
                            ) : (
                                <TallyTable rows={pages} head="Page" empty="No page views yet." />
                            )}
                        </div>
                    </section>

                    <section className={styles.panel} aria-labelledby="sources-heading">
                        <div className={styles.panelHead}>
                            <h2 className={styles.panelTitle} id="sources-heading">
                                Where they came from
                            </h2>
                            <span className={styles.panelNote}>Direct means no referrer</span>
                        </div>
                        <div className={styles.panelBody}>
                            {loading ? (
                                <div className={`${styles.skeleton} ${styles.skelLine}`} aria-hidden="true" />
                            ) : (
                                <TallyTable rows={sources} head="Source" empty="Nothing recorded yet." />
                            )}
                        </div>
                    </section>

                    <section className={styles.panel} aria-labelledby="campaigns-heading">
                        <div className={styles.panelHead}>
                            <h2 className={styles.panelTitle} id="campaigns-heading">
                                Campaigns
                            </h2>
                        </div>
                        <div className={styles.panelBody}>
                            {loading ? (
                                <div className={`${styles.skeleton} ${styles.skelLine}`} aria-hidden="true" />
                            ) : (
                                <TallyTable
                                    rows={campaigns}
                                    head="Campaign"
                                    empty="No tagged links have been clicked yet. Make one below."
                                />
                            )}
                        </div>
                    </section>

                    <section className={styles.panel} aria-labelledby="ai-heading">
                        <div className={styles.panelHead}>
                            <h2 className={styles.panelTitle} id="ai-heading">
                                AI assistants
                            </h2>
                            <span className={styles.panelNote}>People, not crawlers</span>
                        </div>
                        <div className={styles.panelBody}>
                            {loading ? (
                                <div className={`${styles.skeleton} ${styles.skelLine}`} aria-hidden="true" />
                            ) : (
                                <TallyTable
                                    rows={assistants}
                                    head="Assistant"
                                    empty="Nobody has arrived from an assistant yet."
                                />
                            )}
                        </div>
                    </section>

                    <section className={styles.panel} aria-labelledby="ai-landing-heading">
                        <div className={styles.panelHead}>
                            <h2 className={styles.panelTitle} id="ai-landing-heading">
                                What AI sent them to read
                            </h2>
                            <span className={styles.panelNote}>Your best clue to the question</span>
                        </div>
                        <div className={styles.panelBody}>
                            {loading ? (
                                <div className={`${styles.skeleton} ${styles.skelLine}`} aria-hidden="true" />
                            ) : (
                                <TallyTable
                                    rows={aiLandings}
                                    head="Landing page"
                                    empty="No assistant has sent anyone yet."
                                />
                            )}
                        </div>
                    </section>

                    <section className={styles.panel} aria-labelledby="clicks-heading">
                        <div className={styles.panelHead}>
                            <h2 className={styles.panelTitle} id="clicks-heading">
                                What they tapped
                            </h2>
                        </div>
                        <div className={styles.panelBody}>
                            {loading ? (
                                <div className={`${styles.skeleton} ${styles.skelLine}`} aria-hidden="true" />
                            ) : (
                                <TallyTable rows={linkClicks} head="Link" empty="No link taps yet." />
                            )}
                        </div>
                    </section>
                </div>

                <UtmBuilder />
            </div>
        </main>
    );
}
