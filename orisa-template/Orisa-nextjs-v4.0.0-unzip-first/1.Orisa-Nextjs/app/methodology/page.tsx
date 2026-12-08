import Link from "next/link";
import Layout from "@/components/layout/Layout";
import RevealText from "@/components/effects/RevealText";

export const metadata = {
    title: "How Fisga Works: Methodology and Data Sources | Fisga",
    description: "How Fisga turns a business question into a grounded answer: the data behind each study, how buyer segments are built and scored, and how confidence ranges are reported.",
    alternates: {
        canonical: "https://www.fisga.co/methodology",
        languages: { en: "https://www.fisga.co/methodology", es: "https://www.fisga.co/es/methodology" },
    },
};

export default function MethodologyPage() {
    return (
        <Layout headerStyle={7} footerStyle={7} headerProps={{ forceLogo: "white" }} locale="en" altHref="/es/methodology">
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
                                    A Fisga study starts with a business decision, not a survey. We ground every study in federal data, model a buyer population from it, and score the outcome as a range rather than a single number, so you can see how confident a finding actually is before you act on it.
                                </p>
                            </div>

                            <h2 className="mb-20">The question and the brief</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                Before a study runs, we capture the decision on the table: what is being decided, by when, and what getting it wrong would cost. That brief sets the scope of the study, which buyer population matters, which markets apply, and which outcome actually needs to be sized or ranked, so the study answers the real question instead of a generic one.
                            </p>

                            <h2 className="mb-20">The data behind every study</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                Every study is grounded in federal data on demographics, household spending, and the broader economy, combined with your brief and any supporting documents you share. That federal data sets the real-world baseline a study is built against; it is not a substitute for it.
                            </p>

                            <h2 className="mb-20">How buyer segments are built</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                From that baseline, we model a buyer population sized to the decision and calibrate it against the federal data until its demographic and spending mix matches the real population it is meant to represent. Segments are groups within that population who share how they respond to the same question, not a fixed list we reuse from study to study.
                            </p>

                            <h2 className="mb-20">How findings are scored and reported</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                Every finding is reported as a range, never a single point estimate, so a result that sits near the edge of its range is visibly less certain than one near the center. We test this modeling approach against independent public survey benchmarks, with the benchmark&rsquo;s own answers kept out of the model&rsquo;s prompts by a hard technical check, so a match can never be leaked in ahead of time. That validation work is ongoing, and we are direct with clients about where it currently stands.
                            </p>

                            <h2 className="mb-20">Limits and when to use other research</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                Fisga models a buyer population from data; it does not survey real respondents directly. It is built to size and rank decisions quickly, not to replace primary research when a single number carries regulatory, safety, or multi-million-dollar weight. For those calls, use Fisga to narrow the field, then validate the finalists with real respondents.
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
