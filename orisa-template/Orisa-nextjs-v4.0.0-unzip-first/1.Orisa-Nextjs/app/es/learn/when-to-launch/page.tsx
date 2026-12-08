import Link from "next/link";
import Layout from "@/components/layout/Layout";
import { learnArticleBreadcrumbs } from "@/data/learn-articles";
import RevealText from "@/components/effects/RevealText";

export const metadata = {
    title: "Cuándo Lanzar: Cómo Cronometrar un Lanzamiento sin Perder la Ventana | Fisga",
    description: "Una ventana de lanzamiento es una pregunta sobre demanda y preparación, no una fecha en el calendario. Esto es lo que hay que revisar antes de comprometerte con una.",
    alternates: {
        canonical: "https://www.fisga.co/es/learn/when-to-launch",
        languages: { en: "https://www.fisga.co/learn/when-to-launch", es: "https://www.fisga.co/es/learn/when-to-launch" },
    },
};

export default function LaunchTimingArticlePage() {
    return (
        <Layout headerStyle={7} footerStyle={7} headerProps={{ forceLogo: "white" }} locale="es" altHref="/learn/when-to-launch" breadcrumbs={learnArticleBreadcrumbs("es", "/es/learn/when-to-launch")}>
            <div className="cs-hero bg-neutral-950 pt-160 pb-100">
                <div className="container-2200 px-lg-5 px-3">
                    <p className="cs-eyebrow text-uppercase mb-4">Aprende &middot; Momento de Lanzamiento</p>
                    <h1 className="cs-hero__title mb-0 reveal-text">
                        <RevealText>Cu&aacute;ndo lanzar, y c&oacute;mo saber que no es ni muy pronto ni muy tarde.</RevealText>
                    </h1>
                </div>
            </div>
            <div className="bg-neutral-0 pt-120 pb-120">
                <div className="container-2200 px-lg-5 px-3">
                    <div className="row">
                        <div className="col-lg-8 mx-auto">
                            <div className="p-30 mb-50" style={{ background: "var(--at-neutral-50)", borderLeft: "3px solid var(--at-theme-primary)" }}>
                                <p className="fz-font-lg neutral-900 mb-0">
                                    &ldquo;&iquest;Es ahora el momento correcto?&rdquo; suele responderse con un ciclo de presupuesto o la fecha de una feria comercial. Eso elige una fecha que puedes cumplir, no una fecha para la que el mercado realmente est&aacute; listo. Las dos pueden coincidir. A menudo no lo hacen.
                                </p>
                            </div>

                            <h2 className="mb-20">Una ventana de lanzamiento es una pregunta de demanda, no de calendario</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                Lanzar en una fecha fija trata el momento como un problema log&iacute;stico: tener el producto listo, tener el presupuesto aprobado, elegir un trimestre. Lo que en realidad determina si una ventana est&aacute; abierta es si suficiente de tu comprador objetivo est&aacute; listo para actuar ahora, no en seis meses, y si la categor&iacute;a a tu alrededor se dirige hacia esa preparaci&oacute;n o se aleja de ella. Un producto puede estar completamente terminado y aun as&iacute; llegar temprano, o completamente terminado y ya llegar tarde.
                            </p>

                            <h2 className="mb-20">Muy pronto se parece a inter&eacute;s sin urgencia</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                El error de tiempo m&aacute;s com&uacute;n es lanzar a un segmento al que le gusta la idea pero no tiene una raz&oacute;n urgente para cambiar hoy. El inter&eacute;s sin urgencia se manifiesta como un compromiso cort&eacute;s y una conversi&oacute;n d&eacute;bil: la gente dir&aacute; que s&iacute; en una conversaci&oacute;n y luego no har&aacute; nada. Un estudio que mide solo el inter&eacute;s declarado se perder&aacute; esto; uno que mide la intenci&oacute;n de compra frente a un precio real y un momento real suele detectarlo.
                            </p>

                            <h2 className="mb-20">Muy tarde se parece a una ventaja de pionero que se reduce</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                Por otro lado, esperar la certeza a menudo significa esperar hasta que el segmento que m&aacute;s vale la pena ganar ya elig&oacute; un h&aacute;bito, una marca o una soluci&oacute;n alterna. La se&ntilde;al aqu&iacute; tiene menos que ver con tu producto y m&aacute;s con la categor&iacute;a: &iquest;el comportamiento del comprador sigue sin definirse, o ya se endureci&oacute; alrededor de un actor establecido? Un mercado que ya se endureci&oacute; a&uacute;n puede entrarse, pero requiere una cu&ntilde;a m&aacute;s afilada y un camino m&aacute;s largo que uno que todav&iacute;a se est&aacute; decidiendo.
                            </p>

                            <h2 className="mb-20">Qu&eacute; revisar antes de comprometerte con una fecha</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                Hay tres cosas que vale la pena saber antes de poner una fecha de lanzamiento en el calendario: si la intenci&oacute;n de compra de tu segmento objetivo, a tu precio real, ya es lo bastante fuerte para convertir, c&oacute;mo se compara esa intenci&oacute;n entre las regiones en las que podr&iacute;as lanzar primero, y si algo en el panorama econ&oacute;mico m&aacute;s amplio, como las tendencias de gasto de los hogares en la categor&iacute;a, se mueve a tu favor o en tu contra. Los estudios de viabilidad y precio de Fisga est&aacute;n hechos para responder exactamente esto, fundamentados en datos federales demogr&aacute;ficos y de gasto en lugar de la mejor suposici&oacute;n de un solo mercado. Mira <Link href="/es/methodology">c&oacute;mo funciona ese modelado</Link>.
                            </p>

                            <h2 className="mb-20">Cu&aacute;ndo la fecha del calendario sigue ganando</h2>
                            <p className="fz-font-lg neutral-900 mb-0">
                                Nada de esto significa ignorar restricciones reales. Una feria comercial, un ciclo de compra estacional o un plazo de financiamiento son todas razones leg&iacute;timas para que una fecha sea fija. El punto es llegar a esa fecha sabiendo si la demanda realmente ya est&aacute; ah&iacute;, no descubrirlo despu&eacute;s del lanzamiento. Lee un ejemplo real en los <Link href="/es/case-studies">casos de estudio</Link>, o <Link href="/es/contact">cont&aacute;ctanos</Link> antes de tu pr&oacute;ximo lanzamiento.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
