import Image from "next/image";
import RevealText from "@/components/effects/RevealText";

{/* Home 7 Section 2 — The story: the clock is running / you've been here before / the gap — Spanish */}

const FEATURE_DATA = [
    {
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40" fill="none">
                <path fillRule="evenodd" clipRule="evenodd" d="M40 20V0H20H0V20V40H20L40 20ZM40 20H20V40L0 20L20 0L40 20Z" fill="currentColor" />
            </svg>
        ),
        title: "La Presión",
        desc: "El reloj avanza. Tus competidores no están esperando. Los ciclos de presupuesto se cierran. Las ventanas de lanzamiento se abren y se cierran. Cuanto más tiempo pases en la incertidumbre, más se toma la decisión sola.",
    },
    {
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40" fill="none">
                <path d="M40 12L32 20V8H20L28 0H40V12Z" fill="currentColor" />
                <path d="M8 20L20 8L32 20L20 32L8 20Z" fill="currentColor" />
                <path d="M8 20L0 28V40H12L20 32L28 40H40V28L32 20V32H20H8V20Z" fill="currentColor" />
                <path d="M8 20L0 12V0H12L20 8H8V20Z" fill="currentColor" />
            </svg>
        ),
        title: "El Patrón",
        desc: "Ya has pasado por esto. La reunión donde te comprometiste antes de estar listo. El lanzamiento que tenía sentido hasta que el mercado dijo lo contrario. El precio que parecía correcto hasta que llegaron los números.",
    },
    {
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40" fill="none">
                <path fillRule="evenodd" clipRule="evenodd" d="M39.5 0.5L26.5 13.5L13.5 0.5L0.5 13.5V39.5L13.5 26.5L26.5 39.5L39.5 26.5V0.5ZM13.5 26.5V13.5H26.5V26.5H13.5Z" fill="currentColor" />
            </svg>
        ),
        title: "La Brecha",
        desc: "Esa brecha entre saber hacia dónde vas y llegar preparado, ese es el lugar más costoso en los negocios. Nosotros la cerramos, orientándote con la claridad suficiente para que un futuro se vuelva considerablemente más visible que el otro.",
    },
];

const STAT_DATA = [
    { line: "Aquí es donde viven los errores costosos. No por mal juicio. Por la necesidad insoportable de escapar." },
    { line: "Gente inteligente. Decisiones bajo presión. Resultados evitables." },
    { line: "No prediciendo el resultado. Orientándote con la claridad suficiente para avanzar." },
];

const IMG_DATA = [
    { src: "/assets/imgs/pages/home-7/sec2-img-1.webp", alt: "Un equipo presentando gráficos de crecimiento en una reunión" },
    { src: "/assets/imgs/pages/home-7/sec2-img-2.webp", alt: "Un equipo revisando gráficos impresos y datos sobre una mesa" },
    { src: "/assets/imgs/pages/home-7/sec2-img-3.webp", alt: "Un comprador eligiendo entre dos marcas de bebidas energéticas en el estante de una tienda" },
];

const EYEBROW_ARROW_SVG = (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="13" viewBox="0 0 14 13" fill="none">
        <path d="M11.0037 3.41421L2.39712 12.0208L0.98291 10.6066L9.5895 2H2.00373V0H13.0037V11H11.0037V3.41421Z" fill="currentColor" />
    </svg>
);

export default function Section2() {
    return (
        <div className="sec-2-home-7 p-relative bg-neutral-0">
            <div className="container-2200 px-lg-5 px-3">
                {/* Intro row: eyebrow + split heading + rich description */}
                <div className="sec-2-home-7__intro row g-0 pt-100 pb-60">
                    <div className="col-lg-7 col-12 pe-lg-4">
                        <div className="sec-2-home-7__eyebrow d-inline-flex align-items-center gap-2 mb-30 text-uppercase">
                            <span className="text-scramble" data-scramble-text="El Problema">El Problema</span>
                            {EYEBROW_ARROW_SVG}
                        </div>
                        <h2 className="sec-2-home-7__headline mb-0">
                            <span className="sec-2-home-7__headline-strong reveal-text"><RevealText>El reloj avanza. Tus competidores no est&aacute;n esperando.</RevealText></span>
                        </h2>
                    </div>
                    <div className="col-lg-5 col-12 mt-4 mt-lg-0 ps-lg-4 d-flex align-items-end">
                        <p className="sec-2-home-7__desc mb-0 reveal-text">
                            <RevealText>
                                &ldquo;Esa brecha entre saber hacia d&oacute;nde vas y llegar preparado, ese es el <strong>lugar m&aacute;s costoso</strong> en los negocios.&rdquo; Nosotros la cerramos.
                            </RevealText>
                        </p>
                    </div>
                </div>

                {/* Staircase grid: 5 virtual columns, 3 rows */}
                <div className="sec-2-home-7__grid">
                    {/* Row 1: image @ col 1, feature @ col 2, stat @ col 4 */}
                    <div className="sec-2-home-7__row">
                        <div className="sec-2-home-7__cell sec-2-home-7__cell--img sec-2-home-7__col-1">
                            <div className="sec-2-home-7__img-wrap">
                                <div className="thumb fix anim-zoomin">
                                    <Image data-speed=".8" src={IMG_DATA[0].src} alt={IMG_DATA[0].alt} width={640} height={480} />
                                </div>
                            </div>
                        </div>
                        <div className="sec-2-home-7__cell sec-2-home-7__cell--feature sec-2-home-7__col-2">
                            <div className="ps-lg-4">
                                <div className="sec-2-home-7__feature-icon mb-3 at_fade_anim">
                                    {FEATURE_DATA[0].icon}
                                </div>
                                <h3 className="sec-2-home-7__feature-title at-char-animation">{FEATURE_DATA[0].title}</h3>
                                <p className="sec-2-home-7__feature-desc mb-0 at_fade_anim">{FEATURE_DATA[0].desc}</p>
                            </div>
                        </div>
                        <div className="sec-2-home-7__cell sec-2-home-7__cell--stat sec-2-home-7__col-4">
                            <p className="sec-2-home-7__stat-label mb-0 at_fade_anim">{STAT_DATA[0].line}</p>
                        </div>
                    </div>

                    {/* Row 2: image @ col 2, feature @ col 3, stat @ col 5 */}
                    <div className="sec-2-home-7__row">
                        <div className="sec-2-home-7__cell sec-2-home-7__cell--img sec-2-home-7__col-2">
                            <div className="sec-2-home-7__img-wrap ms-2">
                                <div className="thumb fix anim-zoomin">
                                    <Image data-speed=".8" src={IMG_DATA[1].src} alt={IMG_DATA[1].alt} width={640} height={480} />
                                </div>
                            </div>
                        </div>
                        <div className="sec-2-home-7__cell sec-2-home-7__cell--feature sec-2-home-7__col-3">
                            <div className="ps-lg-4">
                                <div className="sec-2-home-7__feature-icon mb-3 at_fade_anim">
                                    {FEATURE_DATA[1].icon}
                                </div>
                                <h3 className="sec-2-home-7__feature-title at-char-animation">{FEATURE_DATA[1].title}</h3>
                                <p className="sec-2-home-7__feature-desc mb-0 at_fade_anim">{FEATURE_DATA[1].desc}</p>
                            </div>
                        </div>
                        <div className="sec-2-home-7__cell sec-2-home-7__cell--stat sec-2-home-7__col-5">
                            <p className="sec-2-home-7__stat-label mb-0 at_fade_anim">{STAT_DATA[1].line}</p>
                        </div>
                    </div>

                    {/* Row 3: stat @ col 1, image @ col 3, feature @ col 4 */}
                    <div className="sec-2-home-7__row">
                        <div className="sec-2-home-7__cell sec-2-home-7__cell--stat sec-2-home-7__col-1">
                            <p className="sec-2-home-7__stat-label mb-0 at_fade_anim">{STAT_DATA[2].line}</p>
                        </div>
                        <div className="sec-2-home-7__cell sec-2-home-7__cell--img sec-2-home-7__col-3">
                            <div className="sec-2-home-7__img-wrap ms-2">
                                <div className="thumb fix anim-zoomin">
                                    <Image data-speed=".8" src={IMG_DATA[2].src} alt={IMG_DATA[2].alt} width={640} height={480} />
                                </div>
                            </div>
                        </div>
                        <div className="sec-2-home-7__cell sec-2-home-7__cell--feature sec-2-home-7__col-4">
                            <div className="ps-lg-4">
                                <div className="sec-2-home-7__feature-icon mb-3 at_fade_anim">
                                    {FEATURE_DATA[2].icon}
                                </div>
                                <h3 className="sec-2-home-7__feature-title at-char-animation">{FEATURE_DATA[2].title}</h3>
                                <p className="sec-2-home-7__feature-desc mb-0 at_fade_anim">{FEATURE_DATA[2].desc}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
