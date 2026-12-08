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
    title: "La exhibición correcta hace crecer la asistencia. La incorrecta solo despierta interés cortés. | Fisga",
    description: "Meridian Science Center tenía que elegir una exhibición itinerante destacada para las familias de su comunidad.",
    alternates: {
        canonical: "https://www.fisga.co/es/case-studies/concept-testing-nhmu-traveling-exhibition",
        languages: {
            en: "https://www.fisga.co/case-studies/concept-testing-nhmu-traveling-exhibition",
            es: "https://www.fisga.co/es/case-studies/concept-testing-nhmu-traveling-exhibition",
        },
    },
};

export default function MeridianScienceCenterCaseStudyEs() {
    return (
        <Layout headerStyle={7} footerStyle={7} headerProps={{ forceLogo: "white" }} locale="es" altHref="/case-studies/concept-testing-nhmu-traveling-exhibition" breadcrumbs={caseStudyBreadcrumbs("es", "/es/case-studies/concept-testing-nhmu-traveling-exhibition")}>
            <CaseStudyHero
                locale="es"
                category="Prueba de Concepto &middot; Institución Cultural"
                date="6 de junio de 2026"
                headline={
                    <>
                        No el nombre de marca más grande. <br />
                        El que hace que las familias se presenten.
                    </>
                }
                dek="Meridian Science Center tenía un solo espacio destacado de exhibición itinerante que llenar para su temporada de primavera y verano de 2030. La reserva define la asistencia familiar durante medio año."
                image={{
                    src: "/assets/imgs/pages/case-studies/nhmu-traveling-exhibition/hero.jpg",
                    alt: "Estudio de concepto de exhibición itinerante de Meridian Science Center",
                    width: 1200,
                    height: 896,
                }}
            />

            <SummaryBar
                locale="es"
                date="6 de junio de 2026"
                category="Prueba de Concepto &middot; Institución Cultural"
                text="Meridian Science Center tenía un solo espacio destacado de exhibición itinerante que llenar para su temporada de primavera y verano de 2030. El estudio de Fisga con 1,000 perfiles de familias locales encontró una fuerte demanda por la categoría, pero solo cerca de la mitad del atractivo general se convirtió en disposición a pagar. La reserva tenía que superar una barrera visible y práctica antes de que las familias compraran un boleto."
            />

            <TwoColSection
                eyebrow="El Cliente"
                bg="alt"
                heading={
                    <>
                        No el nombre de marca más grande. <br />
                        El que hace que las familias se presenten. <br />
                        Esa era toda la pregunta.
                    </>
                }
                paragraphs={[
                    "Meridian Science Center debe elegir una sola exhibición itinerante destacada para reservar en su temporada de primavera y verano de 2030. Un espacio. Un espectáculo principal. La decisión define la asistencia familiar del museo durante medio año.",
                    "Su audiencia es la familia local. Los padres quieren una salida de un día que mantenga a los niños de 5 a 12 años activamente comprometidos, que enseñe ciencia real, y que justifique el traslado más el costo total familiar. Esa salida compite con el zoológico regional, atracciones familiares cercanas, y parques y senderos gratuitos.",
                    "Así que la reserva no es un ejercicio de marca. Es una decisión de conversión. Meridian lo llevó a Fisga para saber qué exhibición realmente mueve a las familias locales del interés a un boleto familiar pagado, y por qué.",
                ]}
                aside={
                    <>
                        <InfoBoxes
                            boxes={[
                                {
                                    label: "La Decisión",
                                    title: "¿Qué exhibición itinerante debería reservar Meridian para su espacio destacado de primavera y verano de 2030?",
                                    body: "El ganador no es el nombre de marca más grande. Es el que mejor combina participación activa, STEM visible, ajuste familiar multiedad, y suficiente espectáculo para superar a un parque o un zoológico en una salida de un día planeada.",
                                },
                                {
                                    label: "Lo Que Estaba en Juego",
                                    title: "La admisión familiar premium, más el traslado, el estacionamiento, y la comida.",
                                    body: "La salida familiar completa conlleva un costo real más allá del boleto. La reserva equivocada gana interés cortés y ventas de boletos débiles; la correcta hace crecer de forma material la asistencia pagada durante toda la corrida de primavera-verano.",
                                },
                            ]}
                        />
                        <div className="mt-4">
                            <VerbatimQuote quote="Si es solo una pantalla grande con unas cuantas pantallas táctiles, paso." source="Padre local, panel de prueba de concepto" />
                        </div>
                    </>
                }
            />

            <div className="bg-neutral-0 pt-120 pb-100">
                <div className="container-2200 px-lg-5 px-3">
                    <p className="cs-eyebrow text-uppercase mb-4">Cómo Trabajó Fisga</p>
                    <ProcessSteps
                        steps={[
                            { num: "01", name: "Incorporación del brief", detail: "Fisga capturó la pregunta de decisión y el contexto de las familias locales a través de una conversación estructurada. Sin diseño de encuestas. Sin equipo de investigación. Un solo brief." },
                            { num: "02", name: "Generación de panel federal", detail: "1,000 encuestados de familias locales, construidos a partir de datos demográficos, de gasto, y de comportamiento federales, y con base en ellos." },
                            { num: "03", name: "Modelado basado en confianza", detail: "Siete segmentos familiares puntuados con rangos, no estimaciones puntuales: cada hallazgo lleva un intervalo de confianza, para que sepas cuánto confiar en él." },
                            { num: "04", name: "Activación de Content Studio", detail: "Los resultados del estudio convertidos en documentos listos para implementar: una rúbrica de selección de reservas, un plan de precios por valor familiar y entrada programada, y un marco de mensajería de lanzamiento bilingüe." },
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
                    "Lo que a las firmas de investigación tradicionales les tomaba de seis a ocho semanas (reclutamiento de panel, diseño de cuestionario, trabajo de campo, análisis, informes) Fisga lo produce a partir de un brief estructurado y un conjunto de datos conectado. La diferencia no es velocidad por sí misma. Es velocidad que preserva las ventanas de decisión para una reserva que tiene que cerrarse con meses de anticipación.",
                ]}
                aside={
                    <div className="cs-box">
                        <div className="cs-box__label text-uppercase">Cada hallazgo tiene una fuente</div>
                        <h3 className="cs-box__title">Datos reales. No adivinar.</h3>
                        <p className="cs-box__body mb-3">
                            La inteligencia de consumo de Fisga se basa en datos federales, no en adivinar. Cada hallazgo se remonta a un conjunto de datos. Cada número tiene una fuente. Cada afirmación es auditable.
                        </p>
                        <div className="d-flex flex-wrap gap-2">
                            {["Datos de Hogares", "Datos de Gasto", "Datos Laborales", "Datos de Salud", "Señales de Búsqueda"].map((tag) => (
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
                        La categoría se quiere. <br />
                        La conversión es condicional. <br />
                        Y la barrera es el riesgo de valor.
                    </>
                }
                paragraphs={[
                    "El veredicto es un sí condicional. El mercado dice que sí a la categoría, una exhibición familiar destacada de Meridian, pero todavía no a cualquier exhibición sobre la mesa. La demanda es real; la pregunta es qué reserva se gana el boleto.",
                    "La barrera es el riesgo de valor. Las familias temen pagar la admisión familiar premium por una exhibición que resulte sobrevendida, pasiva, o abarrotada. Ese temor no es escepticismo; es la matemática racional de un padre que sopesa una salida pagada de un día contra un parque gratuito o una membresía de zoológico que ya tiene.",
                    "Y la brecha entre atractivo e intención es pronunciada. El atractivo general del concepto es amplio, pero solo cerca de la mitad se convierte en disposición a pagar. Las familias que dicen \"eso suena genial\" no son las mismas familias que comprarán un boleto a precio completo.",
                    "La implicación es directa: la reserva debe superar visiblemente la barrera de riesgo de valor antes de la compra. La exhibición tiene que verse, desde afuera, como ciencia práctica genuina que vale el traslado. Si no lo hace, los sustitutos al aire libre se quedan con la salida de un día.",
                ]}
                aside={
                    <>
                        <InfoBoxes
                            layout="row"
                            boxes={[
                                { label: "Requisito #1", title: "Práctico, no pantallas táctiles simbólicas", body: "El requisito individual más grande en todo el panel familiar." },
                                { label: "Riesgo Dominante", title: "Riesgo de valor", body: "La barrera dominante en los segmentos que buscan valor y los de presupuesto limitado." },
                                { label: "Atractivo a Intención", title: "~50%", body: "Participación del atractivo general del concepto que se convierte en disposición a pagar." },
                            ]}
                        />
                        <div className="mt-4">
                            <VerbatimQuote quote="A precio completo con tarifas adicionales, probablemente pasaría." source="Familia con presupuesto limitado, región local" />
                            <VerbatimQuote quote="Si es solo una pantalla grande con unas cuantas pantallas táctiles, paso." source="Familia que busca valor, lado norte del área metropolitana" />
                        </div>
                    </>
                }
            />

            <TwoColSection
                eyebrow="La Matemática de Volumen"
                bg="light"
                heading="Reserva bien, y la asistencia sigue."
                paragraphs={[
                    "Para una corrida de primavera-verano, las visitas pagadas incrementales más probables quedan en 8,000-18,000, con un rango de planeación de 4,000-25,000 dependiendo de la calidad de la reserva y la ejecución. Una exhibición débil o puramente de marca se agrupa en el extremo bajo.",
                    "El supuesto individual más grande detrás de esas cifras es una participación práctica visible y de alto rendimiento que los padres puedan entender antes de comprar. El pronóstico vive y muere según si las familias pueden ver, desde afuera, que la exhibición es genuinamente interactiva.",
                    "Si la exhibición se siente pasiva, costosa, o abarrotada, la matemática se derrumba rápido. Los sustitutos al aire libre y de menor costo (parques, senderos, el zoológico) se quedan con la salida de un día, y la asistencia cae al extremo bajo del rango.",
                    "La repetición es modesta. Esta es una salida especial, no un hábito semanal. La historia de volumen trata de convertir viajes planeados por primera vez, no de construir un patrón de visitas recurrente.",
                ]}
                aside={
                    <BarList
                        title="Corrida mar-ago: pronóstico de asistencia pagada"
                        rows={[
                            { label: "Visitas pagadas incrementales más probables", value: "8K-18K", pct: 72, tone: "accent" },
                            { label: "Rango de planeación (depende de reserva y ejecución)", value: "4K-25K", pct: 90, tone: "neutral" },
                            { label: "Exhibición débil o de marca: solo extremo bajo", value: "~4K", pct: 22, tone: "muted" },
                        ]}
                    />
                }
            />

            <TwoColSection
                eyebrow="Impulsores de Atractivo"
                bg="alt"
                heading={
                    <>
                        Cinco impulsores decide la reserva. <br />
                        Solo uno es el nombre de marca, y es el más débil.
                    </>
                }
                paragraphs={[
                    "Fisga puntuó qué realmente impulsa a una familia a comprar un boleto. El aprendizaje práctico inmersivo encabeza la tabla con 9.1, seguido del ajuste con la misión STEM y científica con 8.3, la distinción de que vale el traslado con 7.6, la usabilidad familiar multiedad con 7.1, y la facilidad de planeación con 6.4.",
                    "La propiedad intelectual de nombre grande, por sí sola, puntúa solo 3.8, el impulsor más débil del conjunto, y uno que activamente genera escepticismo cuando llega sin aprendizaje activo adjunto. Un envoltorio famoso no mueve a las familias; la participación visible sí.",
                    "La exhibición ganadora combina mejor participación activa, STEM visible, ajuste multiedad, y suficiente espectáculo para superar a un parque o un zoológico en una salida de un día planeada. Los impulsores no son una lista de deseos; son una pantalla de selección de reservas.",
                ]}
                aside={
                    <BarList
                        title="Puntuaciones de impulsores de atractivo"
                        rows={[
                            { label: "Aprendizaje práctico inmersivo", value: "9.1", pct: 92, tone: "accent" },
                            { label: "Ajuste con misión STEM / científica", value: "8.3", pct: 83, tone: "neutral" },
                            { label: "Distinción de que vale el traslado", value: "7.6", pct: 76, tone: "neutral" },
                            { label: "Usabilidad familiar multiedad", value: "7.1", pct: 71, tone: "neutral" },
                            { label: "Facilidad de planeación (entrada programada, duración)", value: "6.4", pct: 64, tone: "neutral" },
                            { label: "Propiedad intelectual de nombre grande sola", value: "3.8", pct: 38, tone: "muted" },
                        ]}
                    />
                }
            />

            <div className="bg-neutral-0 pt-100 pb-120">
                <div className="container-2200 px-lg-5 px-3">
                    <InfoBoxes
                        layout="row"
                        boxes={[
                            { label: "Requisitos Indispensables", title: "Lo innegociable que se gana el boleto.", body: "Participación práctica genuina, ciencia real, ajuste multiedad de 5-12, precios familiares simples, entrada programada." },
                            { label: "No Importa", title: "Lo que las familias no pagarán de más.", body: "Propiedad intelectual de nombre grande, un envoltorio de cultura pop, o un tema de mundo antiguo sin aprendizaje activo adjunto." },
                            { label: "Factores Deleite", title: "Los extras que inclinan el interés hacia una visita.", body: "Estaciones de construir/probar/experimentar, vínculos curriculares, recursos bilingües, y momentos familiares que se pueden compartir." },
                        ]}
                    />
                </div>
            </div>

            <TwoColSection
                eyebrow="Content Studio"
                bg="dark"
                heading="El estudio respondió la pregunta. Content Studio escribió lo que seguía."
                paragraphs={[
                    "Un informe de prueba de concepto que vive en un PDF es un pisapapeles. Content Studio de Fisga toma los resultados del estudio y los convierte en documentos listos para implementar, generados del mismo conjunto de datos federal, escritos para las personas que tienen que actuar sobre la reserva.",
                    "Para Meridian, Content Studio produjo tres documentos directamente del panel: una rúbrica de selección de reservas que descalifica candidatos pasivos o puramente de marca antes de que lleguen a un contrato, un plan de precios por valor familiar y entrada programada, y un marco de mensajería de lanzamiento bilingüe.",
                    "Los segmentos hablaron a través de los datos. Content Studio tradujo lo que cada uno decía al lenguaje y las operaciones que los mueven. Meridian no solo se fue con una respuesta. Se fue con los documentos para actuar sobre ella.",
                ]}
                aside={
                    <ContentStudioPreview
                        title="Fisga Content Studio: Meridian - Rúbrica de Reserva"
                        docType="Rúbrica de selección de reserva de exhibición"
                        docTitle="Lo innegociable: STEM práctico abundante y de alto rendimiento para edades de 5 a 12."
                        docBody={"Descalifica cualquier candidato que sea principalmente una pantalla visual, un espectáculo de proyección, o una experiencia ligera de pantalla táctil. Esas exhibiciones se leen como pasivas para los padres locales, y lo pasivo no supera la barrera de riesgo de valor.\n\nExige cantidad, variedad, y rendimiento de estaciones prácticas genuinas, suficientes para que una familia de cuatro nunca esté esperando. No se firma ninguna reserva hasta que un candidato supere esta selección. La marca en el cartel no es la puerta; la cantidad de estaciones prácticas sí lo es."}
                        tags={["Con base en datos federales", "n=1,000 encuestados", "Región local", "Fisga Prueba de Concepto - Mayo 2026"]}
                    />
                }
            />

            <AnswerBand
                locale="es"
                heading={
                    <>
                        Reserva la exhibición STEM más práctica. <br />
                        Fija el precio para la conversión familiar. <br />
                        Vende la prueba, no el nombre de marca.
                    </>
                }
                paragraphs={[
                    "El mercado quiere una exhibición familiar destacada de Meridian, pero solo la versión STEM verdaderamente práctica convierte a escala. Un nombre famoso en el cartel no mueve a las familias locales; la participación visible y de alto rendimiento sí.",
                    "Lanza primero a las familias cercanas y a las redes de escuelas y padres adyacentes a Meridian, los segmentos con la mayor intención y la menor resistencia al precio. En minutos, con base en datos federales, el estudio estableció el patrón de demanda contra el que Meridian debería reservar.",
                ]}
                verdicts={[
                    { label: "Decisión de Reserva", title: "Elige al candidato más práctico y liderado por STEM, no la marca más grande.", body: "Descalifica candidatos observacionales, basados en pantallas, o liderados por propiedad intelectual. Elige el modelo de construir-probar-experimentar más claro." },
                    { label: "Valor y Precios", title: "Paquetes familiares simples. Sin tarifas sorpresa. Que el día valga la pena.", body: "La barrera dominante es el riesgo de valor. Agrupa el boleto familiar y mantén legible el costo total del día." },
                    { label: "Disparador de Lanzamiento", title: "Filtro práctico estricto antes de firmar cualquier reserva.", body: "El número, variedad, y rendimiento de las estaciones prácticas es la puerta. Amplía la bienvenida con materiales bilingües centrales." },
                    { label: "Puerta de 90 Días", title: "Vuelve a correrlo contra la lista corta real, luego reserva.", body: "Este estudio establece el patrón de demanda. Valida a los candidatos nombrados con una prueba de seguimiento antes de comprometer el espacio." },
                ]}
            />

            <MoreStudies
                locale="es"
                prev={{ href: "/es/case-studies/plant-based-verdant-foods-launch", tag: "Estudio de Viabilidad · Lanzamiento a Base de Plantas", title: "El go/no-go de lanzamiento de Fieldstone Foods" }}
                next={{ href: "/es/case-studies/cpg-segmentation-electrodog-usa", tag: "Segmentación de Consumidores · Consumo Masivo para Mascotas", title: "La cabeza de playa de ElectroDog en el mercado de EE. UU." }}
            />
        </Layout>
    );
}
