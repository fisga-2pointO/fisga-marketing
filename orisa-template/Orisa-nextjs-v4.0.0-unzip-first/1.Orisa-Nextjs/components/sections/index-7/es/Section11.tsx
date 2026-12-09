import Link from "next/link";
import RevealText from "@/components/effects/RevealText";

{/* Home 7 Section 11 — FAQ accordion — Spanish */}

const EYEBROW_ARROW_SVG = (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="13" viewBox="0 0 14 13" fill="none" aria-hidden="true">
        <path d="M11.0037 3.41421L2.39712 12.0208L0.98291 10.6066L9.5895 2H2.00373V0H13.0037V11H11.0037V3.41421Z" fill="currentColor" />
    </svg>
);

const FAQ_ITEMS = [
    {
        id: "Sec11Q1",
        q: "¿Qué es Fisga?",
        a: "Fisga es una plataforma de inteligencia de decisión para marcas de consumo masivo. Dale una decisión, precio, posicionamiento o un lanzamiento, y modela a tus compradores frente a datos federales, combinados con tus propios datos de marca y ventas cuando los tengas, luego entrega una respuesta clara con la evidencia detrás, en minutos.",
        expanded: true,
    },
    {
        id: "Sec11Q2",
        q: "¿Qué tan rápido es un estudio?",
        a: "Entre 15 y 79 minutos, dependiendo del tipo de estudio y cuántos segmentos cubre. De cualquier forma, tienes una respuesta hoy, no en seis semanas.",
        expanded: false,
    },
    {
        id: "Sec11Q3",
        q: "¿En qué se diferencia esto de una encuesta o una firma de investigación?",
        a: "Una encuesta le pregunta a unos cientos de personas durante semanas. Fisga modela a los compradores de tu mercado y mide su respuesta en minutos, a una fracción del costo. Es orientativo, y está diseñado para decisiones que necesitas tomar esta semana.",
        expanded: false,
    },
    {
        id: "Sec11Q4",
        q: "¿Qué tan preciso es?",
        a: "Entre 70% y 80%, medido contra resultados conocidos. Fisga está diseñado para mostrar dirección y riesgo, no un único número exacto.",
        expanded: false,
    },
    {
        id: "Sec11Q5",
        q: "¿Para quién es?",
        a: "Marcas medianas de consumo masivo, las agencias que las representan, y marcas internacionales de consumo que ingresan al mercado estadounidense.",
        expanded: false,
    },
    {
        id: "Sec11Q6",
        q: "¿Necesito mis propios datos?",
        a: "No. Tus propios documentos afinan el resultado, pero puedes empezar solo con la decisión.",
        expanded: false,
    },
];

const FAQ_PLAIN_TEXT_OVERRIDES: Record<string, string> = {
    Sec11Q4: "Entre 70% y 80%, medido contra resultados conocidos. Fisga está diseñado para mostrar dirección y riesgo, no un único número exacto. Consulta cómo funciona Fisga y sus límites en https://www.fisga.co/es/methodology.",
};

const FAQ_PAGE_SCHEMA = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
            "@type": "Answer",
            text: FAQ_PLAIN_TEXT_OVERRIDES[item.id] ?? item.a,
        },
    })),
};

export default function Section11() {
    return (
        <div id="faq" className="sec-11-home-7 pt-120 pb-120">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_PAGE_SCHEMA) }}
            />
            <div className="container-2200 px-lg-5 px-3">
                <div className="row align-items-start g-4 g-xl-5">
                    <div className="col-xl-5 col-lg-6 col-12">
                        <div className="sec-11-home-7__eyebrow d-inline-flex align-items-center gap-2 mb-4 text-uppercase">
                            <span className="text-scramble" data-scramble-text="Preguntas Comunes">Preguntas Comunes</span>
                            {EYEBROW_ARROW_SVG}
                        </div>
                        <h2 className="sec-11-home-7__title mb-0 reveal-text"><RevealText>Preguntas que la gente hace antes de decidir.</RevealText></h2>
                        <Link href="/es/faq" className="sec-10-home-7__btn-all d-inline-flex align-items-center gap-2 at_fade_anim mt-4">
                            <span>Ver las 15 preguntas &rarr;</span>
                        </Link>
                    </div>
                    <div className="col-xl-6 col-lg-6 ms-lg-auto">
                        <div className="accordion accordion-flush sec-5-home-7__accordion" id="accordionSec11Home7">
                            {FAQ_ITEMS.map((item) => (
                                <div key={item.id} className="accordion-item sec-5-home-7__acc-item">
                                    <h3 className="accordion-header" id={`heading${item.id}`}>
                                        <button
                                            className={`accordion-button sec-5-home-7__acc-btn${item.expanded ? "" : " collapsed"}`}
                                            type="button"
                                            data-bs-toggle="collapse"
                                            data-bs-target={`#collapse${item.id}`}
                                            aria-expanded={item.expanded ? "true" : "false"}
                                            aria-controls={`collapse${item.id}`}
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
                                        id={`collapse${item.id}`}
                                        className={`accordion-collapse collapse${item.expanded ? " show" : ""}`}
                                        data-bs-parent="#accordionSec11Home7"
                                    >
                                        <div className="accordion-body sec-5-home-7__acc-body">
                                            <p className="sec-5-home-7__acc-text mb-0">
                                                {item.q === "¿Qué tan preciso es?" ? (
                                                    <>Entre 70% y 80%, medido contra resultados conocidos. Fisga est&aacute; dise&ntilde;ado para mostrar direcci&oacute;n y riesgo, no un &uacute;nico n&uacute;mero exacto. Consulta <Link href="/es/methodology">c&oacute;mo funciona Fisga y sus l&iacute;mites</Link>.</>
                                                ) : item.a}
                                            </p>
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
