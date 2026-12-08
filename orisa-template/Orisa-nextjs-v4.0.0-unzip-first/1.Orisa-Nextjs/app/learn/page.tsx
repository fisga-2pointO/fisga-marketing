import Link from "next/link";
import Layout from "@/components/layout/Layout";
import RevealText from "@/components/effects/RevealText";
import { LEARN_ARTICLES } from "@/data/learn-articles";

export const metadata = {
    title: "Learn: Pricing, Positioning and Market Research Questions, Answered | Fisga",
    description: "Plain-language answers to the questions CPG brands and operators ask before a pricing, positioning, launch or market entry decision.",
    alternates: {
        canonical: "https://www.fisga.co/learn",
        languages: { en: "https://www.fisga.co/learn", es: "https://www.fisga.co/es/learn" },
    },
};

export default function LearnPage() {
    return (
        <Layout headerStyle={7} footerStyle={7} headerProps={{ forceLogo: "white" }} locale="en" altHref="/es/learn">
            <div className="cs-hero bg-neutral-950 pt-160 pb-100">
                <div className="container-2200 px-lg-5 px-3">
                    <p className="cs-eyebrow text-uppercase mb-4">Learn</p>
                    <h1 className="cs-hero__title mb-0 reveal-text">
                        <RevealText>Hard questions, answered plainly.</RevealText>
                    </h1>
                    <p className="cs-hero__dek mt-30 mb-0" style={{ maxWidth: 640 }}>
                        Each article answers one question teams ask before a pricing, positioning, launch or market entry decision, with the reasoning and the data behind the answer.
                    </p>
                </div>
            </div>
            <div className="bg-neutral-0 pt-120 pb-120">
                <div className="container-2200 px-lg-5 px-3">
                    <div className="row">
                        <div className="col-lg-8 mx-auto at-prose">
                            {LEARN_ARTICLES.map((article, i) => (
                                <div
                                    key={article.href}
                                    className="pt-40 pb-40"
                                    style={i > 0 ? { borderTop: "1px solid var(--at-neutral-100)" } : undefined}
                                >
                                    <p className="fz-font-sm text-uppercase fw-600 mb-2" style={{ color: "var(--at-neutral-500)", letterSpacing: "0.04em" }}>
                                        {article.category}
                                    </p>
                                    <h2 className="h4 mb-3">
                                        <Link href={article.href} className="neutral-900">{article.title}</Link>
                                    </h2>
                                    <p className="fz-font-lg neutral-900 mb-4">{article.dek}</p>
                                    <Link href={article.href} className="at-btn btn-sm">
                                        <span>
                                            <span className="text-1">Read the full breakdown</span>
                                            <span className="text-2">Read the full breakdown</span>
                                        </span>
                                    </Link>
                                </div>
                            ))}

                            <p className="fz-font-lg neutral-900 mt-40">
                                More questions? See the <Link href="/faq">FAQ</Link> or the <Link href="/case-studies">case studies</Link>.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
