import Link from "next/link";
import Layout from "@/components/layout/Layout";
import { learnArticleBreadcrumbs } from "@/data/learn-articles";
import RevealText from "@/components/effects/RevealText";

export const metadata = {
    title: "What a Go/No-Go Call Should Actually Be Based On | Fisga",
    description: "Most go/no-go calls get made on conviction and a deadline. What the decision looks like when it's made on evidence instead.",
    alternates: {
        canonical: "https://www.fisga.co/learn/what-a-go-no-go-call-should-be-based-on",
        languages: { en: "https://www.fisga.co/learn/what-a-go-no-go-call-should-be-based-on", es: "https://www.fisga.co/es/learn/what-a-go-no-go-call-should-be-based-on" },
    },
};

export default function GoNoGoArticlePage() {
    return (
        <Layout headerStyle={7} footerStyle={7} headerProps={{ forceLogo: "white" }} locale="en" altHref="/es/learn/what-a-go-no-go-call-should-be-based-on" breadcrumbs={learnArticleBreadcrumbs("en", "/learn/what-a-go-no-go-call-should-be-based-on")}>
            <div className="cs-hero bg-neutral-950 pt-160 pb-100">
                <div className="container-2200 px-lg-5 px-3">
                    <p className="cs-eyebrow text-uppercase mb-4">Learn &middot; Feasibility</p>
                    <h1 className="cs-hero__title mb-0 reveal-text">
                        <RevealText>What a go/no-go call should actually be based on.</RevealText>
                    </h1>
                </div>
            </div>
            <div className="bg-neutral-0 pt-120 pb-120">
                <div className="container-2200 px-lg-5 px-3">
                    <div className="row">
                        <div className="col-lg-8 mx-auto at-prose">
                            <div className="p-30 mb-50" style={{ background: "var(--at-neutral-50)", borderLeft: "3px solid var(--at-theme-primary)" }}>
                                <p className="fz-font-lg neutral-900 mb-0">
                                    Most go/no-go meetings end the same way: the most confident person in the room wins, and the deadline makes the call feel final. Neither conviction nor a deadline is evidence that the idea will actually work.
                                </p>
                            </div>

                            <h2 className="mb-20">Conviction is not a substitute for demand</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                A founder or a brand team can be right about an idea for reasons that have nothing to do with whether enough buyers want it at a price that supports the business. Confidence in the product and evidence of demand are different things, and a go/no-go call that only measures the first will keep greenlighting ideas the market was never going to support.
                            </p>

                            <h2 className="mb-20">The three questions a feasibility call actually needs answered</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                A defensible go/no-go rests on three things: whether real buyer demand exists at the scale the business case assumes, whether the market is large enough and growing enough to be worth the investment, and whether your planned channel and pricing actually fit how that buyer already behaves. Skip any one of the three and the decision is resting on hope for whichever piece was never checked.
                            </p>

                            <h2 className="mb-20">Why this works better as a range than a yes or no</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                A feasibility answer that comes back as a flat yes or no hides how close the call actually was. A result reported as a range, demand strong in this segment and weak in that one, viable at this price and not at that one, tells the team exactly where the real risk sits, so the conditions for a later yes are visible even when today&rsquo;s answer is no.
                            </p>

                            <h2 className="mb-20">Grounding the call in real data, not the room&rsquo;s best guess</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                Fisga&rsquo;s feasibility studies score demand, market size, and channel fit using federal demographic and economic data, delivering a directional answer in minutes rather than the six to eight weeks a traditional study takes. See <Link href="/methodology">how that modeling works</Link> and where it should hand off to primary research instead.
                            </p>

                            <h2 className="mb-20">What changes once the deadline isn&rsquo;t the only reason to decide</h2>
                            <p className="fz-font-lg neutral-900 mb-0">
                                None of this is about slowing the decision down. It is about walking into the meeting with the demand question already answered, so the deadline decides when to act, not whether the idea was ever going to work. Read a real feasibility call in the <Link href="/case-studies">case studies</Link>, or <Link href="/contact">get in touch</Link> before your next one.
                            </p>

                            <div className="d-flex flex-wrap align-items-center gap-4 mt-60 pt-50" style={{ borderTop: "1px solid var(--at-neutral-100)" }}>
                                <Link href="/contact" className="at-btn">
                                    <span>
                                        <span className="text-1">Talk to us about your call</span>
                                        <span className="text-2">Talk to us about your call</span>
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
