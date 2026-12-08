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
    title: "A los padres les gustaron ambos planes de telesalud. La mayoría solo pagaría por uno. | Fisga",
    description: "Al 90% le gustó el plan para una persona. Solo el 13% pagaría por él.",
    alternates: {
        canonical: "https://www.fisga.co/es/case-studies/concept-testing-telehealth-membership-houston-nashville",
        languages: {
            en: "https://www.fisga.co/case-studies/concept-testing-telehealth-membership-houston-nashville",
            es: "https://www.fisga.co/es/case-studies/concept-testing-telehealth-membership-houston-nashville",
        },
    },
};

export default function TelehealthMembershipCaseStudyEs() {
    return (
        <Layout headerStyle={7} footerStyle={7} headerProps={{ forceLogo: "white" }} locale="es" altHref="/case-studies/concept-testing-telehealth-membership-houston-nashville" breadcrumbs={caseStudyBreadcrumbs("es", "/es/case-studies/concept-testing-telehealth-membership-houston-nashville")}>
            <CaseStudyHero
                locale="es"
                category="Prueba de Concepto &middot; Membresía de Salud"
                date="19 de octubre de 2026"
                headline={
                    <>
                        A los padres les gustaron ambos planes. <br />
                        La mayoría solo pagaría por uno.
                    </>
                }
                dek="Dos planes mensuales de telesalud, probados con padres en dos ciudades. Ambos planes tuvieron buenas reacciones. Pero cuando preguntamos quién realmente pagaría, la respuesta fue clara."
                image={{
                    src: "/assets/imgs/pages/case-studies/telehealth-membership-houston-nashville/hero.jpg",
                    alt: "Un padre de noche sosteniendo un teléfono con un niño dormido a su lado",
                    width: 1344,
                    height: 768,
                }}
            />

            <SummaryBar
                locale="es"
                date="19 de octubre de 2026"
                category="Prueba de Concepto &middot; Membresía de Salud"
                text="Fisga probó dos membresías de telesalud con padres en Houston y Nashville. Un plan para una persona con visitas presenciales a la clínica gustó al 90% de los perfiles (rango probable 84%-94%), pero solo el 13% (8%-18%) dijo que pagaría por él. Un plan familiar ganó 91% a 8%, con un rango probable de 86%-94%, y el 82% (76%-88%) dijo que lo compraría. Houston resultó ser la mejor ciudad para empezar. Nuestra recomendación: lanzar Family Unlimited en Houston primero, en inglés y español, y dejar muy claro qué incluye el plan."
            />

            <TwoColSection
                eyebrow="Las Dos Ideas"
                bg="alt"
                heading="Dos planes, probados con los mismos padres."
                paragraphs={[
                    "Una membresía de telesalud depende de un momento: cuando un padre decide si la cuota mensual vale la pena. Que un plan guste es fácil. Pagarlo cada mes es más difícil. Así que Fisga mostró ambos planes al mismo grupo de perfiles de padres en Houston y Nashville, y preguntó cuál plan elegirían, si pagarían por él, y si valía el dinero.",
                ]}
                aside={
                    <>
                        <InfoBoxes
                            boxes={[
                                {
                                    label: "La Decisión",
                                    title: "¿Qué plan debería lanzarse, y en qué ciudad primero?",
                                    body: "Esto decide el producto, el precio, y la primera ciudad, antes de que entre dinero en clínicas, médicos, o anuncios.",
                                },
                                {
                                    label: "Lo Que Estaba en Juego",
                                    title: "Lanzar un plan que a la gente le gusta pero no pagaría cada mes.",
                                    body: "Un pago mensual es un compromiso real. Un plan que gusta pero no se paga se estanca poco después del lanzamiento.",
                                },
                            ]}
                        />
                        <div className="mt-4">
                            <ConceptPhotos
                                items={[
                                    { src: "/assets/imgs/pages/case-studies/telehealth-membership-houston-nashville/family-unlimited.jpg", alt: "Family Unlimited: un padre usando una aplicación de telesalud con niños cerca", width: 1184, height: 864, label: "Idea A · Family Unlimited" },
                                    { src: "/assets/imgs/pages/case-studies/telehealth-membership-houston-nashville/solo-clinic.jpg", alt: "Solo + Clinic: una visita presencial a la clínica", width: 1184, height: 864, label: "Idea B · Solo + Clinic" },
                                ]}
                            />
                            <InfoBoxes
                                layout="row"
                                boxes={[
                                    { label: "Idea A", title: "Family Unlimited", body: "Una membresía mensual que cubre a toda la familia." },
                                    { label: "Idea B", title: "Solo + Clinic", body: "Un plan para una persona que también incluye visitas presenciales a la clínica." },
                                ]}
                            />
                        </div>
                    </>
                }
            />

            <div className="bg-neutral-0 pt-120 pb-100">
                <div className="container-2200 px-lg-5 px-3">
                    <p className="cs-eyebrow text-uppercase mb-4">Cómo Trabajó Fisga</p>
                    <ProcessSteps
                        steps={[
                            { num: "01", name: "El brief", detail: "Figgy preguntó sobre la decisión, las dos ideas, y para quién eran, en una charla corta. Eso se convirtió en el brief del estudio." },
                            { num: "02", name: "Construyendo los perfiles", detail: "Fisga construyó 173 perfiles a partir de datos federales sobre Houston y Nashville: quién vive ahí, qué gana, y cómo gasta." },
                            { num: "03", name: "Puntuando ambas ideas", detail: "Cada perfil vio ambas ideas. Cada resultado se calcula y se muestra con un rango, para que puedas ver qué tan seguro es." },
                            { num: "04", name: "Los resultados", detail: "Los resultados llegaron en minutos: un resumen de una página y un informe completo." },
                        ]}
                    />
                </div>
            </div>

            <TwoColSection
                eyebrow="En Menos de una Hora"
                bg="light"
                heading="En menos de una hora, construido sobre datos federales."
                paragraphs={[
                    "El estudio tomó menos de una hora porque los datos ya estaban cargados, y el estudio comienza en cuanto se confirma el brief. Dos ciudades, dos planes, y una respuesta clara, sin semanas de encuestas.",
                ]}
                aside={
                    <div className="cs-box">
                        <div className="cs-box__label text-uppercase">De dónde vienen los números</div>
                        <h3 className="cs-box__title">Construido sobre datos federales.</h3>
                        <p className="cs-box__body mb-3">
                            Cada ciudad en este estudio se construyó a partir de datos federales sobre quién vive ahí, qué gana, y cómo gasta. Cada número en esta página fue calculado, y cada uno viene con un rango probable.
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
                        A los padres les gustó el plan individual. <br />
                        Pocos pagarían por él.
                    </>
                }
                paragraphs={[
                    "El resultado fue claro. El 91% eligió Family Unlimited, con un rango probable de 86% a 94%. Al 90% le gustó Solo + Clinic (84%-94%), pero solo el 13% (8%-18%) dijo que pagaría por él. Los padres querían un plan que cubriera a toda la familia, y este no lo hace.",
                    "Family Unlimited tiene un punto débil: la confianza. Al 98% le gustó (96%-100%), pero solo el 79% lo creyó por completo (73%-85%). El lanzamiento necesita mostrar exactamente qué incluye, sin sorpresas.",
                ]}
                aside={
                    <InfoBoxes
                        layout="row"
                        boxes={[
                            { label: "Eligió Family Unlimited", title: "91% (86-94%)", body: "Ganó por 83 puntos, con un rango probable de 74 a 91 puntos." },
                            { label: "Pagaría", title: "82% (76-88%)", body: "Solo el 13% (8-18%) pagaría por Solo + Clinic, aunque al 90% le gustó." },
                            { label: "Gustó vs. Creyó", title: "98% vs 79%", body: "Esta brecha es lo que el lanzamiento tiene que corregir." },
                        ]}
                    />
                }
            />

            <TwoColSection
                eyebrow="Cómo Puntuaron"
                bg="light"
                heading={
                    <>
                        Ambos planes tuvieron buenas reacciones. <br />
                        Solo uno valía la pena pagarlo.
                    </>
                }
                paragraphs={[
                    "Cada perfil calificó ambos planes. Ambos puntuaron alto en atractivo. La gran diferencia fue si los padres lo comprarían y si valía el dinero. La credibilidad y la relevancia solo se midieron para Family Unlimited; ambas puntuaron bien, pero la credibilidad es la que hay que vigilar.",
                ]}
                aside={
                    <BarList
                        title="Cómo puntuó cada idea"
                        rows={[
                            { label: "Lo compraría: Family Unlimited", value: "82% (76-88)", pct: 82, tone: "accent" },
                            { label: "Lo compraría: Solo + Clinic", value: "13% (8-18)", pct: 13, tone: "muted" },
                            { label: "Atractivo: Family Unlimited", value: "98% (96-100)", pct: 98, tone: "accent" },
                            { label: "Vale el dinero: Family Unlimited", value: "91% (87-95)", pct: 91, tone: "accent" },
                            { label: "Se siente diferente: Family Unlimited", value: "79% (73-85)", pct: 79, tone: "neutral" },
                            { label: "Creíble: Family Unlimited", value: "79% (73-85)", pct: 79, tone: "neutral" },
                        ]}
                    />
                }
            />

            <TwoColSection
                eyebrow="Dónde Lanzar"
                bg="alt"
                heading="Empezar en Houston, en inglés y español."
                paragraphs={[
                    "Family Unlimited ganó en ambas ciudades. Houston es el mercado más grande, con cerca de 3.4 veces más adultos que Nashville.",
                    "Cerca del 29% de las personas en Houston habla español en casa, comparado con cerca del 7% en Nashville. Un lanzamiento en Houston debería estar en inglés y español desde el primer día.",
                    "Estos son datos de cada ciudad tomados de datos federales, no respuestas de los perfiles.",
                ]}
                aside={
                    <BarList
                        title="Houston contra Nashville"
                        rows={[
                            { label: "Adultos, en millones: Houston", value: "5.4M", pct: 100, tone: "accent" },
                            { label: "Adultos, en millones: Nashville", value: "1.6M", pct: 30, tone: "neutral" },
                            { label: "Hablan español en casa: Houston", value: "~29%", pct: 29, tone: "accent" },
                            { label: "Hablan español en casa: Nashville", value: "~7%", pct: 7, tone: "muted" },
                        ]}
                    />
                }
            />

            <AnswerBand
                locale="es"
                heading={
                    <>
                        Lanza Family Unlimited en Houston primero. <br />
                        Corrige la confianza antes de la prueba de precio.
                    </>
                }
                paragraphs={[
                    "A los padres les gustaron ambos planes, pero solo uno vale para ellos un pago mensual. Lanza Family Unlimited, y no encabeces con Solo + Clinic.",
                    "La siguiente pregunta es el precio mensual. Eso necesita su propio estudio de precios, basado en los mismos datos federales y los mismos rangos de confianza.",
                ]}
                verdicts={[
                    { label: "Lanzamiento", title: "Family Unlimited.", body: "El 91% la eligió (86-94%) y el 82% pagaría por ella (76-88%)." },
                    { label: "Primera Ciudad", title: "Houston.", body: "Cerca de 3.4 veces más adultos que Nashville, y muchos hablantes de español." },
                    { label: "Corregir la Confianza", title: "Mostrar qué incluye.", body: "Al 98% le gustó, pero solo el 79% lo creyó (73-85%). Términos claros cierran esa brecha." },
                    { label: "Próximo Estudio", title: "Probar el precio.", body: "Encontrar el precio mensual que los padres seguirán pagando." },
                ]}
            />

            <MoreStudies
                locale="es"
                prev={{ href: "/es/case-studies/concept-testing-cookie-launch-denver-boise", tag: "Prueba de Concepto · Alimentos Empacados", title: "El veredicto del paquete de supermercado en Denver y Boise" }}
                next={{ href: "/es/case-studies/go-to-market-pricing-porsche-912", tag: "Estudio de Viabilidad · Automotriz Premium", title: "La decisión de precios de salida al mercado de Einstieg" }}
            />
        </Layout>
    );
}
