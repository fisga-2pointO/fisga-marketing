import Image from "next/image";
import Link from "next/link";
import Layout from "@/components/layout/Layout";
import RevealText from "@/components/effects/RevealText";
import { CASE_STUDIES_ES } from "@/data/case-studies";

export const metadata = {
    title: "Casos de Estudio | Fisga",
    description: "Estudios de decisión reales de Fisga: precios, pruebas de concepto y decisiones de salida al mercado respondidas en minutos, con base en datos federales.",
    alternates: {
        canonical: "https://www.fisga.co/es/case-studies",
        languages: {
            en: "https://www.fisga.co/case-studies",
            es: "https://www.fisga.co/es/case-studies",
        },
    },
};

export default function CaseStudiesIndexEs() {
    return (
        <Layout headerStyle={7} footerStyle={7} headerProps={{ forceLogo: "white" }} locale="es" altHref="/case-studies">
            <div className="cs-hero bg-neutral-950 pt-160 pb-100">
                <div className="container-2200 px-lg-5 px-3">
                    <p className="cs-eyebrow text-uppercase mb-4">Hallazgos Reales</p>
                    <h1 className="cs-hero__title mb-0 reveal-text">
                        <RevealText>Así se ve estar listo.</RevealText>
                    </h1>
                </div>
            </div>
            <div className="cs-index bg-neutral-0 pt-120 pb-120">
                <div className="container-2200 px-lg-5 px-3">
                    <div className="row g-3 sec-10-home-7__grid">
                        {CASE_STUDIES_ES.map((insight, i) => (
                            <div key={i} className="col-lg-4 col-md-6 col-12">
                                <div className="blog-card mb-30" data-category="">
                                    <Link href={insight.href} className="blog-card__thumb hover-effect-1 d-flex align-items-end" style={{ minHeight: 200, padding: 16 }}>
                                        <Image
                                            className="blog-card__img"
                                            src={insight.image.src}
                                            alt={insight.image.alt}
                                            width={insight.image.width}
                                            height={insight.image.height}
                                            style={{ position: "absolute", inset: 0 }}
                                        />
                                        <div className="blog-card__thumb-overlay" aria-hidden="true" />
                                        <span className="text-white fw-600 text-uppercase" style={{ fontSize: 12, letterSpacing: "0.04em", position: "relative", zIndex: 2 }}>{insight.label}</span>
                                    </Link>
                                    <div className="blog-card__content">
                                        <p className="blog-card__meta mb-2">
                                            <span className="blog-card__meta-text">{insight.tag}</span>
                                        </p>
                                        <h2 className="h6 blog-card__title">
                                            <Link href={insight.href} className="blog-card__title-link">{insight.title}</Link>
                                        </h2>
                                        <p className="blog-card__meta">
                                            <span className="blog-card__meta-text">{insight.meta}</span>
                                        </p>
                                        <p className="blog-card__meta mb-0">
                                            <span className="blog-card__meta-text">Con base en datos federales</span>
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </Layout>
    );
}
