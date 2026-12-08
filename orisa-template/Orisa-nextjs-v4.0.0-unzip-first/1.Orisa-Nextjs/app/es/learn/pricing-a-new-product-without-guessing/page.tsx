import Link from "next/link";
import Layout from "@/components/layout/Layout";
import { learnArticleBreadcrumbs } from "@/data/learn-articles";
import RevealText from "@/components/effects/RevealText";

export const metadata = {
    title: "Cómo Fijar el Precio de un Producto Nuevo sin Adivinar | Fisga",
    description: "Por qué tanto “costo más margen” como “igualar al líder de la categoría” se saltan la única variable que realmente determina tu precio: cuánto pagará este comprador por este producto.",
    alternates: {
        canonical: "https://www.fisga.co/es/learn/pricing-a-new-product-without-guessing",
        languages: { en: "https://www.fisga.co/learn/pricing-a-new-product-without-guessing", es: "https://www.fisga.co/es/learn/pricing-a-new-product-without-guessing" },
    },
};

export default function PricingArticlePage() {
    return (
        <Layout headerStyle={7} footerStyle={7} headerProps={{ forceLogo: "white" }} locale="es" altHref="/learn/pricing-a-new-product-without-guessing" breadcrumbs={learnArticleBreadcrumbs("es", "/es/learn/pricing-a-new-product-without-guessing")}>
            <div className="cs-hero bg-neutral-950 pt-160 pb-100">
                <div className="container-2200 px-lg-5 px-3">
                    <p className="cs-eyebrow text-uppercase mb-4">Aprende &middot; Precio</p>
                    <h1 className="cs-hero__title mb-0 reveal-text">
                        <RevealText>C&oacute;mo fijar el precio de un producto nuevo sin adivinar.</RevealText>
                    </h1>
                </div>
            </div>
            <div className="bg-neutral-0 pt-120 pb-120">
                <div className="container-2200 px-lg-5 px-3">
                    <div className="row">
                        <div className="col-lg-8 mx-auto">
                            <div className="p-30 mb-50" style={{ background: "var(--at-neutral-50)", borderLeft: "3px solid var(--at-theme-primary)" }}>
                                <p className="fz-font-lg neutral-900 mb-0">
                                    La mayor&iacute;a de los precios nuevos se fijan de dos formas: sumar un margen a lo que cuesta el producto, o igualar lo que cobra el l&iacute;der de la categor&iacute;a. Ninguna de las dos responde la pregunta que realmente decide si el precio funciona: cu&aacute;nto pagar&aacute; este comprador por este producto.
                                </p>
                            </div>

                            <h2 className="mb-20">El problema del n&uacute;mero por instinto</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                Costo m&aacute;s margen te dice el precio que necesitas para sobrevivir. No dice nada sobre el precio que el mercado est&aacute; dispuesto a pagar. Igualar a un competidor te dice d&oacute;nde est&aacute; la categor&iacute;a hoy, no d&oacute;nde cae realmente la disposici&oacute;n a pagar de tu comprador, que cambia seg&uacute;n el segmento, la regi&oacute;n y lo que el producto mismo promete. Ambos enfoques se saltan el &uacute;nico insumo del que depende un precio defendible: demanda real del comprador en un rango de puntos de precio, para este producto espec&iacute;fico.
                            </p>

                            <h2 className="mb-20">Qu&eacute; responde realmente un precio defendible</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                Una respuesta de precio real son tres cosas, no un n&uacute;mero. Es el rango que los compradores de un segmento dado pagar&aacute;n antes de que la demanda caiga de forma significativa. Es el punto dentro de ese rango, llamado a menudo el punto de quiebre de precio, donde un aumento adicional deja de ganar margen y empieza a perder compradores por completo. Y es c&oacute;mo ambas cosas se mueven entre segmentos y geograf&iacute;as, ya que un precio que se acepta f&aacute;cilmente en un mercado puede estar justo en el punto de quiebre en otro.
                            </p>

                            <h2 className="mb-20">Por qu&eacute; el insumo debe estar fundamentado, no supuesto</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                Un punto de quiebre de precio solo es &uacute;til si se construye a partir de c&oacute;mo gastan realmente los compradores reales, no a partir de una docena de opiniones en una sala de juntas. Fisga fundamenta cada estudio de precio en datos federales sobre el gasto de los hogares, la demograf&iacute;a y la econom&iacute;a en general, y luego modela la poblaci&oacute;n de compradores que un estudio necesita y califica la sensibilidad al precio frente a ella. Mira <Link href="/es/methodology">la metodolog&iacute;a</Link> para ver exactamente c&oacute;mo funciona ese modelado y d&oacute;nde est&aacute;n sus l&iacute;mites.
                            </p>

                            <h2 className="mb-20">Qu&eacute; cambia cuando tienes un rango en lugar de un n&uacute;mero</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                Un precio &uacute;nico se siente preciso y no te dice nada sobre tu margen de maniobra. Un rango te dice cu&aacute;nto poder de fijaci&oacute;n de precio tienes realmente, si un descuento planeado est&aacute; regalando margen que nunca necesitabas ceder, y qu&eacute; segmento puede absorber un n&uacute;mero m&aacute;s alto sin inmutarse. Convierte una decisi&oacute;n de precio de una suposici&oacute;n defendida despu&eacute;s del hecho en una decisi&oacute;n tomada con la evidencia por delante.
                            </p>

                            <h2 className="mb-20">Cu&aacute;ndo todav&iacute;a conviene un estudio de precio en vivo</h2>
                            <p className="fz-font-lg neutral-900 mb-0">
                                Un rango modelado est&aacute; dise&ntilde;ado para acotar una decisi&oacute;n de precio con rapidez, no para reemplazar la investigaci&oacute;n primaria cuando un solo n&uacute;mero tiene peso regulatorio, de seguridad o de millones de d&oacute;lares. Para decisiones de esa magnitud, usa un estudio como este para reducir el campo a una lista corta de precios, y luego valida a los finalistas con encuestados reales antes de comprometerte. Para la mayor&iacute;a de las decisiones de lanzamiento y reajuste de precio, el rango mismo es la respuesta. Mira un ejemplo real en los <Link href="/es/case-studies">casos de estudio</Link>, o <Link href="/es/contact">cont&aacute;ctanos</Link> para hablar del tuyo.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
