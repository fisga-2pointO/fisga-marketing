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
    title: "El canal correcto. El precio correcto. Solo minutos. | Fisga",
    description: "Einstieg llegó a Fisga con un producto perfecto y una decisión de salida al mercado que no podían darse el lujo de equivocar.",
    alternates: {
        canonical: "https://www.fisga.co/es/case-studies/go-to-market-pricing-porsche-912",
        languages: {
            en: "https://www.fisga.co/case-studies/go-to-market-pricing-porsche-912",
            es: "https://www.fisga.co/es/case-studies/go-to-market-pricing-porsche-912",
        },
    },
};

export default function EinstiegCaseStudyEs() {
    return (
        <Layout headerStyle={7} footerStyle={7} headerProps={{ forceLogo: "white" }} locale="es" altHref="/case-studies/go-to-market-pricing-porsche-912" breadcrumbs={caseStudyBreadcrumbs("es", "/es/case-studies/go-to-market-pricing-porsche-912")}>
            <CaseStudyHero
                locale="es"
                category="Inteligencia de Decisión &middot; Estudio de Viabilidad &middot; Automotriz"
                date="6 de junio de 2026"
                headline={
                    <>
                        Toda decisión difícil te lleva al mismo lugar. <br />
                        Einstieg encontró el suyo.
                    </>
                }
                dek="Un fundador llegó a Fisga con un auto perfecto y una decisión de salida al mercado que no podía darse el lujo de equivocar. Minutos después, Fisga tenía la respuesta."
                image={{
                    src: "/assets/imgs/pages/case-studies/porsche-912/hero.webp",
                    alt: "El auto restaurado de Einstieg, estudio de viabilidad de salida al mercado",
                    width: 1200,
                    height: 896,
                }}
            />

            <SummaryBar
                locale="es"
                date="6 de junio de 2026"
                category="Estudio de Viabilidad &middot; Automotriz"
                text="Einstieg restaura Porsche 912 para compradores primerizos de autos clásicos y tenía que elegir entre co-venta regional a través de talleres especializados y una campaña nacional directa. Fisga construyó 4,000 perfiles de consumidores en cuatro mercados y devolvió una respuesta en minutos. La co-venta regional ganó, porque el 85% del panel trató una prueba de manejo en persona como condición de compra, y el techo de precio cómodo quedó entre $70,700 y $73,400 en lugar de los $85,000 planeados."
            />

            <TwoColSection
                eyebrow="El Cliente"
                bg="alt"
                heading={
                    <>
                        No es un auto de coleccionista. <br />
                        Es el auto de un primerizo. <br />
                        Esa era toda la idea.
                    </>
                }
                paragraphs={[
                    "Einstieg restaura Porsche 912, el punto de entrada enfriado por aire y de cuatro cilindros planos a la línea. Lo suficientemente simple para trabajarlo tú mismo. Lo suficientemente honesto para confiar en él. El 912 no es el Porsche más potente. Es el más accesible, que es precisamente por qué Einstieg lo eligió.",
                    "Su comprador no es un coleccionista con un garaje climatizado. Su comprador ha querido un Porsche por quince años, se ha convencido de no hacerlo una docena de veces, y necesita una cosa específica para finalmente cruzar el umbral: un auto que pueda entender, un precio que se sienta como permiso, y alguien respaldando ambos.",
                    "Einstieg significa punto de entrada en alemán. El nombre no fue casualidad. Era toda la estrategia de marca en una palabra, y preparó la decisión que los trajo a Fisga.",
                ]}
                aside={
                    <>
                        <InfoBoxes
                            boxes={[
                                {
                                    label: "La Decisión",
                                    title: "¿Co-venta regional a través de talleres especializados, o marketing nacional directo en los 15 estados principales?",
                                    body: "La respuesta determinaría la ganancia bruta por auto, el costo de adquisición de clientes, las tasas de cierre, y si la promesa central de la marca (práctica, confiable, accesible localmente) podía sobrevivir al canal por el que se vendía.",
                                },
                                {
                                    label: "Lo Que Estaba en Juego",
                                    title: "Un precio implícito de $85K que el mercado no había confirmado.",
                                    body: "El precio objetivo de Einstieg era $85,000. Su instinto decía ir nacional. La pregunta era si el mercado estaba de acuerdo, y si el comprador para el que estaban construyendo realmente cerraría a ese número a través de un canal digital directo.",
                                },
                            ]}
                        />
                        <div className="mt-4">
                            <VerbatimQuote quote="Antes de poder ayudar a alguien a dar su primer paso hacia un Porsche, teníamos que descubrir dónde posicionarnos." source="Einstieg, fundador" />
                        </div>
                    </>
                }
            />

            <div className="bg-neutral-0 pt-120 pb-100">
                <div className="container-2200 px-lg-5 px-3">
                    <p className="cs-eyebrow text-uppercase mb-4">Cómo Trabajó Fisga</p>
                    <ProcessSteps
                        steps={[
                            { num: "01", name: "Incorporación del brief", detail: "Figgy capturó la pregunta de decisión, los mercados objetivo, y el contexto del comprador a través de una conversación estructurada. Sin diseño de encuestas. Sin equipo de investigación. Un solo brief." },
                            { num: "02", name: "Generación de panel federal", detail: "4,000 perfiles de consumidores construidos a partir de datos demográficos, de gasto y económicos federales, con base en Houston, Dallas, Miami, y Salt Lake City." },
                            { num: "03", name: "Modelado basado en confianza", detail: "Rangos estadísticos en 12 segmentos de compradores, 4 mercados, y 6 escenarios de precios. Cada hallazgo expresado como un rango, no un número único, para que sepas cuánto confiar en él." },
                            { num: "04", name: "Activación de Content Studio", detail: "Los resultados del estudio convertidos en documentos listos para implementar: un brief de socios para talleres especializados, un marco de mensajería por segmento, y un documento de justificación de precios, generados del mismo conjunto de datos con base." },
                        ]}
                    />
                </div>
            </div>

            <TwoColSection
                eyebrow="Apenas Minutos"
                bg="light"
                heading="Apenas minutos. Datos federales. Sin adivinar."
                paragraphs={[
                    "El estudio se ejecutó en minutos. No porque Fisga haya tomado atajos, sino porque la infraestructura ya está construida. Los datos federales están precargados. El modelado corre en el momento en que se confirma el brief.",
                    "Lo que a las firmas de investigación tradicionales les tomaba de seis a ocho semanas (reclutamiento de panel, diseño de cuestionario, trabajo de campo, análisis, informes) Fisga lo produce a partir de un brief estructurado y un conjunto de datos conectado. La diferencia no es velocidad por sí misma. Es velocidad que preserva las ventanas de decisión. Einstieg no esperó a que las condiciones del mercado cambiaran antes de saber en qué dirección moverse.",
                ]}
                aside={
                    <div className="cs-box">
                        <div className="cs-box__label text-uppercase">Cada hallazgo tiene una fuente</div>
                        <h3 className="cs-box__title">Datos reales. No adivinar.</h3>
                        <p className="cs-box__body mb-3">
                            La inteligencia de consumo de Fisga se basa en datos federales. Cada hallazgo se remonta a un conjunto de datos. Cada número tiene una fuente. Cada afirmación es auditable.
                        </p>
                        <div className="d-flex flex-wrap gap-2">
                            {["Datos de Hogares", "Datos Laborales", "Datos Económicos", "Señales de Búsqueda", "Datos de Salud", "Datos de Gasto"].map((tag) => (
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
                        La demanda era real. <br />
                        El canal estaba equivocado. <br />
                        Y el precio estaba por encima del punto de quiebre.
                    </>
                }
                paragraphs={[
                    "La intención de compra quedó en 3.45-3.51 de 5, con 56-59% del panel en alta intención. En la superficie, alentador. Debajo, el estudio encontró algo que cambió toda la lógica de salida al mercado.",
                    "Cada punto de alta intención era condicional. No “quiero esto”. Sino “quiero esto, si puedo verlo, manejarlo, que alguien de mi confianza lo inspeccione, y sentir la certeza de que no estoy cometiendo un error de $75,000”. Eso no es escepticismo. Es la psicología completamente racional de un comprador primerizo cruzando un umbral.",
                    "Una campaña nacional directa (redes sociales, medios digitales, alcance de embudo superior) genera leads que llegan a esa condición y no encuentran a nadie ahí para cumplirla. Sin prueba de manejo. Sin mecánico local. Sin especialista con una reputación en juego. Los leads navegan. Admiran. Se van.",
                    "El modelo de co-venta regional (inventario alojado en talleres especializados Porsche de confianza, pruebas de manejo locales, inspección de terceros) no es solo un mejor canal. Es el único canal donde la compra realmente se cierra para el comprador que Einstieg está construyendo.",
                ]}
                aside={
                    <>
                        <InfoBoxes
                            layout="row"
                            boxes={[
                                { label: "Necesita Prueba", title: "92%", body: "Documentación completa e inspección de terceros requerida. No negociable para compradores primerizos." },
                                { label: "Necesita Prueba de Manejo", title: "85%", body: "La prueba de manejo en persona es una condición de compra, no una preferencia." },
                                { label: "Principal Barrera", title: "18%", body: "La falta de acceso local es la razón más grande por la que los compradores calificados no cierran." },
                            ]}
                        />
                        <div className="mt-4">
                            <VerbatimQuote quote="Lo he querido por años. Pero nunca he comprado un auto clásico antes. Si no puedo manejarlo y que alguien de mi confianza lo revise, no lo voy a hacer." source="Usuario intensivo, Houston, ingreso de $150K o más" />
                            <VerbatimQuote quote="La idea es perfecta para mí. No hay mundo en el que yo transfiera $75K por algo que solo he visto en línea." source="Leal a la marca, Miami" />
                        </div>
                    </>
                }
            />

            <TwoColSection
                eyebrow="Los Doce Segmentos"
                bg="light"
                heading="Fisga no solo te muestra quién está interesado. Te muestra quién realmente comprará."
                paragraphs={[
                    "El panel produjo 12 segmentos de compradores distintos en los cuatro mercados. Para una marca posicionada alrededor del comprador primerizo, el resultado crítico no eran las puntuaciones de intención bruta: era la disposición para cruzar el umbral. Entusiasmo sin medios es ruido. Medios sin confianza es un lead muerto. El estudio separó los tres.",
                    "Los cuatro segmentos objetivo de lanzamiento comparten un rasgo: ya están activos en la categoría. Siguen mercados de autos clásicos. Saben cómo suena un cuatro cilindros plano. No están descubriendo el mundo Porsche a través de Einstieg: finalmente están encontrando una puerta por la que pueden entrar. Eso es un comprador fundamentalmente diferente a un entusiasta a quien le gusta la estética, y exige un canal fundamentalmente diferente para llegar a ellos.",
                ]}
            />

            <TwoColSection
                eyebrow="La Realidad de los Precios"
                bg="alt"
                heading={
                    <>
                        El instinto decía $85K. <br />
                        El panel dijo $73K, <br />
                        y explicó exactamente por qué.
                    </>
                }
                paragraphs={[
                    "El precio objetivo implícito de Einstieg era $85,000. El techo cómodo del panel fue $70,700-$73,400. La disposición máxima a pagar llegó a $78,300-$81,300, pero solo bajo las condiciones correctas: documentación completa, prueba de manejo en persona, y un socio de confianza respaldando el auto.",
                    "Esta no es una historia sobre un mercado que no puede pagar el auto. Es una historia sobre un comprador primerizo que necesita que el precio se sienta proporcional a la confianza que se le está pidiendo. A $85K sin prueba y acceso local, se van. A $71K con un expediente certificado y una prueba de manejo en un taller especializado, firman.",
                    "El estudio también reveló una división geográfica que cambió por completo la secuencia de mercado. Florida es la excepción. Los compradores de Florida mostraron un techo cómodo cerca de $90,900 y una tolerancia máxima de $104,100, el único mercado en el panel donde el precio de $85K puede funcionar sin reajustarlo, para la unidad correcta. Texas, en cambio, tiene un techo cómodo a nivel estatal de solo $59,600. Misma lógica de canal. Arquitectura de precios completamente diferente.",
                    "Sin Fisga, Einstieg habría lanzado a $85K a nivel nacional. El panel les dijo exactamente dónde eso se rompe, y exactamente dónde se sostiene.",
                ]}
                aside={
                    <>
                        <BarList
                            title="Mercado amplio: arquitectura de precios"
                            rows={[
                                { label: "Techo cómodo: precio de lanzamiento recomendado", value: "$70.7K-$73.4K", pct: 75, tone: "accent" },
                                { label: "Disposición máxima a pagar (con expediente completo de pruebas)", value: "$78.3K-$81.3K", pct: 83, tone: "neutral" },
                                { label: "Precio objetivo original: por encima del punto de quiebre", value: "$85K", pct: 90, tone: "muted" },
                            ]}
                        />
                        <div className="mt-4 cs-box">
                            <div className="cs-box__label text-uppercase">Florida: la excepción</div>
                            <h3 className="cs-box__title">Un techo de precio completamente distinto.</h3>
                            <p className="cs-box__body mb-0">
                                Techo cómodo $90.9K, disposición máxima a pagar $104.1K, participación de alta intención 70.9%. Texas, en cambio, tiene un techo cómodo de solo $59.6K.
                            </p>
                        </div>
                    </>
                }
            />

            <TwoColSection
                eyebrow="Puntuación de Mercados"
                bg="light"
                heading={
                    <>
                        Cuatro mercados puntuados. <br />
                        Una secuencia clara. <br />
                        Un no-go claro.
                    </>
                }
                paragraphs={[
                    "Fisga puntuó cada mercado de lanzamiento en seis dimensiones: tamaño de mercado, tasa de crecimiento, intensidad competitiva, potencial de margen, facilidad de entrada, y ajuste estratégico. El modelo ponderó cada dimensión contra el perfil de comportamiento de los cuatro segmentos objetivo de compradores de lanzamiento.",
                    "Miami devolvió la puntuación más alta con 7.7-8.2. Mayor intención. Mayor tolerancia de precio. El mejor ajuste con el posicionamiento práctico de taller especializado. El único mercado en el estudio donde un precio de $85K se sostiene en una unidad premium sin reajustar la oferta central.",
                    "El marketing nacional directo en los 15 estados principales puntuó 4.6-5.2. El tamaño se ve grande en papel. Pero el canal lucha exactamente contra el comportamiento que documentó el panel. Sin acceso local, el comprador primerizo no cierra. Navega. Admira. Se va. El directo nacional genera leads que Einstieg no puede convertir, a dos o tres veces el costo de adquisición de la co-venta regional.",
                ]}
                aside={
                    <>
                        <BarList
                            title="Puntuaciones de mercado"
                            rows={[
                                { label: "Miami, FL", value: "7.7-8.2", pct: 82, tone: "accent" },
                                { label: "Houston, TX", value: "6.7-7.1", pct: 69, tone: "neutral" },
                                { label: "Dallas, TX", value: "6.5-6.9", pct: 67, tone: "neutral" },
                                { label: "Salt Lake City", value: "5.8-6.3", pct: 61, tone: "neutral" },
                                { label: "Directo nacional", value: "4.6-5.2", pct: 49, tone: "muted" },
                            ]}
                        />
                        <div className="mt-4">
                            <InfoBoxes
                                boxes={[
                                    { label: "Proyección Año 1: Co-Venta Regional", title: "18-40 autos. $1.3M-$3.0M en ingresos.", body: "No es una historia de volumen. Es una historia de prueba de modelo. Concentrada en Florida y áreas metropolitanas selectas de Texas." },
                                    { label: "Costo: Comparación de Canales", title: "La co-venta regional ahorra $3K-$5K por auto.", body: "Costo de adquisición estimado regional: $3,500-$7,000. Directo nacional: $6,500-$12,000." },
                                    { label: "Señal de Referencia", title: "90-92% dice que recomendaría.", body: "Los compradores primerizos que se sienten bien acompañados durante la compra se vuelven los defensores más vocales." },
                                ]}
                            />
                        </div>
                    </>
                }
            />

            <TwoColSection
                eyebrow="Content Studio"
                bg="dark"
                heading="El estudio respondió la pregunta. Content Studio escribió lo que seguía."
                paragraphs={[
                    "Un informe de viabilidad que vive en un PDF es un pisapapeles costoso. Content Studio de Fisga toma los resultados del estudio y los convierte en documentos listos para implementar, generados del mismo conjunto de datos federal, escritos para la audiencia que necesita recibirlos.",
                    "Para Einstieg, Content Studio produjo tres documentos directamente del panel: un brief de socios para talleres especializados, porque la primera acción no fue una compra de anuncios, fue una conversación con tres dueños de talleres Porsche en Miami y Houston; un marco de mensajería por segmento, porque un comprador leal recurrente lee una copia distinta a un primerizo; y un documento de justificación de precios para anclar internamente el posicionamiento central de $69K-$73K antes de que se publicara un solo listado.",
                    "Los segmentos hablaron a través de los datos. Content Studio tradujo lo que cada uno decía al lenguaje que los mueve. Einstieg no solo se fue con una respuesta. Se fue con los documentos para actuar sobre ella.",
                ]}
                aside={
                    <ContentStudioPreview
                        title="Fisga Content Studio: Einstieg - Brief de Socios"
                        docType="Brief de acercamiento a talleres especializados"
                        docTitle="Por qué el comprador primerizo de Porsche necesita tu taller, y qué aporta Einstieg a la asociación."
                        docBody={"El comprador que ambos buscamos ha querido este auto por años. Sabe qué es un 912. Sabe por qué importa. Lo que nunca ha tenido es una razón para creer que la compra va a salir bien.\n\nEl 92% de los compradores calificados en nuestro estudio de Fisga requieren inspección y documentación de terceros antes de comprar. El 85% requiere una prueba de manejo. Esta no es una historia de conversión digital. Es una historia de confianza, y la confianza vive en tu taller, en el mecánico que los lleva a recorrer el motor, en la prueba de manejo que confirma lo que la documentación ya mostró.\n\nEinstieg provee los autos, el protocolo de certificación, y el flujo de leads calificados. Tu taller provee el momento que cierra el trato."}
                        tags={["Con base en datos federales", "n=4,000 encuestados", "Miami · Houston · Dallas", "Fisga Viabilidad - Mayo 2026"]}
                    />
                }
            />

            <AnswerBand
                locale="es"
                heading={
                    <>
                        Co-venta regional. Miami primero. <br />
                        Precio central en $69K-$73K. <br />
                        El taller especializado no es el canal: es la marca.
                    </>
                }
                paragraphs={[
                    "Fisga no solo respondió qué canal priorizar. El estudio reveló por qué el modelo de co-venta regional es la marca Einstieg hecha física. El taller especializado, con sus pruebas de manejo, sus mecánicos, su reputación local, es la infraestructura de confianza que un comprador primerizo necesita para cruzar el umbral. Sin ella, la puerta se queda cerrada. Con ella, alguien que ha pasado quince años mirando desde afuera finalmente entra.",
                    "Eso es Einstieg. Y en minutos, con base en datos federales, el estudio lo confirmó.",
                ]}
                verdicts={[
                    { label: "Decisión de Canal", title: "Co-venta regional sobre directo nacional: alta confianza.", body: "El canal que operacionaliza la confianza produce menor costo de adquisición, mayores tasas de cierre, y mejor ganancia bruta por auto." },
                    { label: "Corrección de Precio", title: "Central $69K-$73K. Premium solo $79K-$89K.", body: "Reservar el precio por encima del techo para unidades de nivel concours en Florida. El comprador primerizo necesita que el precio se sienta como permiso." },
                    { label: "Disparador de 30 Días", title: "3 acuerdos con socios especializados antes de cualquier gasto en medios.", body: "Sin un socio local de confianza en el mercado, el modelo no existe. La calidad del socio es toda la experiencia de compra." },
                    { label: "Puerta de 90 Días", title: "8-12 pruebas de manejo completadas. Luego decidir qué escalar.", body: "La demanda real se muestra en pruebas de manejo y depósitos, no en impresiones. Fisga recomendó un estudio de seguimiento de conversión a los 90 días." },
                ]}
            />

            <MoreStudies
                locale="es"
                prev={{ href: "/es/case-studies/concept-testing-telehealth-membership-houston-nashville", tag: "Prueba de Concepto · Membresía de Salud", title: "El plan de telesalud de un solo pago" }}
                next={{ href: "/es/case-studies/plant-based-verdant-foods-launch", tag: "Estudio de Viabilidad · Lanzamiento a Base de Plantas", title: "El go/no-go de lanzamiento de Fieldstone Foods" }}
            />
        </Layout>
    );
}
