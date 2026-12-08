import Link from "next/link";
import Layout from "@/components/layout/Layout";
import RevealText from "@/components/effects/RevealText";

export const metadata = {
    title: "Fisga FAQ: Pricing, Positioning and Market Research Questions, Answered",
    description: "Answers to 15 common questions about pricing, feasibility, segmentation, positioning and concept testing, and how Fisga answers them in minutes with federal data.",
    alternates: {
        canonical: "https://www.fisga.co/faq",
        languages: { en: "https://www.fisga.co/faq", es: "https://www.fisga.co/es/faq" },
    },
};

interface FaqItem {
    id: string;
    q: string;
    a: React.ReactNode;
}

interface FaqCategory {
    id: string;
    title: string;
    items: FaqItem[];
}

const CATEGORIES: FaqCategory[] = [
    {
        id: "pricing",
        title: "Pricing",
        items: [
            {
                id: "p1",
                q: "How do I figure out the right price for my product?",
                a: "Fisga's Pricing Study identifies what your target buyers will actually pay, including price sensitivity by segment, the point where demand drops (the price cliff), and the optimal launch price. It runs in minutes using federal consumer spending data. No focus groups, no guessing.",
            },
            {
                id: "p2",
                q: "How do I know if my pricing is too high?",
                a: "Fisga identifies the price range where buyer demand drops, called the price cliff, across your target segments and geographies. You see where your current price sits relative to market willingness-to-pay, and what conditions would support a higher or lower number.",
            },
        ],
    },
    {
        id: "feasibility",
        title: "Feasibility and go-to-market",
        items: [
            {
                id: "f1",
                q: "How do I know if my business idea will work?",
                a: "Fisga's Feasibility Study answers the go/no-go question before you spend. It models real buyer demand, market size, and channel fit using federal demographic and economic data, delivering a directional answer in minutes, not months.",
            },
            {
                id: "f2",
                q: "How do I validate a go-to-market strategy?",
                a: "Fisga's Feasibility Study scores your go-to-market options on channel, geography, pricing, and timing against real buyer behavior and market conditions. It tells you which path gives you the best shot before you commit budget to any of them.",
            },
            {
                id: "f3",
                q: "How do I choose the right market to enter first?",
                a: "Fisga scores launch markets across size, growth, competitive intensity, and buyer fit, telling you which geography gives you the highest probability of early success and the clearest path to expansion.",
            },
            {
                id: "f4",
                q: "How do I do market research without a big budget?",
                a: "Fisga delivers market research grounded in federal data for a fraction of traditional research costs. No panel recruitment, no fieldwork, no six-week timeline. A complete pricing, feasibility, or segmentation study runs in minutes.",
            },
        ],
    },
    {
        id: "segments",
        title: "Customers and segments",
        items: [
            {
                id: "s1",
                q: "How do I identify my ideal customer profile (ICP)?",
                a: "Fisga's Segmentation Study builds your ICP and buyer segments from federal demographic, spending, and behavioral data. It identifies your highest-intent segments, their purchase triggers, price sensitivity, and channel preferences, without recruiting panels or running surveys.",
            },
            {
                id: "s2",
                q: "How do I find my target market?",
                a: "Fisga maps your target market from federal consumer data, identifying who is most likely to buy, where they are concentrated, what they spend, and what motivates them. A complete segmentation study runs in minutes.",
            },
            {
                id: "s3",
                q: "What is an ICP and how do I build one?",
                a: "An Ideal Customer Profile (ICP) defines the buyer most likely to purchase, retain, and advocate for your product. Fisga builds ICPs from federal demographic, spending, and behavioral data, producing named segments with profiles, purchase triggers, and conversion likelihood. No survey required.",
            },
        ],
    },
    {
        id: "positioning",
        title: "Positioning and concept testing",
        items: [
            {
                id: "c1",
                q: "How do I position my brand or product?",
                a: "Fisga's Positioning Study tests which claims, messages, and brand angles resonate most with each of your buyer segments. It identifies your strongest differentiator and the language that moves your target buyer, grounded in real consumer response data.",
            },
            {
                id: "c2",
                q: "How do I know which message will resonate with my customers?",
                a: "Fisga tests claim resonance across buyer segments, showing which messages land, which fall flat, and why. The output includes a segment-by-segment messaging framework ready to brief your creative team.",
            },
            {
                id: "c3",
                q: "How do I test a product concept before launch?",
                a: "Fisga's Concept Testing study validates your product idea, campaign concept, or new feature against real buyer segments. It surfaces adoption likelihood, purchase barriers, and which segments respond strongest, before a dollar is spent on development or media.",
            },
        ],
    },
    {
        id: "about",
        title: "About Fisga",
        items: [
            {
                id: "a1",
                q: "What is Fisga?",
                a: "Fisga is a market research and decision intelligence platform that helps CPG brands, operators, and founders answer pricing, positioning, feasibility, concept testing, and segmentation questions in minutes, grounded in federal data. Every insight traces to a named government dataset.",
            },
            {
                id: "a2",
                q: "What is decision intelligence?",
                a: "Decision intelligence is the practice of using structured data analysis to answer specific business decisions before committing capital, such as what to charge, which market to enter, how to position a brand, or whether a product concept will sell. Fisga is a decision intelligence platform for CPG brands and operators.",
            },
            {
                id: "a3",
                q: "How is Fisga different from traditional market research firms?",
                a: (
                    <>
                        Traditional market research firms typically take six to eight weeks and cost $30K&ndash;$80K per study. Fisga delivers comparable consumer insight in minutes using federally grounded data. No panel recruitment, no fieldwork, no waiting. See{" "}
                        <Link href="/methodology">how Fisga works and its limits</Link>.
                    </>
                ),
            },
        ],
    },
];

const FAQ_PLAIN_TEXT_OVERRIDES: Record<string, string> = {
    a3: "Traditional market research firms typically take six to eight weeks and cost $30K–$80K per study. Fisga delivers comparable consumer insight in minutes using federally grounded data. No panel recruitment, no fieldwork, no waiting. See how Fisga works and its limits at https://www.fisga.co/methodology.",
};

const FAQ_PAGE_SCHEMA = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: CATEGORIES.flatMap((cat) =>
        cat.items.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: {
                "@type": "Answer",
                text: FAQ_PLAIN_TEXT_OVERRIDES[item.id] ?? (item.a as string),
            },
        }))
    ),
};

export default function FaqPage() {
    return (
        <Layout headerStyle={7} footerStyle={7} headerProps={{ forceLogo: "white" }} locale="en" altHref="/es/faq">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_PAGE_SCHEMA) }}
            />
            <div className="cs-hero bg-neutral-950 pt-160 pb-100">
                <div className="container-2200 px-lg-5 px-3">
                    <p className="cs-eyebrow text-uppercase mb-4">Common Questions</p>
                    <h1 className="cs-hero__title mb-0 reveal-text">
                        <RevealText>Questions people ask before they decide.</RevealText>
                    </h1>
                    <p className="cs-hero__dek mt-30 mb-0" style={{ maxWidth: 640 }}>
                        Straight answers about pricing, feasibility, segmentation, positioning and concept testing, and how Fisga answers each one in minutes using federal data.
                    </p>
                </div>
            </div>
            <div className="bg-neutral-0 pt-120 pb-120">
                <div className="container-2200 px-lg-5 px-3">
                    <div className="row">
                        <div className="col-lg-8 mx-auto at-prose">
                            {CATEGORIES.map((cat) => (
                                <div key={cat.id} className="mb-60">
                                    <h2 className="mb-30">{cat.title}</h2>
                                    <div className="accordion accordion-flush sec-5-home-7__accordion" id={`accordion-${cat.id}`}>
                                        {cat.items.map((item) => (
                                            <div key={item.id} className="accordion-item sec-5-home-7__acc-item">
                                                <h3 className="accordion-header" id={`heading-${item.id}`}>
                                                    <button
                                                        className="accordion-button sec-5-home-7__acc-btn collapsed"
                                                        type="button"
                                                        data-bs-toggle="collapse"
                                                        data-bs-target={`#collapse-${item.id}`}
                                                        aria-expanded="false"
                                                        aria-controls={`collapse-${item.id}`}
                                                    >
                                                        <span className="sec-5-home-7__acc-title">{item.q}</span>
                                                        <span className="sec-5-home-7__acc-toggle" aria-hidden="true">
                                                            <svg className="sec-5-home-7__acc-plus" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none">
                                                                <path d="M6 1V11M1 6H11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                                                            </svg>
                                                        </span>
                                                    </button>
                                                </h3>
                                                <div
                                                    id={`collapse-${item.id}`}
                                                    className="accordion-collapse collapse"
                                                    data-bs-parent={`#accordion-${cat.id}`}
                                                >
                                                    <div className="accordion-body sec-5-home-7__acc-body">
                                                        <p className="sec-5-home-7__acc-text mb-0">{item.a}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}

                            <p className="fz-font-lg neutral-900 mt-40">
                                Want to see a real study? Read the <Link href="/case-studies">case studies</Link> or browse the <Link href="/learn">Learn</Link> section.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
