"use client";

import Script from "next/script";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Google Analytics 4, alongside our own beacon rather than in place of it.
//
// The two will not agree, and ours is the closer number: GA is blocked by most
// ad blockers, which a technical B2B audience runs a lot of. GA is here for the
// things it is genuinely good at, such as landing pages, engagement time and
// the Search Console link, not as the source of truth for how many people came.
//
// Nothing loads unless NEXT_PUBLIC_GA_ID is set at build time, so local work
// and preview builds stay out of the property.
//
// Note that this does set cookies, which our own beacon does not. See
// ANALYTICS_SETUP.md for what that means for the privacy policy.

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

declare global {
    interface Window {
        dataLayer?: unknown[];
        gtag?: (...args: unknown[]) => void;
    }
}

export default function GoogleAnalytics() {
    const pathname = usePathname();

    // This is a static export with client-side navigation between pages, so
    // only the first page would be counted without telling gtag about the rest.
    useEffect(() => {
        if (!GA_ID || !pathname || typeof window.gtag !== "function") return;
        window.gtag("event", "page_view", {
            page_path: pathname,
            page_location: window.location.href,
        });
    }, [pathname]);

    if (!GA_ID) return null;

    return (
        <>
            <Script
                src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
                strategy="afterInteractive"
            />
            <Script id="ga-init" strategy="afterInteractive">
                {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
gtag('config', '${GA_ID}', { send_page_view: true });`}
            </Script>
        </>
    );
}
