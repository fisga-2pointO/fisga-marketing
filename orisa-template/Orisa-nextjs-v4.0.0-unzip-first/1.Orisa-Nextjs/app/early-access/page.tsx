import Layout from "@/components/layout/Layout";
import RevealText from "@/components/effects/RevealText";
import Section6 from "@/components/sections/index-7/Section6";
import Section4 from "@/components/sections/index-7/Section4";
import EarlyAccessForm from "@/components/sections/early-access/EarlyAccessForm";

export const metadata = {
    title: "Fisga: Request Early Access",
    description: "Request early access to Fisga: decision intelligence for independent consultants and advisors, grounded in federal data.",
};

const MOMENT_CARDS = [
    {
        title: "Before the pitch",
        desc: "Know the market, the segments, the buyer. Walk in with a point of view nobody else has.",
    },
    {
        title: "Inside the meeting",
        desc: "When they ask something unexpected, you already have the answer behind the answer.",
    },
    {
        title: "After the engagement",
        desc: "Deliver something that outlasts the conversation. A brief they keep referring back to.",
    },
];

const PROOF_LINES = [
    { name: "Meridian Science Center", work: "Concept Testing" },
    { name: "ElectroDog®", work: "Consumer Segmentation & Pricing" },
    { name: "Einstieg", work: "Positioning & Pricing" },
    { name: "Card Dial", work: "Concept Testing" },
];

export default function EarlyAccessPage() {
    return (
        <Layout headerStyle={7} footerStyle={7} headerProps={{ forceLogo: "white" }}>
            {/* SECTION 1 — Hero with lead-capture form */}
            <div className="cs-hero bg-neutral-950 pt-160 pb-100">
                <div className="container-2200 px-lg-5 px-3">
                    <div className="row g-5 align-items-start">
                        <div className="col-lg-7">
                            <p className="cs-eyebrow text-uppercase mb-4">For independent consultants and advisors</p>
                            <p className="fz-font-lg neutral-100 mb-4">
                                The question you didn&apos;t prepare for is the one they remember.
                            </p>
                            <h1 className="cs-hero__title mb-0 reveal-text">
                                <RevealText>Be the most informed person in the room.</RevealText>
                            </h1>
                            <p className="cs-hero__dek mt-30 mb-30">
                                Fisga builds insights around your client&apos;s specific market before you walk in. What
                                you bring into that room is yours, shaped by their geography, their buyer, their
                                decision. No one else has it.
                            </p>
                            <p className="fz-font-md neutral-500 mb-0">
                                Grounded in the same federal data economists and national brands rely on.
                            </p>
                        </div>
                        <div className="col-lg-5">
                            <EarlyAccessForm idPrefix="ea-hero" />
                        </div>
                    </div>
                </div>
            </div>

            {/* SECTION 2 — How It Works (reused from the homepage) */}
            <Section6 />

            {/* SECTION 3 — Knowledge Base (reused from the homepage) */}
            <Section4 />

            {/* SECTION 4 — The moments it solves */}
            <div className="bg-neutral-50 pt-120 pb-120">
                <div className="container-2200 px-lg-5 px-3">
                    <p className="cs-eyebrow text-uppercase mb-5">Built for the moments that matter</p>
                    <div className="row g-4">
                        {MOMENT_CARDS.map((card) => (
                            <div key={card.title} className="col-lg-4 col-12">
                                <div className="p-30 h-100" style={{ background: "var(--at-neutral-0)", borderRadius: 12 }}>
                                    <h3 className="h5 mb-3">{card.title}</h3>
                                    <p className="fz-font-md neutral-900 mb-0">{card.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* SECTION 5 — The data behind it */}
            <div className="cs-section--dark bg-neutral-950 pt-120 pb-120">
                <div className="container-2200 px-lg-5 px-3">
                    <div className="row">
                        <div className="col-lg-8 mx-auto text-center">
                            <p className="cs-eyebrow text-uppercase mb-30 justify-content-center">
                                Not guesswork. Not the public web.
                            </p>
                            <p className="cs-body-text mb-50" style={{ fontSize: 19, margin: "0 auto 50px" }}>
                                Most AI pulls from the public web, which means it pulls from the same place everyone
                                else does. Fisga is grounded in <strong>federal data</strong>: the kind that powers
                                national policy and billion-dollar brand decisions. When you cite a number in your
                                deck, it has a source behind it.
                            </p>
                            <div className="p-40" style={{ background: "var(--at-neutral-900)", borderRadius: 12 }}>
                                <svg viewBox="0 0 760 220" width="100%" role="img" aria-label="Federal data sources flowing into a single Fisga insight" style={{ display: "block", margin: "0 auto", maxWidth: 640, height: "auto" }}>
                                    {[
                                        { y: 30, label: "Economic indicators" },
                                        { y: 95, label: "Demographic data" },
                                        { y: 160, label: "Industry & trade data" },
                                    ].map((src) => (
                                        <g key={src.label}>
                                            <rect x="0" y={src.y} width="190" height="40" rx="8" fill="var(--at-neutral-800)" stroke="var(--at-neutral-500)" strokeWidth="1" />
                                            <text x="95" y={src.y + 25} textAnchor="middle" fontSize="13" fill="var(--at-neutral-100)">
                                                {src.label}
                                            </text>
                                            <path d={`M190 ${src.y + 20} C 260 ${src.y + 20}, 260 110, 330 110`} fill="none" stroke="var(--at-neutral-500)" strokeWidth="1.5" />
                                        </g>
                                    ))}
                                    <rect x="330" y="80" width="140" height="60" rx="10" fill="var(--at-theme-primary)" />
                                    <text x="400" y="116" textAnchor="middle" fontSize="15" fontWeight="600" fill="#0a0a0a">
                                        Fisga
                                    </text>
                                    <path d="M470 110 L 560 110" fill="none" stroke="var(--at-neutral-500)" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
                                    <rect x="560" y="80" width="190" height="60" rx="10" fill="var(--at-neutral-800)" stroke="var(--at-theme-primary)" strokeWidth="1.5" />
                                    <text x="655" y="105" textAnchor="middle" fontSize="12" fill="var(--at-neutral-100)">
                                        Sourced insight
                                    </text>
                                    <text x="655" y="123" textAnchor="middle" fontSize="12" fill="var(--at-neutral-500)">
                                        ready for the deck
                                    </text>
                                    <defs>
                                        <marker id="arrowhead" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                                            <path d="M0 0 L8 4 L0 8 Z" fill="var(--at-neutral-500)" />
                                        </marker>
                                    </defs>
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* SECTION 6 — Trusted by */}
            <div className="bg-neutral-0 pt-120 pb-120">
                <div className="container-2200 px-lg-5 px-3">
                    <div className="row">
                        <div className="col-lg-8 mx-auto text-center">
                            <p className="cs-eyebrow text-uppercase mb-40 justify-content-center">Trusted by</p>
                            <div className="d-flex flex-column gap-3">
                                {PROOF_LINES.map((line) => (
                                    <p key={line.name} className="fz-font-lg neutral-900 mb-0">
                                        <strong className="neutral-900">{line.name}</strong>: {line.work}
                                    </p>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* SECTION 7 — Closing CTA with a second lead-capture form */}
            <div className="bg-neutral-950 pt-120 pb-120">
                <div className="container-2200 px-lg-5 px-3">
                    <div className="row g-5 align-items-start">
                        <div className="col-lg-7">
                            <h2 className="cs-hero__title mb-0 reveal-text">
                                <RevealText>The next question you don&apos;t see coming, prepare for it.</RevealText>
                            </h2>
                        </div>
                        <div className="col-lg-5">
                            <EarlyAccessForm idPrefix="ea-closing" />
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
