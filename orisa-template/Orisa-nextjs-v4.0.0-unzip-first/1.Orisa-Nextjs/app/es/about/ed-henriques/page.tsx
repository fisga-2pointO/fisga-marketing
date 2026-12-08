import Image from "next/image";
import Link from "next/link";
import Layout from "@/components/layout/Layout";
import RevealText from "@/components/effects/RevealText";

/* STATUS: template, ported from the live site's placeholder copy.
   The approved bio replaces the "Bio pending approval" block below,
   then robots flips back to index. Mirrors app/about/ed-henriques/page.tsx. */

export const metadata = {
    title: "Eduardo Henriques, Fundador y CEO de Fisga",
    description: "Eduardo Henriques es el fundador y CEO de Fisga, una plataforma de inteligencia de decisión con sede en Salt Lake City, Utah. Antes de Fisga dirigió Micstura, una consultora de estrategia e investigación de mercados, por más de quince años.",
    robots: { index: false, follow: true },
    alternates: {
        canonical: "https://www.fisga.co/es/about/ed-henriques",
        languages: { en: "https://www.fisga.co/about/ed-henriques", es: "https://www.fisga.co/es/about/ed-henriques" },
    },
};

const FACTS: Array<[string, string]> = [
    ["Rol", "Fundador y CEO, Fisga"],
    ["Con sede en", "Salt Lake City, Utah"],
    ["Antes de Fisga", "Más de quince años dirigiendo Micstura, una consultora de estrategia e investigación de mercados"],
    ["Educación", "The University of Alabama"],
    ["Reconocimiento", "Inducción 2025, University of Alabama Advertising & Marketing Hall of Fame"],
    ["Comunidad", "Miembro de AI Collective of Salt Lake City, y de la comunidad LatinX in AI"],
];

export default function EdHenriquesPage() {
    return (
        <Layout headerStyle={7} footerStyle={7} headerProps={{ forceLogo: "white" }} locale="es" altHref="/about/ed-henriques">
            <div className="cs-hero bg-neutral-950 pt-160 pb-100">
                <div className="container-2200 px-lg-5 px-3">
                    <p className="cs-eyebrow text-uppercase mb-4">Sobre el Fundador</p>
                    <h1 className="cs-hero__title mb-0 reveal-text">
                        <RevealText>Eduardo Henriques</RevealText>
                    </h1>
                    <p className="cs-hero__meta mt-30 mb-0">Fundador y CEO, Fisga</p>
                </div>
            </div>
            <div className="bg-neutral-0 pt-120 pb-120">
                <div className="container-2200 px-lg-5 px-3">
                    <div className="row g-5">
                        <div className="col-lg-5">
                            <div className="rounded-4 overflow-hidden">
                                <Image
                                    src="/assets/imgs/pages/about/eduardo-henriques.jpg"
                                    alt="Eduardo Henriques"
                                    width={1200}
                                    height={896}
                                    style={{ width: "100%", height: "auto", objectFit: "cover" }}
                                />
                            </div>
                        </div>
                        <div className="col-lg-6 ms-lg-auto">
                            <div className="p-30 mb-40" style={{ background: "var(--at-neutral-50)", borderLeft: "3px solid var(--at-theme-primary)" }}>
                                <p className="fz-font-lg neutral-900 mb-0">
                                    <strong>Biograf&iacute;a pendiente de aprobaci&oacute;n:</strong> la biograf&iacute;a aprobada ir&aacute; aqu&iacute;. El borrador est&aacute; con Eduardo para su revisi&oacute;n.
                                </p>
                            </div>

                            <blockquote className="fz-font-2xl fw-400 neutral-900 mb-40" style={{ borderLeft: "3px solid var(--at-theme-primary)", paddingLeft: 24, fontStyle: "italic" }}>
                                &ldquo;El problema no es la decisi&oacute;n. Es no tener suficiente claridad antes de comprometerte.&rdquo;
                            </blockquote>

                            <ul className="list-unstyled mb-40">
                                {FACTS.map(([label, value]) => (
                                    <li key={label} className="d-flex gap-3 py-2" style={{ borderBottom: "1px solid var(--at-neutral-100)" }}>
                                        <span className="neutral-500 fz-font-label text-uppercase" style={{ minWidth: 140, flexShrink: 0 }}>{label}</span>
                                        <span className="neutral-900 fz-font-md">{value}</span>
                                    </li>
                                ))}
                            </ul>

                            <Link
                                href="https://www.linkedin.com/in/henriqueseduardo/"
                                target="_blank"
                                rel="noopener noreferrer me"
                                className="at-btn common-black bg-transparent rounded-0 p-0"
                            >
                                <span className="text-uppercase">
                                    <span className="text-1">LinkedIn &nearr;</span>
                                    <span className="text-2">LinkedIn &nearr;</span>
                                </span>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
