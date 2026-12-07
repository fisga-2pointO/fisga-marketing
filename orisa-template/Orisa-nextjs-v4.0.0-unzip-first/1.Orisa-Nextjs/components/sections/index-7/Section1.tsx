import Link from "next/link";
import HeroImageRotator from "./HeroImageRotator";

{/* Home 7 Section 1 (Hero - Advancing Startup Innovation) */}

const BRACKET_ITEMS = [
    { text: "[ PRICE ]", delay: "0.1" },
    { text: "[ CONCEPT ]", delay: "0.2" },
    { text: "[ CITY ]", delay: "0.3" },
    { text: "[ AUDIENCE ]", delay: "0.4" },
];

const HEADLINE_ARROW_SVG = (
    <svg xmlns="http://www.w3.org/2000/svg" width="70" height="53" viewBox="0 0 69 53" fill="none">
        <path d="M40.2 0L67.72 25.4267L69 26.7141L67.72 27.6797L40.2 53.1064L38.6 51.4971L64.2 27.6797H-59V25.4267H64.2L38.6 1.60928L40.2 0Z" fill="currentColor" />
    </svg>
);

const CTA_ARROW_SVG = (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 11 11" fill="none">
        <path d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z" fill="currentColor" />
    </svg>
);

export default function Section1() {
    return (
        <div className="sec-1-home-7 p-relative z-index-1 overflow-hidden">
            {/* Split background: vermilion (left) + maroon (right) */}
            <div className="sec-1-home-7__bg d-flex">
                <div className="sec-1-home-7__bg-left"></div>
                <div className="sec-1-home-7__bg-right"></div>
            </div>

            {/* On desktop the image is absolutely positioned over the left
                column regardless of source order; below the stacking
                breakpoint it becomes an in-flow block, so it's placed after
                the copy here so visitors read the pitch before the bare
                product photo. */}
            <div className="container-fluid p-relative">
                <div className="row g-0 align-items-stretch">
                    {/* LEFT: Hero image, kept clean */}
                    <div className="col-lg-6 p-relative sec-1-home-7__left"></div>

                    {/* RIGHT: Copy + CTA */}
                    <div className="col-lg-6 sec-1-home-7__right">
                        <div className="sec-1-home-7__content">
                            {/* [BUILD] [GROW] [SCALE] [BOOST] */}
                            <ul className="sec-1-home-7__brackets list-unstyled d-flex flex-wrap gap-4 mb-30">
                                {BRACKET_ITEMS.map((item, i) => (
                                    <li
                                        key={i}
                                        className="at_fade_anim"
                                        data-start="100%"
                                        data-delay={item.delay}
                                    >
                                        {item.text}
                                    </li>
                                ))}
                            </ul>

                            {/* Headline with diagonal arrow */}
                            <div className="sec-1-home-7__headline-wrap p-relative">
                                <h1 className="sec-1-home-7__headline text-white text-uppercase fw-700 mb-30 at_fade_anim" data-start="100%" data-delay="0.3">
                                    Stop guessing your:
                                    <span className="sec-1-home-7__headline-list">
                                        <span className="sec-1-home-7__headline-item">Price</span>
                                        <span className="sec-1-home-7__headline-item">Concept</span>
                                        <span className="sec-1-home-7__headline-item">Customer</span>
                                        <span className="sec-1-home-7__headline-item">Market</span>
                                    </span>
                                </h1>
                                <span className="sec-1-home-7__headline-arrow-cover d-none d-md-inline-block">
                                    <span className="sec-1-home-7__headline-arrow at_fade_anim" data-start="100%" data-delay="0.6">
                                        {HEADLINE_ARROW_SVG}
                                    </span>
                                </span>
                            </div>

                            {/* Description */}
                            <p className="sec-1-home-7__desc text-white mb-40 at_fade_anim" data-start="100%" data-delay="0.5">
                                Fisga models your buyers from federal data and tests how they react to your price, product and launch plan.
                                <span className="sec-1-home-7__desc-strong d-block fw-700">
                                    A defensible answer in minutes. Not a $30K study in six weeks.
                                </span>
                            </p>

                            {/* Primary CTA + icon bubble */}
                            <div className="sec-1-home-7__cta d-flex align-items-center flex-wrap gap-2 mb-60">
                                <Link href="https://koalendar.com/e/meet-with-fisga" target="_blank" rel="noopener" className="sec-1-home-7__cta-btn at_fade_anim" data-start="100%" data-delay="0.3">
                                    <span>Book a demo</span>
                                </Link>
                                <Link href="https://koalendar.com/e/meet-with-fisga" target="_blank" rel="noopener" className="sec-1-home-7__cta-arrow" aria-label="Book a demo">
                                    {CTA_ARROW_SVG}
                                </Link>
                            </div>

                            {/* Who it's for */}
                            <div className="sec-1-home-7__proof d-flex align-items-center flex-wrap gap-3">
                                <p className="sec-1-home-7__proof-text text-white fw-700 mb-0 at_fade_anim" data-start="100%" data-delay="0.6">
                                    Built for mid-market CPG brands, the agencies that serve them, <br className="d-none d-xl-inline" />and international brands entering the US.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="sec-1-home-7__img-wrap">
                <div className="anim-zoomin">
                    <HeroImageRotator />
                </div>
            </div>
        </div>
    );
}
