import Layout from "@/components/layout/Layout";
import { caseStudyBreadcrumbs } from "@/data/case-studies";
import CaseStudyHero from "@/components/sections/case-study/CaseStudyHero";
import SummaryBar from "@/components/sections/case-study/SummaryBar";
import TwoColSection from "@/components/sections/case-study/TwoColSection";
import ProcessSteps from "@/components/sections/case-study/ProcessSteps";
import InfoBoxes from "@/components/sections/case-study/InfoBoxes";
import VerbatimQuote from "@/components/sections/case-study/VerbatimQuote";
import BarList from "@/components/sections/case-study/BarList";
import ContentStudioPreview from "@/components/sections/case-study/ContentStudioPreview";
import AnswerBand from "@/components/sections/case-study/AnswerBand";
import MoreStudies from "@/components/sections/case-study/MoreStudies";

export const metadata = {
    title: "La categoría está estancada. La oportunidad es real. El riesgo de sabor es existencial. | Fisga",
    description: "Fieldstone Foods necesitaba un go/no-go sobre un producto refrigerado a base de plantas. Fisga encontró el segmento y el precio correctos.",
    alternates: {
        canonical: "https://www.fisga.co/es/case-studies/plant-based-verdant-foods-launch",
        languages: {
            en: "https://www.fisga.co/case-studies/plant-based-verdant-foods-launch",
            es: "https://www.fisga.co/es/case-studies/plant-based-verdant-foods-launch",
        },
    },
};

export default function FieldstoneFoodsCaseStudyEs() {
    return (
        <Layout headerStyle={7} footerStyle={7} headerProps={{ forceLogo: "white" }} locale="es" altHref="/case-studies/plant-based-verdant-foods-launch" breadcrumbs={caseStudyBreadcrumbs("es", "/es/case-studies/plant-based-verdant-foods-launch")}>
            <CaseStudyHero
                locale="es"
                category="Estudio de Viabilidad &middot; Lanzamiento a Base de Plantas"
                date="6 de junio de 2026"
                headline={
                    <>
                        La decisión no es si lo <br />
                        a base de plantas está creciendo. Es si <br />
                        puedes ganar el primer bocado.
                    </>
                }
                dek="Fieldstone Foods necesitaba un go/no-go sobre un lanzamiento refrigerado a base de plantas. El estudio de Fisga con 1,000 perfiles de consumidores encontró una respuesta clara, y el riesgo que todavía podía acabar con él."
                image={{
                    src: "/assets/imgs/pages/case-studies/plant-based-verdant-foods/hero.webp",
                    alt: "Producto a base de plantas de Fieldstone Foods, estudio de lanzamiento refrigerado",
                    width: 1200,
                    height: 896,
                }}
            />

            <SummaryBar
                locale="es"
                date="6 de junio de 2026"
                category="Estudio de Viabilidad &middot; Lanzamiento a Base de Plantas"
                text="Fieldstone Foods, una marca de proteína refrigerada vendida en más de 4,000 puertas minoristas, necesitaba un go/no-go sobre un lanzamiento a base de plantas en una categoría estancada. El estudio de Fisga con 1,000 perfiles de consumidores encontró 68.8%-74.8% de alta intención de compra, pero una tasa de prueba realista de 20%-35% de los hogares objetivo. El caso de lanzamiento descansa en quienes reducen su consumo de carne, un precio de $6.99, y la paridad de sabor, que el estudio marcó como el riesgo que podía hundirlo."
            />

            <TwoColSection
                eyebrow="La Marca"
                bg="alt"
                heading={
                    <>
                        No es la apuesta de una startup. <br />
                        Es el movimiento de una marca histórica hacia una categoría disputada.
                    </>
                }
                paragraphs={[
                    "Fieldstone Foods ha construido su reputación en proteína refrigerada, pavo, pollo, y proteínas en formato familiar, vendidas en más de 4,000 puertas minoristas. La marca es confiable, masiva, y probada en el anaquel. Lo a base de plantas es una adyacencia natural, pero no una ventaja natural.",
                    "La pregunta no era si Fieldstone podía hacer un producto a base de plantas. La pregunta era si una marca de proteína convencional podía entrar en una categoría estancada y bajo mucho escrutinio y realmente ganar. Y de ser así, cómo, y para quién.",
                ]}
                aside={
                    <>
                        <InfoBoxes
                            boxes={[
                                {
                                    label: "La Decisión",
                                    title: "Lanzamiento refrigerado a base de plantas en los próximos 6-12 meses, o esperar.",
                                    body: "Go/no-go con precios proyectados, segmentación objetivo, y una secuencia de mercado. Una decisión de compromiso de capital real con un reloj de categoría en marcha.",
                                },
                                {
                                    label: "Lo Que Estaba en Juego",
                                    title: "Una categoría estancada, competidores arraigados, y la apuesta de una marca de que la confianza reduce la barrera de prueba.",
                                    body: "Los líderes nacionales de la categoría a base de plantas definen el espacio. La única ventaja de Fieldstone es la confianza, y la confianza solo convierte si el sabor y el precio se sostienen.",
                                },
                            ]}
                        />
                        <div className="mt-4">
                            <VerbatimQuote quote="La marca que dominó la sección de carnes ahora quiere dominar la de alternativas a la carne. La pregunta es si son el mismo comprador." source="Análisis del estudio de Fisga" />
                        </div>
                    </>
                }
            />

            <div className="bg-neutral-0 pt-120 pb-100">
                <div className="container-2200 px-lg-5 px-3">
                    <p className="cs-eyebrow text-uppercase mb-4">Cómo Trabajó Fisga</p>
                    <ProcessSteps
                        steps={[
                            { num: "01", name: "Incorporación del brief", detail: "Fisga capturó la decisión de lanzamiento, el precio objetivo, las hipótesis de segmentos, y los mercados prioritarios a través de una conversación estructurada. Sin encuestas. Sin ida y vuelta." },
                            { num: "02", name: "Generación de panel federal", detail: "1,000 perfiles de consumidores en 13 segmentos de compradores, desde leales a lo a base de plantas hasta quienes reducen su consumo de carne y compradores convencionales escépticos, con base en datos federales." },
                            { num: "03", name: "Modelado basado en confianza", detail: "Rangos estadísticos en 3 segmentos primarios, 4 mercados de lanzamiento, y 6 escenarios de precios ($5.99-$9.99). Cada hallazgo expresado como un rango con un nivel de confianza declarado." },
                            { num: "04", name: "Activación de Content Studio", detail: "Los resultados convertidos en un brief de venta a minoristas, un marco de mensajería por segmento, y un documento de justificación de precios, todos con base en los mismos datos federales." },
                        ]}
                    />
                </div>
            </div>

            <TwoColSection
                eyebrow="Quince Minutos"
                bg="light"
                heading="Quince minutos. Un go/no-go para un mercado de nueve cifras."
                paragraphs={[
                    "El estudio se ejecutó en quince minutos. No porque Fisga haya tomado atajos, sino porque la infraestructura ya existía: el panel de consumidores, la base de datos, el modelo de precios, la taxonomía de segmentos. Estaba construida antes de que Fieldstone llegara.",
                    "Lo que a las firmas de investigación tradicionales les tomaba de seis a ocho semanas (reclutamiento de panel, diseño de cuestionario, trabajo de campo, análisis cruzado), Fisga lo comprimió en una sola corrida estructurada. La calidad del hallazgo es la misma. La espera no.",
                ]}
                aside={
                    <div className="cs-box">
                        <div className="cs-box__label text-uppercase">Cada hallazgo tiene una fuente</div>
                        <h3 className="cs-box__title">Datos reales. No adivinar.</h3>
                        <p className="cs-box__body mb-3">
                            La inteligencia de consumo de Fisga se basa en datos federales, no en adivinar. Cada perfil de consumidor se remonta a un conjunto de datos. Cada rango de precio está calibrado contra la economía real de los hogares. Cada segmento refleja comportamiento de compra observado.
                        </p>
                        <div className="d-flex flex-wrap gap-2">
                            {["Datos de Hogares", "Datos Laborales", "Datos Económicos", "Señales de Búsqueda", "Datos de Salud", "Datos de Encuestas Sociales"].map((tag) => (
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
                        68% dijo que sí. <br />
                        Pero la categoría está estancada. <br />
                        Y el sabor podría acabar con todo.
                    </>
                }
                paragraphs={[
                    "La intención de compra declarada a nivel nacional quedó en 3.67-3.76 de 5, con 68.8%-74.8% del panel en alta intención. Esa es una señal de concepto fuerte. Pero el hallazgo de Fisga fue más sutil: el entusiasmo era condicional. No \"quiero esto\", sino \"quiero esto, si de verdad sabe bien, si el precio es justo, y si puedo confiar en la etiqueta\".",
                    "Quienes reducen su consumo de carne y los compradores actuales de productos a base de plantas fueron los encuestados más fuertes. Los compradores convencionales escépticos fueron en gran medida inamovibles. La tasa de conversión realista de intención declarada a prueba real: 20%-35% de los hogares objetivo, no 68%. La diferencia es exactamente lo que un estudio de Fisga está diseñado para revelar.",
                ]}
                aside={
                    <>
                        <InfoBoxes
                            layout="row"
                            boxes={[
                                { label: "Participación de Alta Intención", title: "68.8%-74.8%", body: "Participación del panel en alta intención de compra, puntuación promedio de 3.67-3.76 de 5." },
                                { label: "Principal Barrera: Precio", title: "~21%", body: "Participación que cita el precio como el mayor obstáculo individual para la conversión." },
                                { label: "Necesita Prueba", title: "~37%", body: "Participación que requiere prueba sobre ingredientes, salud, o nutrición antes de probar el producto." },
                            ]}
                        />
                        <div className="mt-4">
                            <VerbatimQuote quote="Lo probaría. Pero necesito que de verdad sepa a carne, no a experimento científico. Ese es todo el juego." source="Reductor de consumo de carne, Texas" />
                            <VerbatimQuote quote="Ya compro productos a base de plantas ocasionalmente. Si Fieldstone es más limpio, tiene el precio correcto, y está en mi anaquel habitual, me cambiaría." source="Comprador ocasional de productos a base de plantas, Houston" />
                        </div>
                    </>
                }
            />

            <div className="bg-neutral-50 pt-120 pb-120">
                <div className="container-2200 px-lg-5 px-3">
                    <p className="cs-eyebrow text-uppercase mb-4">Los Tres Segmentos</p>
                    <h2 className="cs-section__heading mb-32" style={{ maxWidth: 760 }}>
                        Fisga encontró trece segmentos. Tres determinan el lanzamiento.
                    </h2>
                    <p className="cs-body-text" style={{ maxWidth: 700 }}>
                        El panel produjo 13 perfiles de comprador distintos. Pero para la decisión de lanzamiento de Fieldstone, tres segmentos definen toda la estrategia, porque tienen condiciones de compra, economía de conversión, y valor estratégico fundamentalmente diferentes.
                    </p>
                    <div className="mt-4">
                        <InfoBoxes
                            layout="row"
                            boxes={[
                                { label: "Segmento 01 · Objetivo Primario", title: "Reductores de Consumo de Carne", body: "Hogares motivados por la salud y enfocados en alimentar a la familia que ya rotan entre proteínas magras. Propensión a probar 25%-40%, potencial de repetición 15%-25%. Convierte con paridad de sabor, precio justo, y uso habitual en comidas." },
                                { label: "Segmento 02 · Credibilidad", title: "Compradores Actuales de Productos a Base de Plantas", body: "Compradores semanales o regulares de productos a base de plantas que marcan los estándares de la categoría. Propensión a probar 55%-75%, potencial de repetición 25%-45%. Mayor probabilidad de prueba, pero el más difícil de retener sin una ventaja clara sobre los líderes de categoría." },
                                { label: "Segmento 03 · Aplazar", title: "Compradores Convencionales Escépticos", body: "Hogares que priorizan la carne, abiertos a lo a base de plantas solo bajo un incentivo fuerte. Propensión a probar 5%-15%, potencial de repetición 3%-8%. El grupo teórico más grande con la peor economía a corto plazo." },
                            ]}
                        />
                    </div>
                    <p className="cs-body-text mt-4 mb-0" style={{ maxWidth: 720 }}>
                        Dos riesgos pueden acabar con este lanzamiento: el fracaso de sabor y la repetición débil. Fieldstone debería condicionar la expansión a ambos, y tratar todo lo demás como riesgo de ejecución.
                    </p>
                </div>
            </div>

            <TwoColSection
                eyebrow="La Realidad de los Precios"
                bg="light"
                heading={
                    <>
                        El panel dijo $6.99. <br />
                        El punto de quiebre vive en $8.99.
                    </>
                }
                paragraphs={[
                    "El precio es la mayor barrera individual, citada por cerca de uno de cada cinco encuestados como el principal obstáculo. El panel ancla la disposición a pagar alrededor de $6-$10, con la banda de lanzamiento confiable centrada en $6.99-$7.49 para hamburguesas y $5.99-$6.49 para 1 lb de molido.",
                    "Los líderes nacionales de la categoría a base de plantas definen el conjunto de referencia para la mayoría de los encuestados anclados al precio. Por encima de $8.99 para hamburguesas, la prueba masiva cae fuertemente, no porque los consumidores no puedan pagarlo, sino porque el producto cruza de \"vale la pena probar\" a \"hay que comprobarlo primero\".",
                    "La recomendación: entrar con una ligera ventaja de valor sobre los competidores, y luego ganar poder de precio a través de la repetición. La profundidad promocional debería planearse pero con tiempo limitado: la economía se rompe bajo dependencia permanente de promociones.",
                ]}
                aside={
                    <BarList
                        title="Arquitectura de precio de lanzamiento: panel nacional"
                        rows={[
                            { label: "1 lb molido: precio de lanzamiento recomendado", value: "$5.99-$6.49", pct: 62, tone: "accent" },
                            { label: "Hamburguesas: óptimo para supermercado masivo", value: "$6.99-$7.49", pct: 75, tone: "accent" },
                            { label: "Techo de canal premium", value: "$7.99", pct: 82, tone: "neutral" },
                            { label: "Punto de quiebre de precio: la prueba cae fuertemente por encima de aquí", value: "$8.99+", pct: 90, tone: "muted" },
                        ]}
                    />
                }
            />

            <TwoColSection
                eyebrow="Secuencia de Lanzamiento"
                bg="alt"
                heading={
                    <>
                        Cuatro mercados puntuados. <br />
                        Uno debe ir primero. Uno debe esperar.
                    </>
                }
                paragraphs={[
                    "Fisga puntuó cada mercado de lanzamiento en ajuste de segmento, infraestructura minorista, intensidad competitiva, y la huella de distribución existente de Fieldstone. La puntuación produjo una secuencia de lanzamiento clara, no una recomendación de cartera.",
                    "Texas devolvió la puntuación más alta con 7.6 de 10, impulsada por una fuerte densidad de reductores de consumo de carne, infraestructura minorista establecida, distribución existente de Fieldstone, y una cultura alimentaria cercana a la carne que reduce el escepticismo del producto. California y el Pacífico Noroeste siguen, con mayor credibilidad a base de plantas pero mayor arraigo de competidores.",
                ]}
                aside={
                    <BarList
                        title="Puntuaciones de mercado"
                        rows={[
                            { label: "Texas", value: "7.6/10", pct: 76, tone: "accent" },
                            { label: "California / Washington", value: "6.6/10", pct: 66, tone: "neutral" },
                            { label: "NY / IL / CO urbano", value: "6.4/10", pct: 64, tone: "neutral" },
                            { label: "Lanzamiento nacional (tras probar el modelo)", value: "6.5/10", pct: 65, tone: "muted" },
                        ]}
                    />
                }
            />

            <div className="bg-neutral-0 pt-100 pb-120">
                <div className="container-2200 px-lg-5 px-3">
                    <InfoBoxes
                        layout="row"
                        boxes={[
                            { label: "Proyección Año 1: Texas Primero", title: "$4M-$17M en ingresos del mercado objetivo disponible.", body: "60K-180K hogares atendibles en la conversión más probable. La tasa de repetición es la puerta financiera: 30%-40% de quienes prueban deben volver a comprar para que la economía funcione a escala." },
                            { label: "Estimado de Costo de Adquisición", title: "$12-$25 por hogar adquirido.", body: "En un lanzamiento regional disciplinado; sube a $25-$40 en un impulso nacional amplio. El muestreo en tienda es el canal de adquisición más eficiente en esta categoría." },
                            { label: "El Umbral de Repetición", title: "Detener la expansión por debajo de un tercio de repetición.", body: "Fieldstone debería condicionar la expansión si la repetición cae por debajo de aproximadamente un tercio de quienes prueban a los 90 días." },
                        ]}
                    />
                </div>
            </div>

            <TwoColSection
                eyebrow="Content Studio"
                bg="dark"
                heading="Hallazgos del estudio. Convertidos en los documentos que realmente necesitas."
                paragraphs={[
                    "Los mismos datos federales que produjeron los hallazgos de segmentos y la arquitectura de precios también impulsan Content Studio. Los resultados se convierten en briefs de venta a minoristas, marcos de mensajería por segmento, y documentos de justificación de precios, listos para entregar, no resúmenes direccionales.",
                    "Cada documento se remonta a las mismas fuentes con base que el estudio mismo. No hay brecha entre la investigación y el documento; son el mismo argumento, en dos formatos distintos.",
                ]}
                aside={
                    <ContentStudioPreview
                        title="Fisga Content Studio: Fieldstone Foods - Brief para Minoristas"
                        docType="Brief de venta a minoristas"
                        docTitle="Por qué el anaquel de carne refrigerada necesita una marca de proteína confiable en lo a base de plantas, y qué aporta Fieldstone a la conversación."
                        docBody={"El comprador que ambos buscamos ya está en tu sección de proteína refrigerada. Compra tu pavo. Compra tu pollo. Dentro de noventa días, estará viendo alternativas a base de plantas, porque un médico lo recomendó, un familiar lo pidió, o simplemente quiere una comida familiar con menos carne. En este momento, ese momento de anaquel pertenece a los líderes de categoría. Fieldstone cambia eso, no superando en innovación a los especialistas, sino siendo la marca en la que estos compradores ya confían, en un formato que ya conocen."}
                        tags={["Con base en datos federales", "n=1,000 perfiles", "13 segmentos", "Fisga Viabilidad - Mayo 2026"]}
                    />
                }
            />

            <div className="bg-neutral-50 pt-120 pb-120">
                <div className="container-2200 px-lg-5 px-3">
                    <p className="cs-eyebrow text-uppercase mb-4">Validación Independiente</p>
                    <h2 className="cs-section__heading mb-32" style={{ maxWidth: 760 }}>
                        Hicimos este estudio. Luego lo verificamos contra el registro público.
                    </h2>
                    <p className="cs-body-text" style={{ maxWidth: 760 }}>
                        Una de las preguntas más importantes que puede responder un estudio de panel de consumidores no es solo qué dicen los datos. Es si se puede confiar en los datos. Después de completar el estudio de viabilidad de Fieldstone, Fisga cruzó sus hallazgos centrales contra conjuntos de datos de la industria publicados de forma independiente que cubren compras en la categoría a base de plantas, desempeño de escáner minorista, y comportamiento de compra de proteínas.
                    </p>
                    <div className="mt-4">
                        <InfoBoxes
                            layout="row"
                            boxes={[
                                { label: "Hallazgo 01 · Intención de Compra", title: "Fisga: 68.8%-74.8% de alta intención", body: "Los datos publicados de la industria muestran que aproximadamente un tercio de los hogares de EE. UU. compró carne a base de plantas en el último año, con la intención concentrada en hogares ya involucrados, consistente con el rango filtrado por segmento de Fisga." },
                                { label: "Hallazgo 02 · Sensibilidad al Precio", title: "Fisga: punto de quiebre cerca de $8.99", body: "Los datos de escáner minorista publicados muestran una velocidad de categoría que disminuye por encima de un punto de precio similar, alineado estrechamente con el punto de quiebre observado por Fisga y la banda de lanzamiento recomendada." },
                                { label: "Hallazgo 03 · Comportamiento de Segmento", title: "Fisga: los reductores de consumo de carne lideran", body: "Los datos publicados de la industria atribuyen la mayor participación del volumen de categoría a hogares que ya intentan comer menos carne, reflejando la jerarquía de segmentos de Fisga." },
                            ]}
                        />
                    </div>
                    <p className="cs-body-text mt-4 mb-0" style={{ maxWidth: 760 }}>
                        La alineación entre el panel de consumidores de Fisga y los datos publicados de la industria valida las conclusiones centrales del estudio, mientras ofrece una precisión a nivel de segmento que los datos agregados por sí solos no pueden.
                    </p>
                </div>
            </div>

            <AnswerBand
                locale="es"
                heading={
                    <>
                        GO: confianza media. Texas primero, reductores de consumo de carne primero. <br />
                        Comprueba la repetición antes de escalar, o no escales en absoluto.
                    </>
                }
                paragraphs={[
                    "El estudio de Fisga encontró suficiente señal para lanzar. No suficiente para apostar toda la empresa, pero suficiente para construir una prueba regional enfocada con puertas de expansión claras. La categoría está estancada, los competidores están arraigados, y el riesgo de un mal primer bocado es existencial. Pero la oportunidad de que una marca de proteína masiva y confiable convierta a reductores de consumo de carne motivados por la salud es real.",
                ]}
                verdicts={[
                    { label: "Decisión de Canal", title: "Supermercado masivo de Texas primero, más una bandera regional adicional.", body: "Propósito: comprobar la conversión masiva de reductores de consumo de carne antes de invertir en credibilidad de canal premium. La colocación refrigerada no es negociable; esto no es un SKU de congelador." },
                    { label: "Decisión de Segmento", title: "Reductores de consumo de carne como primario. Compradores actuales de productos a base de plantas como secundario.", body: "No apuntar a compradores convencionales escépticos en los primeros 12 meses. El mensaje debería hablar de comidas familiares y proteína confiable, no de posicionamiento ambiental." },
                    { label: "Decisión de Precio", title: "$5.99-$6.49 molido. $6.99-$7.49 hamburguesas. Por debajo del punto de quiebre de precio.", body: "Muestreo agresivo y cupones para compradores limitados por el precio, con una fecha definida de salida de la promoción; la dependencia de promociones al mes seis es una señal de falla, no una estrategia de canal." },
                    { label: "La Puerta", title: "Puntos de control a los 30/60/90/180 días antes de cualquier decisión de expansión.", body: "30 días: llega la distribución. 60 días: 25%-35% de repetición de quienes prueban. 90 días: el molido supera a las hamburguesas en velocidad. 180 días: la repetición se estabiliza por encima de un tercio de quienes prueban." },
                ]}
            />

            <MoreStudies
                locale="es"
                prev={{ href: "/es/case-studies/go-to-market-pricing-porsche-912", tag: "Estudio de Viabilidad · Automotriz Premium", title: "La decisión de precios de salida al mercado de Einstieg" }}
                next={{ href: "/es/case-studies/concept-testing-nhmu-traveling-exhibition", tag: "Prueba de Concepto · Institución Cultural", title: "La elección de exhibición destacada de Meridian Science Center" }}
            />
        </Layout>
    );
}
