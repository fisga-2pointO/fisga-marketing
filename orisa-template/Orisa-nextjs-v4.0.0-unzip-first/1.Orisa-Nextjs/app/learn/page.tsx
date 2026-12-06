import Link from "next/link";
import Layout from "@/components/layout/Layout";
import RevealText from "@/components/effects/RevealText";

export const metadata = {
    title: "Learn: Pricing, Positioning and Market Research Questions, Answered | Fisga",
    description: "Plain-language answers to the questions CPG brands and operators ask before a pricing, positioning, launch or market entry decision.",
};

export default function LearnPage() {
    return (
        <Layout headerStyle={7} footerStyle={7} headerProps={{ forceLogo: "white" }}>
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
                        <div className="col-lg-8 mx-auto text-center">
                            <p className="fz-font-lg neutral-900">
                                The first articles are on their way. In the meantime, see the <Link href="/faq">FAQ</Link> or the <Link href="/case-studies">case studies</Link>.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
