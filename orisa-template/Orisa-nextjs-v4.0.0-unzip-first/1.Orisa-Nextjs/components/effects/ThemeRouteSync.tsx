"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const isDarkPath = (path: string) => /-dark\/?$/.test(path);

export default function ThemeRouteSync() {
    const pathname = usePathname();

    useEffect(() => {
        const html = document.documentElement;
        // Mirrors theme-init.js: the header's toggle is gone, so with no way
        // to switch back out of dark mode the theme is fixed to light on
        // every route change too, ignoring any stored value or OS preference.
        html.setAttribute("data-bs-theme", isDarkPath(pathname) ? "dark" : "light");
    }, [pathname]);

    return null;
}
