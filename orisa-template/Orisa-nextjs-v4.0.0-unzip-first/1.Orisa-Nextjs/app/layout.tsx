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

export const metadata: Metadata = {
    title: "Fisga: Pricing, Positioning & Market Research in Minutes",
    description: "Decision intelligence for CPG brands, grounded in federal data.",
};

const ORGANIZATION_SCHEMA = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Fisga",
    url: "https://fisga.co",
    logo: "https://fisga.co/assets/imgs/template/logo/fisga-logo-dark-dot.png",
    description: "Decision intelligence platform for CPG brands, grounded in federal data.",
    sameAs: ["https://www.linkedin.com/company/fisga-ai-insights/"],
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
        <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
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
                {/* Blocking theme init before paint; App Router has no pages/_document for beforeInteractive Script */}
                {/* eslint-disable-next-line @next/next/no-sync-scripts */}
                <script src="/scripts/theme-init.js" />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_SCHEMA) }}
                />
            </head>
            <body className={`${robotoBody.variable} ${robotoHeading.variable}`}>
                <div className="px-blur-bottom"></div>
                {children}
            </body>
        </html>
    );
}
