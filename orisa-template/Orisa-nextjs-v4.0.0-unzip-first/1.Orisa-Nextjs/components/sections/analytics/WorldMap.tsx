"use client";

import { useMemo } from "react";
import { COUNTRY_NAMES, COUNTRY_PATHS, MAP_H, MAP_W } from "@/lib/worldMap";
import styles from "./analytics.module.css";

export type CountryCount = { code: string; name: string; count: number };

/**
 * Visits by country, shaded light to dark against the busiest one.
 *
 * Counts are shaded on a square-root scale. On a straight linear scale one
 * dominant country leaves every other country at the palest shade, which reads
 * as "nowhere else", and early on that is exactly the wrong impression.
 */
export default function WorldMap({ data }: { data: CountryCount[] }) {
    const { byCode, max } = useMemo(() => {
        const m = new Map<string, number>();
        for (const d of data) m.set(d.code.toUpperCase(), d.count);
        return { byCode: m, max: Math.max(1, ...data.map((d) => d.count)) };
    }, [data]);

    const total = useMemo(() => data.reduce((s, d) => s + d.count, 0), [data]);

    const label =
        total === 0
            ? "World map. No visits have been placed yet."
            : `World map of ${total} ${total === 1 ? "visit" : "visits"} across ` +
              `${data.length} ${data.length === 1 ? "country" : "countries"}. ` +
              `Most from ${data[0]?.name ?? "unknown"}.`;

    return (
        <div className={styles.mapWrap}>
            <svg
                className={styles.map}
                viewBox={`0 0 ${MAP_W} ${MAP_H}`}
                role="img"
                aria-label={label}
            >
                {Object.entries(COUNTRY_PATHS).map(([code, d]) => {
                    const count = byCode.get(code) ?? 0;
                    const weight = count ? Math.sqrt(count) / Math.sqrt(max) : 0;
                    return (
                        <path
                            key={code}
                            d={d}
                            className={count ? styles.mapOn : styles.mapOff}
                            style={count ? { opacity: 0.25 + 0.75 * weight } : undefined}
                        >
                            {count > 0 && (
                                <title>{`${COUNTRY_NAMES[code] ?? code}: ${count} ${
                                    count === 1 ? "visit" : "visits"
                                }`}</title>
                            )}
                        </path>
                    );
                })}
            </svg>
        </div>
    );
}
