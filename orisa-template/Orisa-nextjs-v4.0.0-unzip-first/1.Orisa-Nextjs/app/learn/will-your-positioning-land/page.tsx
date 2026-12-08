import Link from "next/link";
import Layout from "@/components/layout/Layout";
import { learnArticleBreadcrumbs } from "@/data/learn-articles";
import RevealText from "@/components/effects/RevealText";

export const metadata = {
    title: "How to Know If Your Positioning Will Land | Fisga",
    description: "A tagline the team loves and a tagline the buyer responds to are two different things. How to find out which one you have before you spend on creative.",
    alternates: {
        canonical: "https://www.fisga.co/learn/will-your-positioning-land",
        languages: { en: "https://www.fisga.co/learn/will-your-positioning-land", es: "https://www.fisga.co/es/learn/will-your-positioning-land" },
    },
};

export default function PositioningArticlePage() {
    return (
        <Layout headerStyle={7} footerStyle={7} headerProps={{ forceLogo: "white" }} locale="en" altHref="/es/learn/will-your-positioning-land" breadcrumbs={learnArticleBreadcrumbs("en", "/learn/will-your-positioning-land")}>
            <div className="cs-hero bg-neutral-950 pt-160 pb-100">
                <div className="container-2200 px-lg-5 px-3">
                    <p className="cs-eyebrow text-uppercase mb-4">Learn &middot; Positioning</p>
                    <h1 className="cs-hero__title mb-0 reveal-text">
                        <RevealText>How to know if your positioning will land.</RevealText>
                    </h1>
                </div>
            </div>
            <div className="bg-neutral-0 pt-120 pb-120">
                <div className="container-2200 px-lg-5 px-3">
                    <div className="row">
                        <div className="col-lg-8 mx-auto at-prose">
                            <div className="p-30 mb-50" style={{ background: "var(--at-neutral-50)", borderLeft: "3px solid var(--at-theme-primary)" }}>
                                <p className="fz-font-lg neutral-900 mb-0">
                                    The room that writes the positioning is almost never the room that buys the product. A claim can win every internal vote and still land flat with the buyer it was written for.
                                </p>
                            </div>

                            <h2 className="mb-20">Why the internal favorite isn&rsquo;t a reliable signal</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                A positioning line that tests well in a meeting has usually been selected for being clever, on-brand, or different from a competitor&rsquo;s, not for moving a specific buyer closer to a purchase. Those are reasonable things to want, and none of them answer the only question that matters before a creative budget gets spent: does this particular claim change this particular segment&rsquo;s intent to buy.
                            </p>

                            <h2 className="mb-20">What a real resonance test actually measures</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                Testing resonance means putting competing claims, messages, or brand angles in front of your actual buyer segments and measuring which one shifts stated purchase intent, not which one gets the most favorable reaction in isolation. A claim can be well liked and still not be the one doing the work; the output worth acting on is which claim moves the needle for which segment, and why.
                            </p>

                            <h2 className="mb-20">Positioning is rarely one message for everyone</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                The same product often needs a different lead claim for different segments, since what reads as a differentiator to one buyer reads as table stakes to another. A segment-by-segment messaging framework, built from how each group actually responded rather than a single winning line, gives a creative team something to brief against instead of one message stretched to try to cover everyone.
                            </p>

                            <h2 className="mb-20">Where the data behind that test comes from</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                Fisga&rsquo;s positioning studies ground this testing in real buyer segments modeled from federal demographic and spending data, scored against the specific claims and angles you&rsquo;re weighing. See <Link href="/methodology">how segments are built and scored</Link> before a result goes into a creative brief.
                            </p>

                            <h2 className="mb-20">What to do once you know which claim wins</h2>
                            <p className="fz-font-lg neutral-900 mb-0">
                                A tested claim is a brief, not a finished ad. Hand the creative team the winning angle, the segment it won with, and the reasoning behind it, and let them build the execution from there, rather than testing a finished campaign only after it is already built. Read a real positioning test in the <Link href="/case-studies">case studies</Link>, or <Link href="/contact">get in touch</Link> before your next creative round.
                            </p>

                            <div className="d-flex flex-wrap align-items-center gap-4 mt-60 pt-50" style={{ borderTop: "1px solid var(--at-neutral-100)" }}>
                                <Link href="/contact" className="at-btn">
                                    <span>
                                        <span className="text-1">Talk to us about your positioning</span>
                                        <span className="text-2">Talk to us about your positioning</span>
                                    </span>
                                </Link>
                                <Link href="/learn" className="fw-600 neutral-900">&larr; Back to Learn</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
