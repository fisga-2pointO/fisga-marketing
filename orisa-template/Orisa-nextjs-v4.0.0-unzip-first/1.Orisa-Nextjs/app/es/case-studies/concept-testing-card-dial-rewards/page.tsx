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
    title: "Les encantó la idea. Solo cuatro de cada diez la creyeron. | Fisga",
    description: "Card Dial estaba listo para lanzar con configuración manual. El panel de Fisga mostró que 9 de cada 10 lo recibieron bien, pero la confianza quedó muy por detrás.",
    alternates: {
        canonical: "https://www.fisga.co/es/case-studies/concept-testing-card-dial-rewards",
        languages: {
            en: "https://www.fisga.co/case-studies/concept-testing-card-dial-rewards",
            es: "https://www.fisga.co/es/case-studies/concept-testing-card-dial-rewards",
        },
    },
};

export default function CardDialCaseStudyEs() {
    return (
        <Layout headerStyle={7} footerStyle={7} headerProps={{ forceLogo: "white" }} locale="es" altHref="/case-studies/concept-testing-card-dial-rewards" breadcrumbs={caseStudyBreadcrumbs("es", "/es/case-studies/concept-testing-card-dial-rewards")}>
            <CaseStudyHero
                locale="es"
                category="Prueba de Concepto &middot; Fintech"
                date="6 de junio de 2026"
                headline={
                    <>
                        Toda decisión difícil <br />
                        te lleva al mismo lugar. <br />
                        Card Dial encontró el suyo.
                    </>
                }
                dek="Un fundador de fintech llegó a Fisga listo para lanzar una aplicación optimizadora de recompensas con la promesa de que la configuración manual era suficiente. Minutos después, el panel mostró exactamente dónde se rompía eso."
                image={{
                    src: "/assets/imgs/pages/case-studies/card-dial-rewards/hero.jpg",
                    alt: "Estudio de concepto del optimizador de recompensas Card Dial",
                    width: 1200,
                    height: 896,
                }}
            />

            <SummaryBar
                locale="es"
                date="6 de junio de 2026"
                category="Prueba de Concepto &middot; Fintech"
                text="Card Dial, una aplicación centrada en la privacidad que le dice a los compradores qué tarjeta de crédito usar al pagar, planeaba un primer lanzamiento amplio construido sobre la configuración manual de tarjetas. El estudio de Fisga con 1,000 perfiles de consumidores de EE. UU. encontró que cerca de 9 de cada 10 le gustó el concepto, pero solo 4 de cada 10 creyó plenamente en sus recomendaciones. El veredicto fue un sí condicional: la barrera era la confianza en los datos ingresados manualmente, no la privacidad, así que el lanzamiento debería probar precisión antes de pedirle a alguien que cambie de tarjeta."
            />

            <TwoColSection
                eyebrow="El Cliente"
                bg="alt"
                heading={
                    <>
                        El producto gana o pierde en la caja registradora. <br />
                        Esa era toda la idea.
                    </>
                }
                paragraphs={[
                    "Card Dial es una aplicación centrada en la privacidad que te dice qué tarjeta de crédito usar justo ahora, y por qué. Sin vincular cuentas bancarias. Sin corredores de datos. La configuración es manual y la mantiene el usuario: le dices qué tarjetas tienes, y hace el cálculo al pagar.",
                    "El producto gana o pierde en la caja registradora. Una recomendación débil se ignora. Una equivocada mata la confianza rápido, y una aplicación de recompensas que pierde la confianza pierde al usuario para siempre. El momento de la verdad son los pocos segundos en que alguien tiene una tarjeta en la mano y decide si la cambia.",
                    "El fundador llegó convencido de que el enfoque ligero y manual era una característica, no una brecha. Esa convicción preparó la decisión que los trajo a Fisga.",
                ]}
                aside={
                    <>
                        <InfoBoxes
                            boxes={[
                                {
                                    label: "La Decisión",
                                    title: "¿Debería Card Dial lanzar una v1 amplia construida sobre la afirmación de que la configuración manual ligera es suficiente para la mayoría de los usuarios?",
                                    body: "La respuesta determinaría si lanzar amplio o reducir el alcance, y si la promesa central de la marca, una recomendación confiable sin vincular cuentas, podía sobrevivir el contacto con el comportamiento de compra real.",
                                },
                                {
                                    label: "Lo Que Estaba en Juego",
                                    title: "Todo el concepto depende de si la gente cree en una recomendación de datos manuales.",
                                    body: "Todo el modelo depende de si los usuarios confiarán en un resultado construido con datos que ellos mismos ingresaron, lo suficiente para cambiar la tarjeta que ya tienen en la mano. Si no lo hacen, el lanzamiento manual-primero falla silenciosamente en la caja.",
                                },
                            ]}
                        />
                        <div className="mt-4">
                            <VerbatimQuote quote="La configuración manual se siente incompleta, propensa a errores, desactualizada: a medio cocinar." source="Panel de prueba de concepto, optimizadores de recompensas de EE. UU." />
                        </div>
                    </>
                }
            />

            <div className="bg-neutral-0 pt-120 pb-100">
                <div className="container-2200 px-lg-5 px-3">
                    <p className="cs-eyebrow text-uppercase mb-4">Cómo Trabajó Fisga</p>
                    <ProcessSteps
                        steps={[
                            { num: "01", name: "Incorporación del brief", detail: "Figgy capturó la decisión de lanzamiento y el objetivo, optimizadores de recompensas de EE. UU., a través de una conversación estructurada. Sin diseño de encuestas. Sin equipo de investigación. Un solo brief." },
                            { num: "02", name: "Generación de panel federal", detail: "1,000 perfiles de encuestados de EE. UU. modelados a partir de datos demográficos, de gasto, y económicos federales: una población representativa de verdaderos portadores de tarjetas estadounidenses." },
                            { num: "03", name: "Modelado basado en confianza", detail: "Rangos estadísticos en 13 segmentos de compradores. Cada hallazgo expresado como un rango con intervalos de confianza, no un número único, para que sepas cuánto confiar en él." },
                            { num: "04", name: "Activación de Content Studio", detail: "Los resultados del estudio convertidos en documentos listos para implementar: una especificación de beta v1 acotada, un brief de diseño de incorporación y capa de prueba, y un marco de mensajería de cabeza de playa, generados del mismo conjunto de datos con base." },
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
                    "Lo que a las firmas de investigación tradicionales les tomaba de seis a ocho semanas (reclutamiento de panel, diseño de cuestionario, trabajo de campo, análisis, informes) Fisga lo produce a partir de un brief estructurado y un conjunto de datos conectado. La diferencia no es velocidad por sí misma. Es velocidad que preserva las ventanas de decisión. Card Dial no quemó un lanzamiento en un supuesto no probado antes de saber en qué dirección moverse.",
                ]}
                aside={
                    <div className="cs-box">
                        <div className="cs-box__label text-uppercase">Cada hallazgo tiene una fuente</div>
                        <h3 className="cs-box__title">Datos reales. No adivinar.</h3>
                        <p className="cs-box__body mb-3">
                            La inteligencia de consumo de Fisga se basa en datos federales, no en adivinar. Cada hallazgo se remonta a una fuente de datos real. Cada número tiene una fuente. Cada afirmación es auditable.
                        </p>
                        <div className="d-flex flex-wrap gap-2">
                            {["Datos Demográficos", "Datos de Gasto", "Datos Económicos", "Datos de Salud", "Datos de Actitudes Sociales"].map((tag) => (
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
                        Amaron la idea. <br />
                        La mayoría la probaría. <br />
                        Menos de la mitad la creyó.
                    </>
                }
                paragraphs={[
                    "El veredicto fue un sí condicional. El panel separó consistentemente que la idea les gustara de que confiaran en el resultado. Cerca de 9 de cada 10 encontró el concepto atractivo, cerca de 2 de cada 3 estaba dispuesto a probarlo, pero solo 4 de cada 10 lo creyó plenamente.",
                    "Esa brecha es toda la historia. El atractivo es abundante; la creencia es escasa. La gente quiere que el trabajo se haga, simplemente todavía no está convencida de que una aplicación manual, mantenida por el usuario, pueda hacerlo con la precisión suficiente para actuar en la caja.",
                    "Y la barrera no era la privacidad. La postura centrada en la privacidad, sin vincular cuentas, funcionó bien. La fricción era la confianza en la precisión de la recomendación cuando los datos subyacentes son manuales y los mantiene el usuario: el miedo a actuar sobre algo incompleto.",
                    "Ese único hallazgo replantea el lanzamiento. La solución no es más alcance ni una propuesta de privacidad más fuerte. Es cerrar la brecha de confianza: probar cada recomendación antes de pedirle a alguien que cambie la tarjeta que tiene en la mano.",
                ]}
                aside={
                    <>
                        <InfoBoxes
                            layout="row"
                            boxes={[
                                { label: "Lo Encontró Atractivo", title: "~90%", body: "Que les guste la idea no es el problema. El atractivo es amplio e inmediato." },
                                { label: "Lo Creyó Plenamente", title: "~40%", body: "La brecha de confianza. Muchos menos creen el resultado que los que les gusta la idea." },
                                { label: "La Barrera Real", title: "Datos manuales", body: "La confianza en la precisión, no la privacidad, es lo que retiene a los compradores." },
                            ]}
                        />
                        <div className="mt-4">
                            <VerbatimQuote quote="Me gusta la idea. Simplemente no confío en que lo que escribí sea lo suficientemente completo para actuar en la caja." source="Maximizador de Valor, EE. UU." />
                            <VerbatimQuote quote="¿Voy a verme tonto o perder recompensas si sigo esto?" source="Comprador Premium, EE. UU." />
                        </div>
                    </>
                }
            />

            <TwoColSection
                eyebrow="La Brecha de Conversión"
                bg="light"
                heading="Que guste no es confiar. Y solo la confianza cambia la tarjeta en tu mano."
                paragraphs={[
                    "El embudo cuenta toda la historia. Cerca del 90% encontró el concepto atractivo, cerca del 66% lo probaría en un punto de entrada gratuito o de bajo costo, pero solo cerca del 40% lo cree plenamente tal como está planteado. Cada escalón hacia abajo es una porción de confianza que el modelo manual-primero todavía no se ha ganado.",
                    "El supuesto individual más grande detrás de un lanzamiento amplio no es la conciencia. Es si los usuarios confiarán en las recomendaciones lo suficiente para cambiar la elección de tarjeta en las primeras sesiones. Si no lo hacen, el producto nunca tiene la oportunidad de probarse: lo desinstalan.",
                    "La solución es dejar de vender \"lo manual es suficiente\" y construir prueba en cada recomendación. Una beta enfocada y acotada hace eso realista. El pronóstico a continuación asume una beta reducida en EE. UU. que minimiza la entrada de datos y muestra su trabajo, no una v1 amplia manual-primero.",
                    "Sin Fisga, Card Dial habría lanzado amplio sobre la afirmación de suficiencia manual. El panel les dijo exactamente dónde eso se rompe, y exactamente qué puede sostener una beta disciplinada.",
                ]}
                aside={
                    <BarList
                        title="Beta enfocada en EE. UU.: lo que es realista"
                        rows={[
                            { label: "Prueba más probable", value: "6-10%", pct: 20, tone: "neutral" },
                            { label: "Usuarios activos año uno (probable)", value: "8K-20K", pct: 72, tone: "accent" },
                            { label: "Uso repetido (probable)", value: "45-60%", pct: 55, tone: "neutral" },
                            { label: "Lanzamiento amplio manual-primero", value: "extremo bajo", pct: 15, tone: "muted" },
                        ]}
                    />
                }
            />

            <TwoColSection
                eyebrow="Impulsores de Atractivo"
                bg="alt"
                heading={
                    <>
                        Seis impulsores decide la adopción. <br />
                        El producto ya domina dos, y entierra el resto.
                    </>
                }
                paragraphs={[
                    "Fisga puntuó el concepto en seis impulsores de adopción, clasificados por cuánto mueve cada uno a un comprador hacia realmente cambiar la tarjeta en su mano. Los dos más altos, una recomendación en tiempo real al pagar y un \"por qué\" corto y claro, son exactamente con lo que Card Dial encabeza hoy.",
                    "Pero los impulsores que cierran la brecha de confianza se clasifican justo abajo y quedan enterrados: una diferencia visible de ahorro o puntos, y la promesa centrada en privacidad de no vincular cuentas. Estos son los puntos de prueba que convierten el atractivo en creencia, y la propuesta actual los subutiliza.",
                    "La conclusión es tanto una corrección de mensaje como de producto. Card Dial comunica los primeros dos impulsores pero entierra la capa de prueba de valor y confianza. Encabeza con certeza al pagar: qué usar, por qué, y cuánto ahorra, no con cómo se ingresan los datos.",
                ]}
                aside={
                    <BarList
                        title="Puntuaciones de impulsores de atractivo"
                        rows={[
                            { label: "Recomendación en tiempo real al pagar", value: "9.2", pct: 92, tone: "accent" },
                            { label: "Un \"por qué\" corto y claro", value: "8.6", pct: 86, tone: "neutral" },
                            { label: "Diferencia visible de ahorro / puntos", value: "8.0", pct: 80, tone: "neutral" },
                            { label: "Centrado en privacidad: sin vincular cuentas", value: "7.2", pct: 72, tone: "neutral" },
                            { label: "Simplicidad: un toque, una línea", value: "6.7", pct: 67, tone: "neutral" },
                            { label: "Reconocimiento de comercio", value: "6.1", pct: 61, tone: "muted" },
                        ]}
                    />
                }
            />

            <div className="bg-neutral-0 pt-100 pb-120">
                <div className="container-2200 px-lg-5 px-3">
                    <InfoBoxes
                        layout="row"
                        boxes={[
                            { label: "Requisitos Indispensables", title: "Sin lo que el producto no puede lanzarse.", body: "Incorporación rápida, sin inicio de sesión bancario, agregar tarjetas por nombre, recomendación consciente del comercio, un \"por qué\" de una línea, diferencia de valor visible." },
                            { label: "No Importa", title: "Qué dejar de decir.", body: "Afirmaciones de \"mejor que cualquier otra aplicación de recompensas\", lenguaje genérico de optimización, un panel financiero todo-en-uno." },
                            { label: "Factores Deleite", title: "Qué se gana la creencia y la defensa.", body: "Un \"por qué\" corto y claro al comprar, configuración centrada en privacidad, el planteamiento de beta solo por invitación, una interfaz moderna y pulida." },
                        ]}
                    />
                </div>
            </div>

            <TwoColSection
                eyebrow="Content Studio"
                bg="dark"
                heading="El estudio respondió la pregunta. Content Studio escribió lo que seguía."
                paragraphs={[
                    "Un informe de concepto que vive en un PDF es un pisapapeles. Content Studio de Fisga toma los resultados del estudio y los convierte en documentos listos para implementar, generados del mismo conjunto de datos federal, escritos para las personas que tienen que construir y lanzar el producto.",
                    "Para Card Dial, Content Studio produjo tres documentos directamente del panel: una especificación de beta v1 acotada, reducida a las categorías de alta frecuencia donde el cálculo es obvio (restaurantes, supermercado, gasolina, viajes, y grandes minoristas); un brief de diseño de incorporación y capa de prueba, con lógica de tarjetas precargada para que los usuarios agreguen tarjetas por nombre, captura de ofertas por captura de pantalla y guiada, y un módulo de confianza visible que muestra el por qué, la diferencia de valor, y cualquier supuesto; y un marco de mensajería de cabeza de playa para las comunidades de recompensas donde viven los primeros usuarios.",
                    "Los segmentos hablaron a través de los datos. Content Studio tradujo lo que cada uno necesitaba en la especificación que lo construye. Card Dial no solo se fue con una respuesta. Se fue con los documentos para actuar sobre ella.",
                ]}
                aside={
                    <ContentStudioPreview
                        title="Fisga Content Studio: Card Dial - Especificación de Beta"
                        docType="Brief de alcance de v1 y capa de prueba"
                        docTitle={'Deja de vender "lo manual es suficiente". Haz que cada recomendación se pruebe a sí misma.'}
                        docBody={"Reduce la v1 a categorías de alta frecuencia (restaurantes, supermercado, gasolina, viajes, grandes minoristas) donde el cálculo de ahorro es obvio y fácil de verificar. Gana la confianza primero donde el valor es más claro.\n\nPrecarga la lógica de categorías de tarjeta para que los usuarios solo elijan nombres de tarjeta, no ingresen estructuras de puntos. Reduce la entrada de ofertas a análisis de capturas de pantalla y un agregado rápido guiado. Cada paso de trabajo manual eliminado es un paso de duda eliminado.\n\nMuestra una capa de confianza con cada recomendación: la razón, la diferencia de valor, y cualquier supuesto hecho. Si la aplicación no puede estar segura, que lo diga claramente en lugar de fingir: la honestidad sobre la incertidumbre es lo que gana la confianza que al modelo manual le ha faltado."}
                        tags={["Con base en datos federales", "n=1,000 encuestados", "EE. UU. · Optimizadores de recompensas", "Fisga Prueba de Concepto - Mayo 2026"]}
                    />
                }
            />

            <AnswerBand
                locale="es"
                heading={
                    <>
                        No lances la v1 amplia. <br />
                        Lanza una beta reducida y centrada en la prueba. <br />
                        Gana la confianza antes de escalar.
                    </>
                }
                paragraphs={[
                    "El mercado quiere que el trabajo se haga: un motor de decisión en el pago que diga qué tarjeta usar y por qué. Pero todavía no confía en que los datos solo manuales lo hagan a escala. El atractivo es real; la creencia no. Un lanzamiento amplio manual-primero gasta ese atractivo antes de que el producto se haya ganado la confianza para convertirlo.",
                    "El cambio de mayor impacto individual es reemplazar la afirmación de suficiencia manual con una beta estrechamente acotada y solo por invitación que minimice la entrada de datos y pruebe cada recomendación con una diferencia de valor clara. Lanza primero en comunidades de optimizadores de recompensas de EE. UU. y basadas en invitación, donde ya están los primeros creyentes.",
                ]}
                verdicts={[
                    { label: "Decisión de Lanzamiento", title: "Una beta reducida solo por invitación, no una v1 amplia manual-primero.", body: "Reduce el alcance a las categorías de alta frecuencia donde el valor es obvio, y gánate la creencia en una cohorte controlada antes de abrir las puertas. El atractivo ya está ahí; la prueba es lo que falta." },
                    { label: "Corrección de Producto", title: "Elimina \"lo manual es suficiente\". Construye prueba en cada recomendación.", body: "Precarga la lógica de tarjetas, asiste la configuración, y muestra el por qué más la diferencia de valor más una señal de confianza en cada recomendación. Elimina el trabajo manual, y elimina la duda que viene con él." },
                    { label: "Cabeza de Playa", title: "Optimizadores de recompensas conscientes de la privacidad con 3 o más tarjetas.", body: "Adoptantes Tempranos, Maximizadores de Valor, y Compradores Premium que ya optimizan y les disgusta vincular cuentas. Convierten más rápido y se vuelven los defensores que atraen la siguiente ola." },
                    { label: "Puerta de 90 Días", title: "Prueba el hábito de repetición y el ahorro real antes de escalar.", body: "Demuestra uso repetido y ahorro verificable en un alcance reducido antes de ampliar. Monetiza después vía automatización premium, afiliados, y asociaciones, no suscripción el primer día." },
                ]}
            />

            <MoreStudies
                locale="es"
                prev={{ href: "/es/case-studies/cpg-segmentation-electrodog-usa", tag: "Segmentación de Consumidores · Consumo Masivo para Mascotas", title: "La cabeza de playa de ElectroDog en el mercado de EE. UU." }}
                next={{ href: "/es/case-studies/concept-testing-cookie-launch-denver-boise", tag: "Prueba de Concepto · Alimentos Empacados", title: "El veredicto del paquete de supermercado en Denver y Boise" }}
            />
        </Layout>
    );
}
