"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const isSpanishPath = (path: string) => path === "/es" || path.startsWith("/es/");

export default function HtmlLangSync() {
    const pathname = usePathname();

    useEffect(() => {
        // Static export has no middleware/locale routing, so <html lang> can't
        // be set server-side per route; this mirrors ThemeRouteSync's pattern
        // to keep it correct for screen readers and search engines.
        document.documentElement.lang = isSpanishPath(pathname) ? "es" : "en";
    }, [pathname]);

    return null;
}
