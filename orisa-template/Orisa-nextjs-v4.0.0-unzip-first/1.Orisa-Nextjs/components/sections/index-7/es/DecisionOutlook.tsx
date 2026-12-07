import RevealText from "@/components/effects/RevealText";

{/* Home 7 — Decision Outlook (the four-call output format, follows Section6) — Spanish */}

const EYEBROW_ARROW_SVG = (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="13" viewBox="0 0 14 13" fill="none" aria-hidden="true">
        <path d="M11.0037 3.41421L2.39712 12.0208L0.98291 10.6066L9.5895 2H2.00373V0H13.0037V11H11.0037V3.41421Z" fill="currentColor" />
    </svg>
);

/** Merged circles + base read as one solid cloud silhouette (no stroke seams). */
const CLOUD_SHAPE = (
    <>
        <rect x="5" y="13" width="14" height="5" rx="2.5" fill="currentColor" />
        <circle cx="9" cy="12" r="3.3" fill="currentColor" />
        <circle cx="13.5" cy="10.3" r="4.2" fill="currentColor" />
        <circle cx="18" cy="12.5" r="2.8" fill="currentColor" />
    </>
);

function ClearSkiesIcon() {
    return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="12" cy="12" r="5" fill="currentColor" />
            <g stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <line x1="18.5" y1="12" x2="21.5" y2="12" />
                <line x1="16.6" y1="16.6" x2="18.72" y2="18.72" />
                <line x1="12" y1="18.5" x2="12" y2="21.5" />
                <line x1="7.4" y1="16.6" x2="5.28" y2="18.72" />
                <line x1="5.5" y1="12" x2="2.5" y2="12" />
                <line x1="7.4" y1="7.4" x2="5.28" y2="5.28" />
                <line x1="12" y1="5.5" x2="12" y2="2.5" />
                <line x1="16.6" y1="7.4" x2="18.72" y2="5.28" />
            </g>
        </svg>
    );
}

function MostlyClearIcon() {
    return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="8" cy="8" r="3.5" fill="currentColor" />
            <g stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
                <line x1="8" y1="3" x2="8" y2="1" />
                <line x1="3" y1="8" x2="1" y2="8" />
                <line x1="4.46" y1="4.46" x2="3.05" y2="3.05" />
                <line x1="4.46" y1="11.54" x2="3.05" y2="12.95" />
            </g>
            {CLOUD_SHAPE}
        </svg>
    );
}

function StormIcon() {
    return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <g transform="translate(0, -2)">{CLOUD_SHAPE}</g>
            <path d="M13.5 16 9.5 21.2 11.8 21.2 10.2 24 15 18.3 12.5 18.3Z" fill="currentColor" />
        </svg>
    );
}

function FogIcon() {
    return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <g opacity="0.55">{CLOUD_SHAPE}</g>
            <g stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <line x1="9" y1="18.5" x2="19" y2="18.5" />
                <line x1="7" y1="21" x2="17" y2="21" opacity="0.75" />
                <line x1="9" y1="23.5" x2="19" y2="23.5" opacity="0.5" />
            </g>
        </svg>
    );
}

const OUTLOOK_ITEMS = [
    {
        id: "clear",
        label: "Cielo Despejado",
        outcome: "Avanza con confianza.",
        Icon: ClearSkiesIcon,
        accent: true,
    },
    {
        id: "mostly-clear",
        label: "Mayormente Despejado",
        outcome: "Avanza con ajustes.",
        Icon: MostlyClearIcon,
        accent: false,
    },
    {
        id: "storm",
        label: "Tormenta",
        outcome: "Riesgos significativos identificados.",
        Icon: StormIcon,
        accent: false,
    },
    {
        id: "fog",
        label: "Niebla",
        outcome: "Se necesita más evidencia.",
        Icon: FogIcon,
        accent: false,
    },
];

export default function DecisionOutlook() {
    return (
        <div className="sec-do-home-7 p-relative bg-neutral-950 overflow-hidden">
            <div className="sec-do-home-7__dots" aria-hidden="true" />
            <div className="container-2200 px-lg-5 px-3">
                <div className="sec-do-home-7__header row g-0 pt-100 pb-50">
                    <div className="col-lg-7 col-12">
                        <div className="sec-do-home-7__eyebrow d-inline-flex align-items-center gap-2 mb-3 text-uppercase">
                            <span className="text-scramble" data-scramble-text="El Resultado">El Resultado</span>
                            {EYEBROW_ARROW_SVG}
                        </div>
                        <h2 className="sec-do-home-7__title mb-0 reveal-text"><RevealText>Tu Pron&oacute;stico de Decisi&oacute;n.</RevealText></h2>
                    </div>
                    <div className="col-lg-5 col-12 mt-4 mt-lg-0 d-flex align-items-end justify-content-lg-end">
                        <p className="sec-do-home-7__desc text-lg-end mb-0 at_fade_anim">
                            Cada estudio termina en una llamada clara, no en una presentaci&oacute;n que tengas que interpretar t&uacute; mismo.
                        </p>
                    </div>
                </div>

                <div className="row g-4 g-xl-5 pb-100">
                    <div className="col-lg-7 col-12">
                        <ul className="sec-do-home-7__list list-unstyled mb-0">
                            {OUTLOOK_ITEMS.map((item) => (
                                <li
                                    key={item.id}
                                    className={`sec-do-home-7__item${item.accent ? " sec-do-home-7__item--accent" : ""} at_fade_anim`}
                                >
                                    <span className="sec-do-home-7__badge" aria-hidden="true">
                                        <item.Icon />
                                    </span>
                                    <span className="sec-do-home-7__label">{item.label}</span>
                                    <span className="sec-do-home-7__outcome">{item.outcome}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="col-lg-5 col-12 d-flex align-items-end">
                        <p className="sec-do-home-7__tagline mb-0 at_fade_anim">
                            Menos adivinar. <br className="d-none d-md-inline" />Mejores decisiones.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
