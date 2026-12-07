import Image from "next/image";
import Link from "next/link";
import RevealText from "@/components/effects/RevealText";

{/* Home 7 Section 5 — Specialized services + accordion + throwable logos */}

const EYEBROW_ARROW_SVG = (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="13" viewBox="0 0 14 13" fill="none" aria-hidden="true">
        <path d="M11.0037 3.41421L2.39712 12.0208L0.98291 10.6066L9.5895 2H2.00373V0H13.0037V11H11.0037V3.41421Z" fill="currentColor" />
    </svg>
);

const CTA_CIRCLE_SVG = (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M7 17L17 7M17 7H9M17 7V15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const ACCORDION_ITEMS = [
    {
        id: "Sec5H71",
        headingId: "headingSec5H71",
        num: "01",
        title: "Market Readiness",
        expanded: true,
        text: "Is this market ready for what you're building? Get a directional answer before the investment is made.",
        tags: ["Feasibility", "Launch Timing"],
    },
    {
        id: "Sec5H72",
        headingId: "headingSec5H72",
        num: "02",
        title: "Pricing Intelligence",
        expanded: false,
        text: "Where does willingness to pay live, and where does the cliff drop? Know before you price.",
        tags: ["Price Elasticity", "Willingness to Pay"],
    },
    {
        id: "Sec5H73",
        headingId: "headingSec5H73",
        num: "03",
        title: "Audience Map",
        expanded: false,
        text: "Who is actually buying this and why? See past assumptions to the demographic reality.",
        tags: ["Segmentation", "Demographics"],
    },
    {
        id: "Sec5H74",
        headingId: "headingSec5H74",
        num: "04",
        title: "Concept Clarity",
        expanded: false,
        text: "Will this land? Should you proceed, pivot, or kill this before the build cost compounds?",
        tags: ["Concept Testing", "Go/No-Go"],
    },
    {
        id: "Sec5H75",
        headingId: "headingSec5H75",
        num: "05",
        title: "Story Fit",
        expanded: false,
        text: "Which version of your message resonates with the right people in the right markets?",
        tags: ["Positioning", "Message Testing"],
    },
    {
        id: "Sec5H76",
        headingId: "headingSec5H76",
        num: "06",
        title: "Growth Map",
        expanded: false,
        text: "Which segment is most likely to move, and what triggers them? Prioritize before you spend.",
        tags: ["Growth Strategy", "Prioritization"],
    },
];

export default function Section5() {
    return (
        <div id="types" className="sec-5-home-7 bg-neutral-0 overflow-hidden">
            <div className="container-2200 px-lg-5 px-3 pt-120 pb-80">
                <div className="row g-4 g-xl-5 align-items-start">
                    <div className="col-xl-4 col-lg-5 col-12">
                        <div className="sec-5-home-7__eyebrow d-inline-flex align-items-center gap-2 mb-4 text-uppercase">
                            <span className="text-scramble" data-scramble-text="What Fisga Measures">What Fisga Measures</span>
                            {EYEBROW_ARROW_SVG}
                        </div>
                        <h2 className="sec-5-home-7__title mb-4 mb-xl-5 reveal-text"><RevealText>What kind of clarity do you need?</RevealText></h2>
                        <div className="sec-5-home-7__cta d-inline-flex align-items-stretch at_fade_anim">
                            <Link href="https://koalendar.com/e/meet-with-fisga" target="_blank" rel="noopener" className="at-btn sec-5-home-7__cta-btn text-capitalize">
                                <span>
                                    <span className="text-1">Book a demo</span>
                                    <span className="text-2">Book a demo</span>
                                </span>
                            </Link>
                            <Link href="https://koalendar.com/e/meet-with-fisga" target="_blank" rel="noopener" className="sec-5-home-7__cta-circle d-inline-flex align-items-center justify-content-center text-white" aria-label="Book a demo">
                                {CTA_CIRCLE_SVG}
                            </Link>
                        </div>
                    </div>
                    <div className="col-xl-3 col-lg-5 col-12 mx-lg-auto">
                        <div className="sec-5-home-7__photo scroll-move-up">
                            <div className="fix anim-zoomin">
                                <Image
                                    src="/assets/imgs/pages/home-7/sec-5-founder.webp"
                                    alt="Founder working at a desk"
                                    className="w-100 h-100 object-fit-cover"
                                    width={493}
                                    height={582}
                                    loading="lazy"
                                />
                            </div>
                        </div>
                    </div>
                    <div className="col-xl-4 col-lg-12 col-12">
                        <div className="accordion accordion-flush sec-5-home-7__accordion" id="accordionSec5Home7">
                            {ACCORDION_ITEMS.map((item) => (
                                <div key={item.id} className="accordion-item sec-5-home-7__acc-item scroll-move-up">
                                    <h3 className="accordion-header" id={item.headingId}>
                                        <button
                                            className={`accordion-button sec-5-home-7__acc-btn${item.expanded ? "" : " collapsed"}`}
                                            type="button"
                                            data-bs-toggle="collapse"
                                            data-bs-target={`#collapse${item.id}`}
                                            aria-expanded={item.expanded ? "true" : "false"}
                                            aria-controls={`collapse${item.id}`}
                                        >
                                            <span className="sec-5-home-7__acc-title">{item.num}. {item.title}</span>
                                            <span className="sec-5-home-7__acc-toggle" aria-hidden="true">
                                                <svg className="sec-5-home-7__acc-plus" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none">
                                                    <path d="M6 1V11M1 6H11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                                                </svg>
                                            </span>
                                        </button>
                                    </h3>
                                    <div
                                        id={`collapse${item.id}`}
                                        className={`accordion-collapse collapse${item.expanded ? " show" : ""}`}
                                        data-bs-parent="#accordionSec5Home7"
                                    >
                                        <div className="accordion-body sec-5-home-7__acc-body">
                                            <p className="sec-5-home-7__acc-text mb-0">{item.text}</p>
                                            <div className="sec-5-home-7__tags d-flex flex-wrap gap-2 pt-4">
                                                {item.tags.map((tag) => (
                                                    <span key={tag} className="sec-5-home-7__tag">{tag}</span>
                                                ))}
                                            </div>
                                        </div>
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
