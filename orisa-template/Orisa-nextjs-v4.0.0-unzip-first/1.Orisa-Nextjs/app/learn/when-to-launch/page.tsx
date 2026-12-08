import Link from "next/link";
import Layout from "@/components/layout/Layout";
import { learnArticleBreadcrumbs } from "@/data/learn-articles";
import RevealText from "@/components/effects/RevealText";

export const metadata = {
    title: "When to Launch: Timing a Launch Without Missing the Window | Fisga",
    description: "A launch window is a question about demand and readiness, not a date on a calendar. What to check before you commit to one.",
    alternates: {
        canonical: "https://www.fisga.co/learn/when-to-launch",
        languages: { en: "https://www.fisga.co/learn/when-to-launch", es: "https://www.fisga.co/es/learn/when-to-launch" },
    },
};

export default function LaunchTimingArticlePage() {
    return (
        <Layout headerStyle={7} footerStyle={7} headerProps={{ forceLogo: "white" }} locale="en" altHref="/es/learn/when-to-launch" breadcrumbs={learnArticleBreadcrumbs("en", "/learn/when-to-launch")}>
            <div className="cs-hero bg-neutral-950 pt-160 pb-100">
                <div className="container-2200 px-lg-5 px-3">
                    <p className="cs-eyebrow text-uppercase mb-4">Learn &middot; Launch Timing</p>
                    <h1 className="cs-hero__title mb-0 reveal-text">
                        <RevealText>When to launch, and how to tell you&rsquo;re not early or late.</RevealText>
                    </h1>
                </div>
            </div>
            <div className="bg-neutral-0 pt-120 pb-120">
                <div className="container-2200 px-lg-5 px-3">
                    <div className="row">
                        <div className="col-lg-8 mx-auto at-prose">
                            <div className="p-30 mb-50" style={{ background: "var(--at-neutral-50)", borderLeft: "3px solid var(--at-theme-primary)" }}>
                                <p className="fz-font-lg neutral-900 mb-0">
                                    &ldquo;Is now the right time&rdquo; usually gets answered with a budget cycle or a trade show date. Those pick a date you can hit, not a date the market is actually ready for. The two can line up. Often they don&rsquo;t.
                                </p>
                            </div>

                            <h2 className="mb-20">A launch window is a demand question, not a calendar question</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                Launching on a fixed date treats timing as a logistics problem: have the product ready, have the budget approved, pick a quarter. What actually determines whether a window is open is whether enough of your target buyer is ready to act now, not in six months, and whether the category around you is heading toward that readiness or away from it. A product can be fully built and still be early, or fully built and already late.
                            </p>

                            <h2 className="mb-20">Too early looks like interest without urgency</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                The most common timing mistake is launching to a segment that likes the idea but has no pressing reason to switch today. Interest without urgency shows up as polite engagement and soft conversion: people will say yes in a conversation and then do nothing. A study that measures stated interest alone will miss this; one that measures purchase intent against a real price and a real moment will usually catch it.
                            </p>

                            <h2 className="mb-20">Too late looks like a shrinking first-mover advantage</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                On the other side, waiting for certainty often means waiting until the segment most worth winning has already picked a habit, a brand, or a workaround. The signal here is less about your product and more about the category: is buyer behavior still unsettled, or has it already hardened around an incumbent. A market that has hardened can still be entered, but it takes a sharper wedge and a longer runway than one still being decided.
                            </p>

                            <h2 className="mb-20">What to check before you commit to a date</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                Three things are worth knowing before a launch date goes on the calendar: whether your target segment&rsquo;s purchase intent, at your real price, is already strong enough to convert, how that intent compares across the regions you could launch into first, and whether anything in the broader economic picture, such as household spending trends in the category, is moving toward or away from you. Fisga&rsquo;s feasibility and pricing studies are built to answer exactly these, grounded in federal demographic and spending data rather than a single market&rsquo;s best guess. See <Link href="/methodology">how that modeling works</Link>.
                            </p>

                            <h2 className="mb-20">When the calendar date still wins</h2>
                            <p className="fz-font-lg neutral-900 mb-0">
                                None of this means ignore real constraints. A trade show, a seasonal buying cycle, or a funding runway are all legitimate reasons a date is fixed. The point is to walk into that date knowing whether demand is actually there yet, not finding out after the launch. Read a real example in the <Link href="/case-studies">case studies</Link>, or <Link href="/contact">get in touch</Link> before your next one.
                            </p>

                            <div className="d-flex flex-wrap align-items-center gap-4 mt-60 pt-50" style={{ borderTop: "1px solid var(--at-neutral-100)" }}>
                                <Link href="/contact" className="at-btn">
                                    <span>
                                        <span className="text-1">Talk to us about your timing</span>
                                        <span className="text-2">Talk to us about your timing</span>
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
