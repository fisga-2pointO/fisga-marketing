import Link from "next/link";
import Layout from "@/components/layout/Layout";
import RevealText from "@/components/effects/RevealText";
import { LEARN_ARTICLES_ES } from "@/data/learn-articles";

export const metadata = {
    title: "Aprende: Preguntas de Precio, Posicionamiento e Investigación de Mercado, Respondidas | Fisga",
    description: "Respuestas en lenguaje claro a las preguntas que las marcas de consumo masivo y los operadores hacen antes de una decisión de precio, posicionamiento, lanzamiento o entrada a mercado.",
    alternates: {
        canonical: "https://www.fisga.co/es/learn",
        languages: { en: "https://www.fisga.co/learn", es: "https://www.fisga.co/es/learn" },
    },
};

export default function LearnPage() {
    return (
        <Layout headerStyle={7} footerStyle={7} headerProps={{ forceLogo: "white" }} locale="es" altHref="/learn">
            <div className="cs-hero bg-neutral-950 pt-160 pb-100">
                <div className="container-2200 px-lg-5 px-3">
                    <p className="cs-eyebrow text-uppercase mb-4">Aprende</p>
                    <h1 className="cs-hero__title mb-0 reveal-text">
                        <RevealText>Preguntas dif&iacute;ciles, respondidas con claridad.</RevealText>
                    </h1>
                    <p className="cs-hero__dek mt-30 mb-0" style={{ maxWidth: 640 }}>
                        Cada art&iacute;culo responde una pregunta que los equipos hacen antes de una decisi&oacute;n de precio, posicionamiento, lanzamiento o entrada a mercado, con el razonamiento y los datos detr&aacute;s de la respuesta.
                    </p>
                </div>
            </div>
            <div className="bg-neutral-0 pt-120 pb-120">
                <div className="container-2200 px-lg-5 px-3">
                    <div className="row">
                        <div className="col-lg-8 mx-auto">
                            {LEARN_ARTICLES_ES.map((article, i) => (
                                <div
                                    key={article.href}
                                    className="pt-40 pb-40"
                                    style={i > 0 ? { borderTop: "1px solid var(--at-neutral-100)" } : undefined}
                                >
                                    <p className="fz-font-sm text-uppercase fw-600 mb-2" style={{ color: "var(--at-neutral-500)", letterSpacing: "0.04em" }}>
                                        {article.category}
                                    </p>
                                    <h2 className="h4 mb-3">
                                        <Link href={article.href} className="neutral-900">{article.title}</Link>
                                    </h2>
                                    <p className="fz-font-lg neutral-900 mb-3">{article.dek}</p>
                                    <Link href={article.href} className="fw-600" style={{ color: "var(--at-theme-primary-dark, var(--at-theme-primary))" }}>
                                        Lee el an&aacute;lisis completo &rarr;
                                    </Link>
                                </div>
                            ))}

                            <p className="fz-font-lg neutral-900 mt-40">
                                &iquest;M&aacute;s preguntas? Consulta las <Link href="/es/faq">Preguntas Frecuentes</Link> o los <Link href="/es/case-studies">casos de estudio</Link>.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
