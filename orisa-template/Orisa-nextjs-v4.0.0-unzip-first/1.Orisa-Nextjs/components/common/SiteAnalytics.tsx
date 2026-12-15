"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { labelForLink, recordClick, recordView } from "@/lib/analytics";

/**
 * Records page views and outbound clicks. Mounted once in the root layout.
 *
 * Renders nothing. If the Supabase environment variables are missing, or the
 * page is not running on fisga.co, every call inside is a no-op, so local
 * development and preview builds stay out of the numbers.
 */
export default function SiteAnalytics() {
    const pathname = usePathname();

    // One view per page. usePathname changes on client-side navigation too,
    // so moving between pages without a reload still counts.
    useEffect(() => {
        if (!pathname) return;
        recordView(pathname);
    }, [pathname]);

    // One listener for the whole document, in the capture phase so it still
    // runs if something downstream stops the event.
    useEffect(() => {
        function onClick(e: MouseEvent) {
            const target = e.target as HTMLElement | null;
            const anchor = target?.closest?.("a");
            if (!anchor) return;

            const label = labelForLink(
                anchor.getAttribute("href") ?? "",
                window.location.hostname
            );
            if (label) recordClick(window.location.pathname, label);
        }

        document.addEventListener("click", onClick, true);
        return () => document.removeEventListener("click", onClick, true);
    }, []);

    return null;
}
