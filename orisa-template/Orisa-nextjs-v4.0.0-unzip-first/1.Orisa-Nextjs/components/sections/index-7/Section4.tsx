import RevealText from "@/components/effects/RevealText";

{/* Home 7 Section 4 — Knowledge Base */}

const EYEBROW_ARROW_SVG = (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="13" viewBox="0 0 14 13" fill="none" aria-hidden="true">
        <path d="M11.0037 3.41421L2.39712 12.0208L0.98291 10.6066L9.5895 2H2.00373V0H13.0037V11H11.0037V3.41421Z" fill="currentColor" />
    </svg>
);

const KB_CARDS = [
    { tag: "Across", title: "Cross-context intelligence", sub: "Query every client and project at once" },
    { tag: "Compounds", title: "A knowledge base that compounds", sub: "Every study adds context for the next question" },
    { tag: "Your context", title: "Grounded in your documents", sub: "Upload your files today, live integrations soon" },
    { tag: "End-to-end", title: "Partner, start to finish", sub: "From first question to final decision" },
];

export default function Section4() {
    return (
        <div className="sec-4-home-7 bg-neutral-50 pt-120 pb-80">
            <div className="container-2200 px-lg-5 px-3">
                <div className="row g-4 g-xl-5 align-items-start">
                    <div className="col-xl-3 col-lg-4 col-12">
                        <div className="sec-4-home-7__eyebrow d-inline-flex align-items-center gap-2 mb-4 text-uppercase">
                            <span className="text-scramble" data-scramble-text="The Knowledge Base">The Knowledge Base</span>
                            {EYEBROW_ARROW_SVG}
                        </div>
                    </div>
                    <div className="col-xl-9 col-lg-8 col-12">
                        <h2 className="sec-4-home-7__title mb-4 mb-lg-4">
                            <span className="reveal-text sec-4-home-7__title-part sec-4-home-7__title-part--950"><RevealText>One organization. Infinite context.</RevealText></span>
                        </h2>
                        <p className="sec-4-home-7__loc-body mb-4 mb-lg-5 at_fade_anim">Stand up your organization, add every client, and run a project for each decision. Interrogate insight across all of them at once. Fisga is your decision intelligence partner, beginning to end.</p>
                        <div className="sec-4-home-7__locations row g-4 g-lg-5">
                            {KB_CARDS.map((card) => (
                                <div key={card.tag} className="col-lg-6 col-12">
                                    <div className="sec-4-home-7__loc-body at_fade_anim">
                                        <h3 className="sec-4-home-7__loc-title h6 mb-2 at-char-animation">{card.title}</h3>
                                        <p className="mb-0">{card.sub}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
