import React from "react";
import "@/public/assets/css/vendors/bootstrap.min.css";
import "@/public/assets/css/vendors/swiper-bundle.min.css";
import "@/public/assets/css/vendors/nice-select.css";
import "@/public/assets/css/vendors/magnific-popup.css";
import "@/public/assets/css/vendors/odometer.css";
import "@/public/assets/css/vendors/spacing.css";


import "@/public/assets/css/main.css";
import "@/public/assets/css/sticky-cards.css";

import type { Metadata, Viewport } from "next";
import { Roboto } from "next/font/google";
import SiteAnalytics from "@/components/common/SiteAnalytics";
import GoogleAnalytics from "@/components/common/GoogleAnalytics";

const robotoBody = Roboto({
    subsets: ["latin"],
    weight: ["300", "400", "500", "700", "900"],
    display: "swap",
    variable: "--at-ff-body",
});

const robotoHeading = Roboto({
    subsets: ["latin"],
    weight: ["300", "400", "500", "700", "900"],
    display: "swap",
    variable: "--at-ff-heading",
});

const SITE_TITLE = "Fisga: Pricing, Positioning & Market Research in Minutes";
const SITE_DESCRIPTION = "Decision intelligence for CPG brands, grounded in federal data.";
const OG_IMAGE = "/assets/imgs/og/fisga-og-image.png";

export const metadata: Metadata = {
    metadataBase: new URL("https://www.fisga.co"),
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
        },
    },
    openGraph: {
        title: SITE_TITLE,
        description: SITE_DESCRIPTION,
        url: "https://www.fisga.co",
        siteName: "Fisga",
        type: "website",
        locale: "en_US",
        images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Fisga: decision intelligence for CPG brands" }],
    },
    twitter: {
        card: "summary_large_image",
        title: SITE_TITLE,
        description: SITE_DESCRIPTION,
        images: [OG_IMAGE],
    },
};

const ORGANIZATION_SCHEMA = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://www.fisga.co/#organization",
    name: "Fisga",
    url: "https://www.fisga.co",
    logo: "https://www.fisga.co/assets/imgs/template/logo/fisga-logo-dark-dot.png",
    description: "Decision intelligence platform for CPG brands, grounded in federal data.",
    sameAs: ["https://www.linkedin.com/company/fisga-ai-insights/"],
    knowsAbout: [
        "Price & Pricing Research",
        "Market Segmentation",
        "Concept Testing",
        "Packaged Goods",
        "Census Data & Demographic Analysis",
    ],
    hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Fisga study types",
        itemListElement: [
            {
                "@type": "Offer",
                itemOffered: { "@type": "Service", name: "Price & Pricing Research" },
            },
            {
                "@type": "Offer",
                itemOffered: { "@type": "Service", name: "Market Segmentation" },
            },
            {
                "@type": "Offer",
                itemOffered: { "@type": "Service", name: "Concept Testing" },
            },
            {
                "@type": "Offer",
                itemOffered: { "@type": "Service", name: "Census Data & Demographic Analysis" },
            },
        ],
    },
};

const WEBSITE_SCHEMA = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Fisga",
    url: "https://www.fisga.co",
    description: SITE_DESCRIPTION,
    publisher: { "@id": "https://www.fisga.co/#organization" },
    inLanguage: ["en", "es"],
};

export const viewport: Viewport = {
    colorScheme: "light",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" data-bs-theme="light" data-scroll-behavior="smooth" suppressHydrationWarning>
            <head>
                {/* Tells Chrome's auto dark-mode-for-web-contents and the Dark
                    Reader extension that this site is already themed, so
                    neither force-repaints it dark after the initial render. */}
                <meta name="darkreader-lock" />
                {/* Vendor bundle path; matches original HTML template */}
                {/* eslint-disable-next-line @next/next/no-css-tags */}
                <link
                    href="/assets/css/vendors/font-awesome-pro.css"
                    rel="stylesheet"
                />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_SCHEMA) }}
                />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(WEBSITE_SCHEMA) }}
                />
            </head>
            <body className={`${robotoBody.variable} ${robotoHeading.variable}`}>
                <div className="px-blur-bottom"></div>
                <SiteAnalytics />
                <GoogleAnalytics />
                {children}
            </body>
        </html>
    );
}
