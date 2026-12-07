import RevealText from "@/components/effects/RevealText";

{/* Home 7 Section 4 — Knowledge Base — Spanish */}

const EYEBROW_ARROW_SVG = (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="13" viewBox="0 0 14 13" fill="none" aria-hidden="true">
        <path d="M11.0037 3.41421L2.39712 12.0208L0.98291 10.6066L9.5895 2H2.00373V0H13.0037V11H11.0037V3.41421Z" fill="currentColor" />
    </svg>
);

const KB_CARDS = [
    { tag: "Transversal", title: "Inteligencia entre contextos", sub: "Consulta todos los clientes y proyectos a la vez" },
    { tag: "Se Acumula", title: "Una base de conocimiento que se acumula", sub: "Cada estudio suma contexto para la siguiente pregunta" },
    { tag: "Tu Contexto", title: "Basado en tus documentos", sub: "Sube tus archivos hoy, integraciones en vivo próximamente" },
    { tag: "De Punta a Punta", title: "Socio, de principio a fin", sub: "Desde la primera pregunta hasta la decisión final" },
];

export default function Section4() {
    return (
        <div className="sec-4-home-7 bg-neutral-50 pt-120 pb-80">
            <div className="container-2200 px-lg-5 px-3">
                <div className="row g-4 g-xl-5 align-items-start">
                    <div className="col-xl-3 col-lg-4 col-12">
                        <div className="sec-4-home-7__eyebrow d-inline-flex align-items-center gap-2 mb-4 text-uppercase">
                            <span className="text-scramble" data-scramble-text="La Base de Conocimiento">La Base de Conocimiento</span>
                            {EYEBROW_ARROW_SVG}
                        </div>
                    </div>
                    <div className="col-xl-9 col-lg-8 col-12">
                        <h2 className="sec-4-home-7__title mb-4 mb-lg-4">
                            <span className="reveal-text sec-4-home-7__title-part sec-4-home-7__title-part--950"><RevealText>Una organizaci&oacute;n. Contexto infinito.</RevealText></span>
                        </h2>
                        <p className="sec-4-home-7__loc-body mb-4 mb-lg-5 at_fade_anim">Crea tu organizaci&oacute;n, agrega cada cliente, y abre un proyecto para cada decisi&oacute;n. Consulta los hallazgos de todos a la vez. Fisga es tu socio de inteligencia de decisi&oacute;n, de principio a fin.</p>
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
