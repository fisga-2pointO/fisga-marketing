import Link from "next/link";
import Layout from "@/components/layout/Layout";
import RevealText from "@/components/effects/RevealText";

/* STATUS: template, ported from the live site's placeholder copy. Every "Copy needed"
   block below is a stand-in for Eduardo's approved text, not a finished answer.
   Replace each one, then flip robots back to index. */

export const metadata = {
    title: "How Fisga Works: Methodology and Data Sources | Fisga",
    description: "How Fisga turns a business question into a grounded answer: the data behind each study, how buyer segments are built and scored, and how confidence ranges are reported.",
    robots: { index: false, follow: true },
};

export default function MethodologyPage() {
    return (
        <Layout headerStyle={7} footerStyle={7} headerProps={{ forceLogo: "white" }}>
            <div className="cs-hero bg-neutral-950 pt-160 pb-100">
                <div className="container-2200 px-lg-5 px-3">
                    <p className="cs-eyebrow text-uppercase mb-4">Methodology</p>
                    <h1 className="cs-hero__title mb-0 reveal-text">
                        <RevealText>How Fisga works.</RevealText>
                    </h1>
                    <p className="cs-hero__meta mt-30 mb-0">
                        By <Link href="/about/ed-henriques">Eduardo Henriques</Link> &middot; Last reviewed October 5, 2026
                    </p>
                </div>
            </div>
            <div className="bg-neutral-0 pt-120 pb-120">
                <div className="container-2200 px-lg-5 px-3">
                    <div className="row">
                        <div className="col-lg-8 mx-auto">
                            <div className="p-30 mb-50" style={{ background: "var(--at-neutral-50)", borderLeft: "3px solid var(--at-theme-primary)" }}>
                                <p className="fz-font-lg neutral-900 mb-0">
                                    <strong>In one paragraph, copy needed:</strong> a 2 to 3 sentence summary of how a Fisga study goes from question to answer.
                                </p>
                            </div>

                            <h2 className="mb-20">The question and the brief</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                <strong>Copy needed:</strong> how a decision is captured and scoped before a study runs.
                            </p>

                            <h2 className="mb-20">The data behind every study</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                <strong>Copy needed:</strong> what kinds of public data ground each study (demographics, spending, economic, health and behavior, search signals) and how client documents add context.
                            </p>

                            <h2 className="mb-20">How buyer segments are built</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                <strong>Copy needed:</strong> how consumer profiles are constructed, calibrated and grouped into segments.
                            </p>

                            <h2 className="mb-20">How findings are scored and reported</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                <strong>Copy needed:</strong> ranges and confidence intervals, what &ldquo;high intent&rdquo; means, and how to read a result.
                            </p>

                            <h2 className="mb-20">Limits and when to use other research</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                <strong>Copy needed:</strong> what Fisga is and is not designed to answer. Being clear about limits makes the page more credible to readers.
                            </p>

                            <h2 className="mb-20">See it applied</h2>
                            <p className="fz-font-lg neutral-900 mb-0">
                                Each <Link href="/case-studies">case study</Link> walks through a real decision from brief to recommendation.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
