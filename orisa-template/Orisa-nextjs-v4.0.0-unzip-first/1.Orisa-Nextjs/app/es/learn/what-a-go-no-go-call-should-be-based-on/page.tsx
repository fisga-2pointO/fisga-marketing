import Link from "next/link";
import Layout from "@/components/layout/Layout";
import { learnArticleBreadcrumbs } from "@/data/learn-articles";
import RevealText from "@/components/effects/RevealText";

export const metadata = {
    title: "En Qué Debería Basarse Realmente una Decisión Go/No-Go | Fisga",
    description: "La mayoría de las decisiones go/no-go se toman por convicción y una fecha límite. Así se ve la decisión cuando se basa en evidencia en su lugar.",
    alternates: {
        canonical: "https://www.fisga.co/es/learn/what-a-go-no-go-call-should-be-based-on",
        languages: { en: "https://www.fisga.co/learn/what-a-go-no-go-call-should-be-based-on", es: "https://www.fisga.co/es/learn/what-a-go-no-go-call-should-be-based-on" },
    },
};

export default function GoNoGoArticlePage() {
    return (
        <Layout headerStyle={7} footerStyle={7} headerProps={{ forceLogo: "white" }} locale="es" altHref="/learn/what-a-go-no-go-call-should-be-based-on" breadcrumbs={learnArticleBreadcrumbs("es", "/es/learn/what-a-go-no-go-call-should-be-based-on")}>
            <div className="cs-hero bg-neutral-950 pt-160 pb-100">
                <div className="container-2200 px-lg-5 px-3">
                    <p className="cs-eyebrow text-uppercase mb-4">Aprende &middot; Viabilidad</p>
                    <h1 className="cs-hero__title mb-0 reveal-text">
                        <RevealText>En qu&eacute; deber&iacute;a basarse realmente una decisi&oacute;n go/no-go.</RevealText>
                    </h1>
                </div>
            </div>
            <div className="bg-neutral-0 pt-120 pb-120">
                <div className="container-2200 px-lg-5 px-3">
                    <div className="row">
                        <div className="col-lg-8 mx-auto">
                            <div className="p-30 mb-50" style={{ background: "var(--at-neutral-50)", borderLeft: "3px solid var(--at-theme-primary)" }}>
                                <p className="fz-font-lg neutral-900 mb-0">
                                    La mayor&iacute;a de las reuniones go/no-go terminan igual: gana la persona m&aacute;s segura de la sala, y la fecha l&iacute;mite hace que la decisi&oacute;n se sienta definitiva. Ni la convicci&oacute;n ni una fecha l&iacute;mite son evidencia de que la idea realmente vaya a funcionar.
                                </p>
                            </div>

                            <h2 className="mb-20">La convicci&oacute;n no sustituye a la demanda</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                Un fundador o un equipo de marca puede tener raz&oacute;n sobre una idea por motivos que no tienen nada que ver con si suficientes compradores la quieren a un precio que sostenga el negocio. La confianza en el producto y la evidencia de demanda son cosas distintas, y una decisi&oacute;n go/no-go que solo mide la primera seguir&aacute; dando luz verde a ideas que el mercado nunca iba a sostener.
                            </p>

                            <h2 className="mb-20">Las tres preguntas que una llamada de viabilidad realmente necesita responder</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                Una decisi&oacute;n go/no-go defendible descansa en tres cosas: si existe demanda real del comprador a la escala que asume el caso de negocio, si el mercado es lo bastante grande y crece lo suficiente para justificar la inversi&oacute;n, y si tu canal y precio planeados realmente se ajustan a c&oacute;mo ese comprador ya se comporta. Si se omite cualquiera de las tres, la decisi&oacute;n descansa en la esperanza sobre la pieza que nunca se verific&oacute;.
                            </p>

                            <h2 className="mb-20">Por qu&eacute; esto funciona mejor como rango que como un s&iacute; o un no</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                Una respuesta de viabilidad que llega como un s&iacute; o un no plano oculta qu&eacute; tan cerrada estuvo realmente la decisi&oacute;n. Un resultado reportado como rango, demanda fuerte en este segmento y d&eacute;bil en aqu&eacute;l, viable a este precio y no a aquel, le dice al equipo exactamente d&oacute;nde est&aacute; el riesgo real, de modo que las condiciones para un s&iacute; posterior son visibles incluso cuando la respuesta de hoy es no.
                            </p>

                            <h2 className="mb-20">Fundamentar la decisi&oacute;n en datos reales, no en la mejor suposici&oacute;n de la sala</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                Los estudios de viabilidad de Fisga califican la demanda, el tama&ntilde;o de mercado y el ajuste de canal usando datos federales demogr&aacute;ficos y econ&oacute;micos, entregando una respuesta direccional en minutos en lugar de las seis a ocho semanas que toma un estudio tradicional. Mira <Link href="/es/methodology">c&oacute;mo funciona ese modelado</Link> y d&oacute;nde deber&iacute;a dar paso a la investigaci&oacute;n primaria en su lugar.
                            </p>

                            <h2 className="mb-20">Qu&eacute; cambia cuando la fecha l&iacute;mite no es la &uacute;nica raz&oacute;n para decidir</h2>
                            <p className="fz-font-lg neutral-900 mb-0">
                                Nada de esto trata de hacer m&aacute;s lenta la decisi&oacute;n. Se trata de llegar a la reuni&oacute;n con la pregunta de demanda ya respondida, para que la fecha l&iacute;mite decida cu&aacute;ndo actuar, no si la idea alguna vez iba a funcionar. Lee una decisi&oacute;n de viabilidad real en los <Link href="/es/case-studies">casos de estudio</Link>, o <Link href="/es/contact">cont&aacute;ctanos</Link> antes de tu pr&oacute;xima.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
