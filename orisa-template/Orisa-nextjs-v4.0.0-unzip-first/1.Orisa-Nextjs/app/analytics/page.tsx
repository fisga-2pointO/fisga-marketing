import type { Metadata } from "next";
import AnalyticsDashboard from "@/components/sections/analytics/AnalyticsDashboard";

// Private page. Kept out of search engines here, and out of sitemap.ts, which
// is an explicit allow-list rather than a crawl of the route tree.
export const metadata: Metadata = {
    title: "Traffic | Fisga",
    robots: { index: false, follow: false, nocache: true },
};

export default function AnalyticsPage() {
    return <AnalyticsDashboard />;
}
