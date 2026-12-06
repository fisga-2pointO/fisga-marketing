import Image from "next/image";
import RevealText from "@/components/effects/RevealText";

{/* Home 7 Section 6 (The Process — Growth Engine) */}

const EYEBROW_ARROW_SVG = (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="13" viewBox="0 0 14 13" fill="none">
        <path d="M11.0037 3.41421L2.39712 12.0208L0.98291 10.6066L9.5895 2H2.00373V0H13.0037V11H11.0037V3.41421Z" fill="currentColor" />
    </svg>
);

const CHIPS = [
    { text: "Population Data", className: "sec-6-home-7__chip--1", delay: "0.1" },
    { text: "Client Proprietary", className: "sec-6-home-7__chip--2", delay: "0.2" },
    { text: "One Knowledge Graph", className: "sec-6-home-7__chip--3", delay: "0.3" },
    { text: "Board-Ready Output", className: "sec-6-home-7__chip--4", delay: "0.4" },
];

const CARDS = [
    {
        num: "[01]",
        title: "Population Data",
        desc: "Demographics, consumer spend, economic data, health signals and search intent, grounded in federal data.",
        img: "/assets/imgs/pages/home-7/step-1.webp",
        alt: "Population Data",
        delay: "0.1",
    },
    {
        num: "[02]",
        title: "Client Proprietary",
        desc: "CRM and sales data, brand documents, product catalog and past research, layered on top of the population data.",
        img: "/assets/imgs/pages/home-7/step-2.webp",
        alt: "Client Proprietary",
        delay: "0.3",
    },
    {
        num: "[03]",
        title: "One Knowledge Graph",
        desc: "The two data worlds fuse into a single graph you can interrogate in real time: ask about any segment, project or persona.",
        img: "/assets/imgs/pages/home-7/step-3.webp",
        alt: "One Knowledge Graph",
        delay: "0.5",
    },
    {
        num: "[04]",
        title: "Board-Ready Output",
        desc: "Delivered as a board-ready memo and deck, with segments, a go-to-market plan and a positioning brief alongside.",
        img: "/assets/imgs/pages/home-7/step-4.webp",
        alt: "Board-Ready Output",
        delay: "0.7",
    },
];

export default function Section6() {
    return (
        <div id="what" className="sec-6-home-7 p-relative bg-neutral-0">
            <div className="container-2200 px-lg-5 px-3">
                {/* Header row: eyebrow + big title + description */}
                <div className="sec-6-home-7__header row g-0 pt-100 pb-50">
                    <div className="col-lg-7 col-12">
                        <div className="sec-6-home-7__eyebrow d-inline-flex align-items-center gap-2 mb-3 text-uppercase">
                            <span className="text-scramble" data-scramble-text="How It Works">How It Works</span>
                            {EYEBROW_ARROW_SVG}
                        </div>
                        <h2 className="sec-6-home-7__title mb-0 reveal-text"><RevealText>Two data worlds. One knowledge graph.</RevealText></h2>
                    </div>
                    <div className="col-lg-5 col-12 mt-4 mt-lg-0 d-flex align-items-end justify-content-lg-end">
                        <p className="sec-6-home-7__desc text-lg-end mb-0 at_fade_anim">
                            Fisga fuses population-grounded public data with your proprietary context, then lets you interrogate every output in real time.
                        </p>
                    </div>
                </div>

                {/* Waterfall chip labels (staircase pattern) */}
                <div className="sec-6-home-7__chips d-none d-lg-flex flex-column mb-80">
                    {CHIPS.map((chip, i) => (
                        <span
                            key={i}
                            className={`sec-6-home-7__chip ${chip.className} at_fade_anim`}
                            data-fade-offset="100"
                            data-delay={chip.delay}
                        >
                            <span className="sec-6-home-7__chip-text">{chip.text}</span>
                        </span>
                    ))}
                </div>

                {/* 4 process cards */}
                <div className="sec-6-home-7__cards pb-120">
                    {CARDS.map((card, i) => (
                        <div key={i} className="sec-6-home-7__card-wrap at_fade_anim" data-delay={card.delay}>
                            <div className="sec-6-home-7__card">
                                <div className="sec-6-home-7__card-body">
                                    <p className="sec-6-home-7__card-num mb-0">{card.num}</p>
                                    <h3 className="sec-6-home-7__card-title mb-0">{card.title}</h3>
                                    <p className="sec-6-home-7__card-desc mb-0">{card.desc}</p>
                                </div>
                                <div className="sec-6-home-7__card-media">
                                    <Image src={card.img} alt={card.alt} width={400} height={280} />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
