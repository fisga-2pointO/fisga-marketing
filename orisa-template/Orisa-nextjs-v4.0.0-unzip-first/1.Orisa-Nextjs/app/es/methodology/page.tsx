import Link from "next/link";
import Layout from "@/components/layout/Layout";
import RevealText from "@/components/effects/RevealText";

export const metadata = {
    title: "Cómo Funciona Fisga: Metodología y Fuentes de Datos | Fisga",
    description: "Cómo Fisga convierte una pregunta de negocio en una respuesta fundamentada: los datos detrás de cada estudio, cómo se construyen y califican los segmentos de comprador, y cómo se reportan los rangos de confianza.",
    alternates: {
        canonical: "https://www.fisga.co/es/methodology",
        languages: { en: "https://www.fisga.co/methodology", es: "https://www.fisga.co/es/methodology" },
    },
};

export default function MethodologyPage() {
    return (
        <Layout headerStyle={7} footerStyle={7} headerProps={{ forceLogo: "white" }} locale="es" altHref="/methodology">
            <div className="cs-hero bg-neutral-950 pt-160 pb-100">
                <div className="container-2200 px-lg-5 px-3">
                    <p className="cs-eyebrow text-uppercase mb-4">Metodolog&iacute;a</p>
                    <h1 className="cs-hero__title mb-0 reveal-text">
                        <RevealText>C&oacute;mo funciona Fisga.</RevealText>
                    </h1>
                    <p className="cs-hero__meta mt-30 mb-0">
                        Por <Link href="/es/about/ed-henriques">Eduardo Henriques</Link> &middot; &Uacute;ltima revisi&oacute;n el 5 de octubre de 2026
                    </p>
                </div>
            </div>
            <div className="bg-neutral-0 pt-120 pb-120">
                <div className="container-2200 px-lg-5 px-3">
                    <div className="row">
                        <div className="col-lg-8 mx-auto">
                            <div className="p-30 mb-50" style={{ background: "var(--at-neutral-50)", borderLeft: "3px solid var(--at-theme-primary)" }}>
                                <p className="fz-font-lg neutral-900 mb-0">
                                    Un estudio de Fisga empieza con una decisi&oacute;n de negocio, no con una encuesta. Fundamentamos cada estudio en datos federales, modelamos una poblaci&oacute;n de compradores a partir de ellos, y calificamos el resultado como un rango en lugar de un solo n&uacute;mero, para que puedas ver qu&eacute; tan segura es realmente una conclusi&oacute;n antes de actuar sobre ella.
                                </p>
                            </div>

                            <h2 className="mb-20">La pregunta y el brief</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                Antes de que un estudio se ejecute, capturamos la decisi&oacute;n sobre la mesa: qu&eacute; se est&aacute; decidiendo, para cu&aacute;ndo, y qu&eacute; costar&iacute;a equivocarse. Ese brief fija el alcance del estudio, qu&eacute; poblaci&oacute;n de comprador importa, qu&eacute; mercados aplican, y qu&eacute; resultado realmente necesita dimensionarse o clasificarse, para que el estudio responda la pregunta real en lugar de una gen&eacute;rica.
                            </p>

                            <h2 className="mb-20">Los datos detr&aacute;s de cada estudio</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                Cada estudio se fundamenta en datos federales sobre demograf&iacute;a, gasto de los hogares y la econom&iacute;a en general, combinados con tu brief y cualquier documento de apoyo que compartas. Esos datos federales fijan la l&iacute;nea base del mundo real contra la que se construye un estudio; no la sustituyen.
                            </p>

                            <h2 className="mb-20">C&oacute;mo se construyen los segmentos de comprador</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                A partir de esa l&iacute;nea base, modelamos una poblaci&oacute;n de compradores dimensionada a la decisi&oacute;n y la calibramos contra los datos federales hasta que su mezcla demogr&aacute;fica y de gasto coincide con la poblaci&oacute;n real que se busca representar. Los segmentos son grupos dentro de esa poblaci&oacute;n que comparten c&oacute;mo responden a la misma pregunta, no una lista fija que reutilizamos de estudio en estudio.
                            </p>

                            <h2 className="mb-20">C&oacute;mo se califican y reportan los hallazgos</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                Cada hallazgo se reporta como un rango, nunca como un solo punto estimado, de modo que un resultado que cae cerca del borde de su rango sea visiblemente menos seguro que uno cercano al centro. Probamos este enfoque de modelado contra referencias independientes de encuestas p&uacute;blicas, manteniendo las propias respuestas de la referencia fuera de los prompts del modelo mediante una verificaci&oacute;n t&eacute;cnica estricta, de modo que una coincidencia nunca pueda filtrarse de antemano. Ese trabajo de validaci&oacute;n est&aacute; en curso, y somos directos con los clientes sobre d&oacute;nde se encuentra actualmente.
                            </p>

                            <h2 className="mb-20">L&iacute;mites y cu&aacute;ndo usar otra investigaci&oacute;n</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                Fisga modela una poblaci&oacute;n de compradores a partir de datos; no encuesta directamente a encuestados reales. Est&aacute; construido para dimensionar y clasificar decisiones r&aacute;pidamente, no para reemplazar la investigaci&oacute;n primaria cuando un solo n&uacute;mero tiene peso regulatorio, de seguridad o de millones de d&oacute;lares. Para esas decisiones, usa Fisga para reducir el campo y luego valida a los finalistas con encuestados reales.
                            </p>

                            <h2 className="mb-20">V&eacute;lo aplicado</h2>
                            <p className="fz-font-lg neutral-900 mb-0">
                                Cada <Link href="/es/case-studies">caso de estudio</Link> recorre una decisi&oacute;n real desde el brief hasta la recomendaci&oacute;n.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
