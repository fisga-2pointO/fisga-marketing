import Link from "next/link";
import Layout from "@/components/layout/Layout";
import RevealText from "@/components/effects/RevealText";

export const metadata = {
    title: "Preguntas Frecuentes de Fisga: Precio, Posicionamiento e Investigación de Mercado, Respondidas",
    description: "Respuestas a 15 preguntas comunes sobre precio, viabilidad, segmentación, posicionamiento y prueba de concepto, y cómo Fisga las responde en minutos con datos federales.",
    alternates: {
        canonical: "https://www.fisga.co/es/faq",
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
        title: "Precio",
        items: [
            {
                id: "p1",
                q: "¿Cómo descubro el precio correcto para mi producto?",
                a: "El Estudio de Precio de Fisga identifica lo que tus compradores objetivo realmente pagarán, incluyendo la sensibilidad al precio por segmento, el punto donde la demanda cae (el punto de quiebre de precio) y el precio de lanzamiento óptimo. Se ejecuta en minutos usando datos federales de gasto del consumidor. Sin grupos de enfoque, sin adivinar.",
            },
            {
                id: "p2",
                q: "¿Cómo sé si mi precio es demasiado alto?",
                a: "Fisga identifica el rango de precio donde cae la demanda del comprador, llamado el punto de quiebre de precio, en tus segmentos y geografías objetivo. Ves dónde se ubica tu precio actual en relación con la disposición a pagar del mercado, y qué condiciones sostendrían un número más alto o más bajo.",
            },
        ],
    },
    {
        id: "feasibility",
        title: "Viabilidad y salida al mercado",
        items: [
            {
                id: "f1",
                q: "¿Cómo sé si mi idea de negocio va a funcionar?",
                a: "El Estudio de Viabilidad de Fisga responde la pregunta go/no-go antes de que gastes. Modela la demanda real del comprador, el tamaño de mercado y el ajuste de canal usando datos federales demográficos y económicos, entregando una respuesta direccional en minutos, no en meses.",
            },
            {
                id: "f2",
                q: "¿Cómo valido una estrategia de salida al mercado?",
                a: "El Estudio de Viabilidad de Fisga califica tus opciones de salida al mercado en canal, geografía, precio y momento frente al comportamiento real del comprador y las condiciones de mercado. Te dice qué camino te da la mejor oportunidad antes de comprometer presupuesto en cualquiera de ellos.",
            },
            {
                id: "f3",
                q: "¿Cómo elijo el mercado correcto para entrar primero?",
                a: "Fisga califica los mercados de lanzamiento por tamaño, crecimiento, intensidad competitiva y ajuste del comprador, diciéndote qué geografía te da la mayor probabilidad de éxito temprano y el camino más claro hacia la expansión.",
            },
            {
                id: "f4",
                q: "¿Cómo hago investigación de mercado sin un presupuesto grande?",
                a: "Fisga entrega investigación de mercado fundamentada en datos federales por una fracción del costo de la investigación tradicional. Sin reclutamiento de paneles, sin trabajo de campo, sin un cronograma de seis semanas. Un estudio completo de precio, viabilidad o segmentación se ejecuta en minutos.",
            },
        ],
    },
    {
        id: "segments",
        title: "Clientes y segmentos",
        items: [
            {
                id: "s1",
                q: "¿Cómo identifico mi perfil de cliente ideal (ICP)?",
                a: "El Estudio de Segmentación de Fisga construye tu ICP y tus segmentos de comprador a partir de datos federales demográficos, de gasto y de comportamiento. Identifica tus segmentos de mayor intención, sus disparadores de compra, su sensibilidad al precio y sus preferencias de canal, sin reclutar paneles ni hacer encuestas.",
            },
            {
                id: "s2",
                q: "¿Cómo encuentro mi mercado objetivo?",
                a: "Fisga mapea tu mercado objetivo a partir de datos federales del consumidor, identificando quién tiene más probabilidad de comprar, dónde se concentran, qué gastan y qué los motiva. Un estudio completo de segmentación se ejecuta en minutos.",
            },
            {
                id: "s3",
                q: "¿Qué es un ICP y cómo construyo uno?",
                a: "Un Perfil de Cliente Ideal (ICP) define al comprador con mayor probabilidad de comprar, retenerse y recomendar tu producto. Fisga construye ICPs a partir de datos federales demográficos, de gasto y de comportamiento, produciendo segmentos nombrados con perfiles, disparadores de compra y probabilidad de conversión. No se requiere encuesta.",
            },
        ],
    },
    {
        id: "positioning",
        title: "Posicionamiento y prueba de concepto",
        items: [
            {
                id: "c1",
                q: "¿Cómo posiciono mi marca o producto?",
                a: "El Estudio de Posicionamiento de Fisga prueba qué mensajes, afirmaciones y ángulos de marca resuenan más con cada uno de tus segmentos de comprador. Identifica tu diferenciador más fuerte y el lenguaje que mueve a tu comprador objetivo, fundamentado en datos reales de respuesta del consumidor.",
            },
            {
                id: "c2",
                q: "¿Cómo sé qué mensaje va a resonar con mis clientes?",
                a: "Fisga prueba la resonancia de los mensajes entre segmentos de comprador, mostrando cuáles funcionan, cuáles caen planos y por qué. El resultado incluye un marco de mensajes segmento por segmento listo para entregar a tu equipo creativo.",
            },
            {
                id: "c3",
                q: "¿Cómo pruebo un concepto de producto antes del lanzamiento?",
                a: "El estudio de Prueba de Concepto de Fisga valida tu idea de producto, concepto de campaña o nueva función frente a segmentos de comprador reales. Revela la probabilidad de adopción, las barreras de compra y qué segmentos responden con más fuerza, antes de gastar un dólar en desarrollo o medios.",
            },
        ],
    },
    {
        id: "about",
        title: "Sobre Fisga",
        items: [
            {
                id: "a1",
                q: "¿Qué es Fisga?",
                a: "Fisga es una plataforma de investigación de mercado e inteligencia de decisión que ayuda a marcas de consumo masivo, operadores y fundadores a responder preguntas de precio, posicionamiento, viabilidad, prueba de concepto y segmentación en minutos, fundamentadas en datos federales. Cada hallazgo se rastrea hasta un conjunto de datos del gobierno nombrado.",
            },
            {
                id: "a2",
                q: "¿Qué es la inteligencia de decisión?",
                a: "La inteligencia de decisión es la práctica de usar análisis de datos estructurado para responder decisiones de negocio específicas antes de comprometer capital, como cuánto cobrar, qué mercado entrar, cómo posicionar una marca, o si un concepto de producto se va a vender. Fisga es una plataforma de inteligencia de decisión para marcas de consumo masivo y operadores.",
            },
            {
                id: "a3",
                q: "¿En qué se diferencia Fisga de las firmas tradicionales de investigación de mercado?",
                a: (
                    <>
                        Las firmas tradicionales de investigaci&oacute;n de mercado t&iacute;picamente toman de seis a ocho semanas y cuestan entre $30,000 y $80,000 por estudio. Fisga entrega una visi&oacute;n del consumidor comparable en minutos usando datos fundamentados en fuentes federales. Sin reclutamiento de paneles, sin trabajo de campo, sin esperar. Mira{" "}
                        <Link href="/es/methodology">c&oacute;mo funciona Fisga y sus l&iacute;mites</Link>.
                    </>
                ),
            },
        ],
    },
];

const FAQ_PLAIN_TEXT_OVERRIDES: Record<string, string> = {
    a3: "Las firmas tradicionales de investigación de mercado típicamente toman de seis a ocho semanas y cuestan entre $30,000 y $80,000 por estudio. Fisga entrega una visión del consumidor comparable en minutos usando datos fundamentados en fuentes federales. Sin reclutamiento de paneles, sin trabajo de campo, sin esperar. Mira cómo funciona Fisga y sus límites en https://www.fisga.co/es/methodology.",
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
        <Layout headerStyle={7} footerStyle={7} headerProps={{ forceLogo: "white" }} locale="es" altHref="/faq">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_PAGE_SCHEMA) }}
            />
            <div className="cs-hero bg-neutral-950 pt-160 pb-100">
                <div className="container-2200 px-lg-5 px-3">
                    <p className="cs-eyebrow text-uppercase mb-4">Preguntas Comunes</p>
                    <h1 className="cs-hero__title mb-0 reveal-text">
                        <RevealText>Preguntas que la gente hace antes de decidir.</RevealText>
                    </h1>
                    <p className="cs-hero__dek mt-30 mb-0" style={{ maxWidth: 640 }}>
                        Respuestas directas sobre precio, viabilidad, segmentaci&oacute;n, posicionamiento y prueba de concepto, y c&oacute;mo Fisga responde cada una en minutos usando datos federales.
                    </p>
                </div>
            </div>
            <div className="bg-neutral-0 pt-120 pb-120">
                <div className="container-2200 px-lg-5 px-3">
                    <div className="row">
                        <div className="col-lg-8 mx-auto">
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
                                &iquest;Quieres ver un estudio real? Lee los <Link href="/es/case-studies">casos de estudio</Link> o explora la secci&oacute;n <Link href="/es/learn">Aprende</Link>.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
