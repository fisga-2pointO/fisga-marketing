import Link from "next/link";
import Layout from "@/components/layout/Layout";
import { learnArticleBreadcrumbs } from "@/data/learn-articles";
import RevealText from "@/components/effects/RevealText";

export const metadata = {
    title: "How to Price a New Product Without Guessing | Fisga",
    description: "Why cost-plus and copying the category leader both skip the one variable that actually sets your price: what this buyer will pay for this product.",
    alternates: {
        canonical: "https://www.fisga.co/learn/pricing-a-new-product-without-guessing",
        languages: { en: "https://www.fisga.co/learn/pricing-a-new-product-without-guessing", es: "https://www.fisga.co/es/learn/pricing-a-new-product-without-guessing" },
    },
};

export default function PricingArticlePage() {
    return (
        <Layout headerStyle={7} footerStyle={7} headerProps={{ forceLogo: "white" }} locale="en" altHref="/es/learn/pricing-a-new-product-without-guessing" breadcrumbs={learnArticleBreadcrumbs("en", "/learn/pricing-a-new-product-without-guessing")}>
            <div className="cs-hero bg-neutral-950 pt-160 pb-100">
                <div className="container-2200 px-lg-5 px-3">
                    <p className="cs-eyebrow text-uppercase mb-4">Learn &middot; Pricing</p>
                    <h1 className="cs-hero__title mb-0 reveal-text">
                        <RevealText>How to price a new product without guessing.</RevealText>
                    </h1>
                </div>
            </div>
            <div className="bg-neutral-0 pt-120 pb-120">
                <div className="container-2200 px-lg-5 px-3">
                    <div className="row">
                        <div className="col-lg-8 mx-auto at-prose">
                            <div className="p-30 mb-50" style={{ background: "var(--at-neutral-50)", borderLeft: "3px solid var(--at-theme-primary)" }}>
                                <p className="fz-font-lg neutral-900 mb-0">
                                    Most new prices get set two ways: add a margin to what the product costs, or match whatever the category leader charges. Neither one asks the question that actually decides whether the price works: what will this buyer pay for this product.
                                </p>
                            </div>

                            <h2 className="mb-20">The gut-number problem</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                Cost-plus tells you the price you need to survive. It says nothing about the price the market will bear. Matching a competitor tells you where the category sits today, not where your buyer&rsquo;s willingness to pay actually falls, which shifts by segment, by region, and by what the product itself promises. Both approaches skip the one input a defensible price depends on: real buyer demand at a range of price points, for this specific product.
                            </p>

                            <h2 className="mb-20">What a defensible price actually answers</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                A real pricing answer is three things, not one number. It is the range buyers in a given segment will pay before demand meaningfully drops. It is the point inside that range, often called the price cliff, where a further increase stops gaining margin and starts losing buyers outright. And it is how both of those move across segments and geographies, since a price that clears easily in one market can sit right at the cliff in another.
                            </p>

                            <h2 className="mb-20">Why the input has to be grounded, not assumed</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                A price cliff is only useful if it is built from how real buyers actually spend, not from a dozen opinions in a conference room. Fisga grounds every pricing study in federal data on household spending, demographics, and the broader economy, then models the buyer population a study needs and scores price sensitivity against it. See <Link href="/methodology">the methodology</Link> for exactly how that modeling works and where its limits are.
                            </p>

                            <h2 className="mb-20">What changes once you have a range instead of a number</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                A single price feels precise and tells you nothing about your room to maneuver. A range tells you how much pricing power you actually have, whether a planned discount is giving away margin you never needed to give up, and which segment can absorb a higher number without flinching. It turns a pricing decision from a guess defended after the fact into a call made with the evidence in front of you first.
                            </p>

                            <h2 className="mb-20">When to still bring in a live pricing study</h2>
                            <p className="fz-font-lg neutral-900 mb-0">
                                A modeled range is built to narrow a pricing decision quickly, not to replace primary research when a single number carries regulatory, safety, or multi-million-dollar weight. For calls at that scale, use a study like this to narrow the field to a short list of prices, then validate the finalists with real respondents before you commit. For most launch and repricing decisions, the range itself is the answer. See a real example in the <Link href="/case-studies">case studies</Link>, or <Link href="/contact">get in touch</Link> to talk through yours.
                            </p>

                            <div className="d-flex flex-wrap align-items-center gap-4 mt-60 pt-50" style={{ borderTop: "1px solid var(--at-neutral-100)" }}>
                                <Link href="/contact" className="at-btn">
                                    <span>
                                        <span className="text-1">Talk to us about your pricing</span>
                                        <span className="text-2">Talk to us about your pricing</span>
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
