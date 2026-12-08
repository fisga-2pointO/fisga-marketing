import Image from "next/image";
import Layout from "@/components/layout/Layout";
import { caseStudyBreadcrumbs } from "@/data/case-studies";
import CaseStudyHero from "@/components/sections/case-study/CaseStudyHero";
import SummaryBar from "@/components/sections/case-study/SummaryBar";
import TwoColSection from "@/components/sections/case-study/TwoColSection";
import ProcessSteps from "@/components/sections/case-study/ProcessSteps";
import InfoBoxes from "@/components/sections/case-study/InfoBoxes";
import BarList from "@/components/sections/case-study/BarList";
import AnswerBand from "@/components/sections/case-study/AnswerBand";
import MoreStudies from "@/components/sections/case-study/MoreStudies";
import ConceptPhotos from "@/components/sections/case-study/ConceptPhotos";

export const metadata = {
    title: "A la gente le encantó la idea de entrega de galletas. Eligieron el paquete de supermercado. | Fisga",
    description: "El 72% eligió el paquete de supermercado en lugar de galletas calientes entregadas a domicilio.",
    alternates: {
        canonical: "https://www.fisga.co/es/case-studies/concept-testing-cookie-launch-denver-boise",
        languages: {
            en: "https://www.fisga.co/case-studies/concept-testing-cookie-launch-denver-boise",
            es: "https://www.fisga.co/es/case-studies/concept-testing-cookie-launch-denver-boise",
        },
    },
};

export default function CookieLaunchCaseStudyEs() {
    return (
        <Layout headerStyle={7} footerStyle={7} headerProps={{ forceLogo: "white" }} locale="es" altHref="/case-studies/concept-testing-cookie-launch-denver-boise" breadcrumbs={caseStudyBreadcrumbs("es", "/es/case-studies/concept-testing-cookie-launch-denver-boise")}>
            <CaseStudyHero
                locale="es"
                category="Prueba de Concepto &middot; Alimentos Empacados"
                date="19 de octubre de 2026"
                headline={
                    <>
                        Dos ideas de galletas. <br />
                        Una que encantó en la sala. Otra que la gente pagó.
                    </>
                }
                dek="Fisga probó dos conceptos de galletas con los mismos compradores en Denver y Boise para decidir a dónde va primero el presupuesto de lanzamiento: una caja de entrega en 30 minutos, o un paquete de proteína en el supermercado."
                image={{
                    src: "/assets/imgs/pages/case-studies/cookie-launch-denver-boise/hero.jpg",
                    alt: "Un paquete de galletas de supermercado y una caja de entrega de galletas sobre una encimera de cocina",
                    width: 1344,
                    height: 768,
                }}
            />

            <SummaryBar
                locale="es"
                date="19 de octubre de 2026"
                category="Prueba de Concepto &middot; Alimentos Empacados"
                text="Fisga probó dos ideas de galletas con los mismos compradores en Denver y Boise. Las galletas tibias entregadas en 30 minutos se sintieron como lo más novedoso, pero solo cerca de 1 de cada 3 perfiles dijo que las compraría. Un paquete de supermercado de galletas de proteína ganó 72% (rango probable: 64% a 79%) contra 28%, y cerca de 9 de cada 10 dijo que valía el precio. La recomendación: lanzar primero el paquete de supermercado, y encabezar con sabor antes que con nutrición."
            />

            <TwoColSection
                eyebrow="Las Dos Ideas"
                bg="alt"
                heading="Dos ideas de galletas, probadas con los mismos compradores."
                paragraphs={[
                    "En la mayoría de las reuniones, gana la idea más emocionante. Es más fácil de presentar y más divertida de discutir. Fisga quería saber cuál idea pagarían realmente los compradores.",
                    "Así que el mismo grupo de perfiles en Denver y Boise vio ambas ideas. Al panel se le preguntó cuál elegiría, si la compraría, y si valía el precio.",
                ]}
                aside={
                    <InfoBoxes
                        boxes={[
                            {
                                label: "La Decisión",
                                title: "¿Qué galleta debería lanzarse primero: la caja de entrega o el paquete de supermercado?",
                                body: "Esto decide a dónde va primero el presupuesto de lanzamiento: construir un negocio de entregas, o llegar a los estantes del supermercado.",
                            },
                            {
                                label: "Lo Que Estaba en Juego",
                                title: "Gastar el presupuesto de lanzamiento en una idea que a la gente le gusta pero no pagaría.",
                                body: "Una idea puede sentirse novedosa y aun así no venderse. Descubrirlo después del lanzamiento sale caro.",
                            },
                        ]}
                    />
                }
            />

            <div className="bg-neutral-0 pt-120 pb-120">
                <div className="container-2200 px-lg-5 px-3">
                    <p className="cs-eyebrow text-uppercase mb-4">Los Conceptos</p>
                    <ConceptPhotos
                        items={[
                            { src: "/assets/imgs/pages/case-studies/cookie-launch-denver-boise/warm-box.jpg", alt: "Warm Box: galletas entregadas en una caja", width: 1184, height: 864, label: "Idea A · Warm Box" },
                            { src: "/assets/imgs/pages/case-studies/cookie-launch-denver-boise/better-batch.jpg", alt: "Better Batch: galletas de proteína en un paquete de supermercado", width: 1184, height: 864, label: "Idea B · Better Batch" },
                        ]}
                    />
                    <InfoBoxes
                        layout="row"
                        boxes={[
                            { label: "Idea A · Warm Box", title: "Galletas tibias entregadas a tu puerta en 30 minutos.", body: "Cuatro galletas por $18." },
                            { label: "Idea B · Better Batch", title: "Galletas de proteína suaves horneadas, vendidas en el supermercado.", body: "Seis galletas con 10g de proteína y 6g de azúcar, por $7.99." },
                        ]}
                    />
                </div>
            </div>

            <div className="bg-neutral-50 pt-120 pb-100">
                <div className="container-2200 px-lg-5 px-3">
                    <p className="cs-eyebrow text-uppercase mb-4">Cómo Trabajó Fisga</p>
                    <ProcessSteps
                        steps={[
                            { num: "01", name: "El brief", detail: "Figgy preguntó sobre la decisión, los dos conceptos, y para quién eran, en una conversación corta. Eso se convirtió en el brief del estudio." },
                            { num: "02", name: "Construyendo los perfiles", detail: "Fisga construyó 139 perfiles a partir de datos federales sobre Denver y Boise: quién vive ahí, qué gana, y cómo gasta." },
                            { num: "03", name: "Puntuando ambas ideas", detail: "Cada perfil vio ambos conceptos. Cada resultado se calcula y se muestra con un rango, para que puedas ver qué tan confiable es." },
                            { num: "04", name: "Los resultados", detail: "Los resultados llegaron en minutos: un resumen de una página y un informe completo." },
                        ]}
                    />
                </div>
            </div>

            <TwoColSection
                eyebrow="Apenas Minutos"
                bg="light"
                heading="Apenas minutos, construido sobre datos federales."
                paragraphs={[
                    "El estudio tomó minutos porque los datos ya estaban cargados, y el modelado empieza en el momento en que se confirma el brief. Trabajo que antes tomaba semanas de encuestas y análisis estuvo listo antes de que terminara la reunión.",
                    "Cada ciudad en este estudio se construyó a partir de datos federales sobre quién vive ahí, qué gana, y cómo gasta. Cada número en esta página fue calculado, y cada uno viene con un rango probable.",
                ]}
                aside={
                    <div className="cs-box">
                        <div className="cs-box__label text-uppercase">De dónde vienen los números</div>
                        <h3 className="cs-box__title">Construido sobre datos federales.</h3>
                        <p className="cs-box__body mb-3">
                            La inteligencia de consumo de Fisga se basa en datos federales, no en adivinar. Cada hallazgo se remonta a un conjunto de datos, y cada número lleva un rango probable.
                        </p>
                        <div className="d-flex flex-wrap gap-2">
                            {["Datos de Población", "Datos de Ingreso y Gasto", "Datos Económicos", "Datos de Salud y Comportamiento", "Datos de Encuestas Sociales"].map((tag) => (
                                <span key={tag} className="cs-studio__tag">{tag}</span>
                            ))}
                        </div>
                    </div>
                }
            />

            <TwoColSection
                eyebrow="Lo Que Encontró el Panel"
                bg="alt"
                heading={
                    <>
                        A la gente le gustó la caja de entrega. <br />
                        Eligieron el paquete de supermercado.
                    </>
                }
                paragraphs={[
                    "El resultado fue claro: 72% eligió Better Batch, el paquete de supermercado, con un rango probable de 64% a 79%. Nadie eligió ninguna de las dos.",
                    "La caja de entrega se sintió como lo más novedoso. Casi 9 de cada 10 dijo que era diferente a todo lo demás que existe. Pero solo cerca de 1 de cada 3 dijo que la compraría, y solo cerca de 1 de cada 3 pensó que $18 por cuatro galletas valía la pena.",
                    "El paquete de supermercado le fue mucho mejor. Cerca del 62% dijo que lo compraría, y cerca de 9 de cada 10 dijo que $7.99 por seis valía la pena.",
                ]}
                aside={
                    <InfoBoxes
                        layout="row"
                        boxes={[
                            { label: "Eligió Better Batch", title: "72%", body: "El paquete de supermercado ganó por 44 puntos. Rango probable: 64% a 79%." },
                            { label: "Compraría Better Batch", title: "62%", body: "Casi el doble que la caja de entrega, que llegó a 33%." },
                            { label: "Vale el Precio", title: "90%", body: "Por $7.99 y seis galletas. La caja de entrega puntuó 33%." },
                        ]}
                    />
                }
            />

            <TwoColSection
                eyebrow="Cómo Puntuaron"
                bg="light"
                heading="La caja de entrega solo ganó en sentirse novedosa."
                paragraphs={[
                    "Cada perfil calificó ambas ideas con las mismas preguntas. La caja de entrega solo quedó adelante en sentirse diferente a lo que ya existe; Better Batch lideró en todo lo que realmente impulsa una venta: intención de compra, vale-el-precio, atractivo, y credibilidad.",
                    "Lo que vendió a Better Batch fue su perfil nutricional: 10g de proteína y 6g de azúcar. Cerca del 54% de los perfiles eligió eso como lo mejor de la idea; el detalle menos popular fue la harina de avena, con cerca del 25%.",
                ]}
                aside={
                    <BarList
                        title="Cómo puntuó cada idea (intención de compra y precio)"
                        rows={[
                            { label: "Better Batch · la compraría", value: "62% (53-70)", pct: 62, tone: "accent" },
                            { label: "Warm Box · la compraría", value: "33% (25-40)", pct: 33, tone: "muted" },
                            { label: "Better Batch · vale el precio", value: "90% (85-94)", pct: 90, tone: "accent" },
                            { label: "Warm Box · vale el precio", value: "33% (25-41)", pct: 33, tone: "muted" },
                        ]}
                    />
                }
            />

            <TwoColSection
                eyebrow="El Riesgo"
                bg="alt"
                heading="El mayor riesgo es el sabor."
                paragraphs={[
                    "Better Batch ganó en nutrición y precio. Pero mucha gente espera que las galletas de proteína sepan peor. Los perfiles querían prueba de que esta todavía sabe como una galleta de verdad.",
                    "Así que el lanzamiento debería encabezar con sabor, luego nutrición. Muestras gratis y una promesa de sabor clara en el paquete harán más que otra afirmación de salud.",
                ]}
                aside={
                    <>
                        <div className="cs-photo cs-photo--11">
                            <Image
                                className="cs-photo__img"
                                src="/assets/imgs/pages/case-studies/cookie-launch-denver-boise/taste.jpg"
                                alt="Una galleta suave horneada partida a la mitad"
                                width={864}
                                height={864}
                            />
                        </div>
                        <div className="cs-box">
                            <div className="cs-box__label text-uppercase">Debe Probar</div>
                            <h3 className="cs-box__title">Todavía sabe como una galleta de verdad.</h3>
                            <p className="cs-box__body mb-0">
                                Muestras gratis y una promesa de sabor clara en el paquete harán más para superar el supuesto de sabor de la galleta de proteína que otra afirmación de salud.
                            </p>
                        </div>
                    </>
                }
            />

            <AnswerBand
                locale="es"
                heading={
                    <>
                        Lanza primero el paquete de supermercado. <br />
                        Encabeza con sabor, luego nutrición.
                    </>
                }
                paragraphs={[
                    "La caja de entrega fue la idea más emocionante en la sala. El paquete de supermercado es el que los compradores realmente eligieron. Lanza primero Better Batch; la caja de entrega puede seguir después, una vez que la marca tenga una audiencia.",
                    "La siguiente pregunta es el precio. Cerca de 9 de cada 10 perfiles dijo que $7.99 valía la pena, lo que deja espacio para un estudio de precios dedicado que pruebe cuánto más puede moverse ese número antes del lanzamiento.",
                ]}
                verdicts={[
                    { label: "Lanzamiento", title: "Better Batch primero.", body: "72% la eligió (rango probable: 64-79%), 62% la compraría, y cerca de 9 de cada 10 dijo que valía el precio." },
                    { label: "Mensaje", title: "Sabor primero, nutrición segundo.", body: "La proteína y el bajo azúcar vendieron la idea. El sabor es la afirmación que todavía necesita prueba." },
                    { label: "Esperar", title: "Mantén en pausa la caja de entrega.", body: "Se sintió como lo más novedoso, pero solo cerca de 1 de cada 3 la compraría a $18 por cuatro galletas." },
                    { label: "Próximo Estudio", title: "Prueba el precio.", body: "Ver cuánto más arriba de $7.99 puede llegar el precio antes del lanzamiento." },
                ]}
            />

            <MoreStudies
                locale="es"
                prev={{ href: "/es/case-studies/concept-testing-card-dial-rewards", tag: "Prueba de Concepto · Fintech", title: "La brecha de confianza de Card Dial" }}
                next={{ href: "/es/case-studies/concept-testing-telehealth-membership-houston-nashville", tag: "Prueba de Concepto · Membresía de Salud", title: "El plan de telesalud de un solo pago" }}
            />
        </Layout>
    );
}
