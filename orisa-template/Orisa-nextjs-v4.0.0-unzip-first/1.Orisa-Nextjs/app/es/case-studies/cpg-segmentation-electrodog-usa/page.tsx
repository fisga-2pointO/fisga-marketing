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
    title: "92% de atractivo. 10% de credibilidad. Ese era el único problema. | Fisga",
    description: "Vedra Animal Health, la marca detrás de ElectroDog®, necesitaba saber qué comprador, canal y precio usar antes de su lanzamiento en EE. UU.",
    alternates: {
        canonical: "https://www.fisga.co/es/case-studies/cpg-segmentation-electrodog-usa",
        languages: {
            en: "https://www.fisga.co/case-studies/cpg-segmentation-electrodog-usa",
            es: "https://www.fisga.co/es/case-studies/cpg-segmentation-electrodog-usa",
        },
    },
};

export default function ElectroDogCaseStudyEs() {
    return (
        <Layout headerStyle={7} footerStyle={7} headerProps={{ forceLogo: "white" }} locale="es" altHref="/case-studies/cpg-segmentation-electrodog-usa" breadcrumbs={caseStudyBreadcrumbs("es", "/es/case-studies/cpg-segmentation-electrodog-usa")}>
            <CaseStudyHero
                locale="es"
                category="Segmentación de Consumidores &middot; Consumo Masivo para Mascotas"
                date="6 de junio de 2026"
                headline={
                    <>
                        Todo lanzamiento necesita el comprador correcto <br />
                        antes de que salga el primer paquete.
                    </>
                }
                dek="Una marca de hidratación con 70 años de historia le hizo a Fisga una pregunta antes de comprometerse con un lanzamiento en EE. UU. La respuesta cambió a quién estaban apuntando, cuánto cobrar, y en qué anaquel tenían que estar primero."
                image={{
                    src: "/assets/imgs/pages/case-studies/electrodog-usa/hero.webp",
                    alt: "Estudio de segmentación de consumidores de la marca de hidratación ElectroDog",
                    width: 780,
                    height: 896,
                }}
            />

            <SummaryBar
                locale="es"
                date="6 de junio de 2026"
                category="Segmentación de Consumidores &middot; Consumo Masivo para Mascotas"
                text="Vedra Animal Health le preguntó a Fisga qué comprador, canal y precio deberían encabezar el lanzamiento en EE. UU. de ElectroDog&reg;, una bebida electrolítica canina lista para beber. En 2,000 perfiles de consumidores del sur de California, el 92.2% encontró atractivo a ElectroDog&reg;, pero solo el 10.4% lo encontró creíble. Fisga identificó dos segmentos de lanzamiento, padres de mascotas urbanos en tiendas especializadas y dueños de perros de trabajo en tiendas de granja y forraje, con un precio óptimo de lanzamiento de $3.99."
            />

            <TwoColSection
                eyebrow="La Marca"
                bg="alt"
                heading={
                    <>
                        No es solo un producto para mascotas. <br />
                        Un legado de hidratación probado que entra a una nueva categoría.
                    </>
                }
                paragraphs={[
                    "Vedra Animal Health es una división de Grupo Vedra, una empresa con sede en Guadalajara con más de 70 años en ciencia de hidratación. Son la empresa matriz de Vedralit, una de las cinco marcas principales de hidratación deportiva en EE. UU. con más de $400M en ventas minoristas anuales en EE. UU. y una asociación de distribución a nivel nacional.",
                    "ElectroDog® es su movimiento hacia el consumo masivo para mascotas. Una bebida electrolítica canina lista para beber. 500mL por botella. Tres porciones. Cuatro sabores. Cumple con la FDA. En su mercado de origen, el producto matriz ha vendido más de 1.8 millones de unidades con una tasa de crecimiento anual compuesta de 36.8% de 2021 a 2024.",
                    "La pregunta que trajeron a Fisga no era si el producto funcionaba. La pregunta era qué comprador, qué canal, y qué precio harían que un lanzamiento de consumo masivo en EE. UU. realmente funcionara, antes de que saliera un solo paquete.",
                ]}
                aside={
                    <>
                        <InfoBoxes
                            boxes={[
                                {
                                    label: "La Decisión",
                                    title: "¿Especialidad regional para mascotas y granja/forraje, o venta masiva nacional a través de canales existentes?",
                                    body: "Vedra Animal Health tenía dos caminos posibles. Ir amplio de inmediato a través de la infraestructura de distribución existente, o construir credibilidad a través de venta especializada curada primero. Los datos decidirían qué camino tenía la mejor economía de conversión.",
                                },
                                {
                                    label: "Lo Que Estaba en Juego",
                                    title: "Un mercado de cuidado de mascotas en EE. UU. de $75.55 mil millones donde el atractivo era alto, pero la credibilidad era la brecha.",
                                    body: "Entrar a la categoría requiere más que un buen producto. Requiere el expediente de pruebas correcto, el comprador correcto, y el anaquel correcto, antes de que salga el primer paquete. Eso es lo que este estudio se construyó para encontrar.",
                                },
                            ]}
                        />
                        <div className="mt-4">
                            <VerbatimQuote quote="La marca que le enseñó a Estados Unidos a rehidratarse después de una noche de fiesta quiere hacer lo mismo por los perros de Estados Unidos después de un día caluroso." source="Vedra Animal Health, brief de lanzamiento" />
                        </div>
                    </>
                }
            />

            <div className="bg-neutral-0 pt-120 pb-100">
                <div className="container-2200 px-lg-5 px-3">
                    <p className="cs-eyebrow text-uppercase mb-4">Cómo Trabajó Fisga</p>
                    <ProcessSteps
                        steps={[
                            { num: "01", name: "Incorporación del brief", detail: "Fisga capturó la pregunta de segmento, los canales objetivo, la geografía de cabeza de playa del sur de California, y las hipótesis de precios a través de una conversación estructurada. Sin formularios de admisión extensos, solo un brief, completamente contextualizado." },
                            { num: "02", name: "Generación de panel federal", detail: "2,000 perfiles de consumidores construidos en dos paneles distintos, Padre de Mascota Urbano (costa del sur de California) y Dueño de Perro de Trabajo/Activo (sur de California interior/rural), con base en datos demográficos, de gasto, y de comportamiento federales." },
                            { num: "03", name: "Modelado basado en confianza", detail: "Rangos estadísticos en segmentos de comprador, 3 canales de lanzamiento, y 5 puntos de precio ($2.49-$4.99). Cada hallazgo expresado como un rango con un nivel de confianza declarado, no una sola estimación puntual optimista." },
                            { num: "04", name: "Activación de Content Studio", detail: "Los resultados del estudio convertidos en un brief de presentación a minoristas, un marco de mensajería por segmento, y un expediente de pruebas de 5 elementos, generados del mismo conjunto de datos federal. Listos para entregar, no solo direccionales." },
                        ]}
                    />
                </div>
            </div>

            <TwoColSection
                eyebrow="Velocidad + Base"
                bg="light"
                heading="Cuatro semanas de investigación de campo. En un solo brief estructurado."
                paragraphs={[
                    "Las firmas de investigación de consumo masivo tradicionales tardan semanas en producir resultados equivalentes de segmento y precio. Fisga entrega la misma profundidad en una sola sesión estructurada, porque la infraestructura de datos federales ya está construida. Las señales de datos de hogares, gasto, trabajo y salud están pre-integradas. El brief las activa.",
                    "Cada hallazgo en este estudio se remonta a datos federales. Cuando un comprador minorista de EE. UU. pregunta cómo se produjeron los hallazgos, la respuesta es una cita de fuente, no una nota al pie de metodología.",
                ]}
                aside={
                    <div className="cs-box">
                        <div className="cs-box__label text-uppercase">Base de Datos</div>
                        <h3 className="cs-box__title">Datos reales. No adivinar.</h3>
                        <p className="cs-box__body mb-3">
                            Cada perfil de consumidor en este panel se calibró contra datos federales antes de que comenzara el modelado. Los hallazgos reflejan cómo compradores reales del sur de California en estos segmentos realmente gastan, compran, y toman decisiones, no una conjetura inferida de texto genérico de internet.
                        </p>
                        <div className="d-flex flex-wrap gap-2">
                            {["Datos de Hogares", "Datos Laborales", "Datos Económicos", "Señales de Búsqueda", "Datos de Salud y Comportamiento", "Datos de Encuestas Sociales"].map((tag) => (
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
                        92% lo amó. <br />
                        10% lo creyó. Ese era el único problema.
                    </>
                }
                paragraphs={[
                    "El panel puntuó a ElectroDog® excepcionalmente alto en atractivo, claridad, y singularidad. El 92.2% de los perfiles encontró el concepto inmediatamente atractivo, un número que, en pruebas de concepto de consumo masivo, señala un espacio de categoría genuinamente abierto. El 94.5% entendió el producto sin explicación. El 82.6% reportó no tener un competidor directo en su conjunto mental de consideración.",
                    "El Ajuste de Necesidad de California quedó en 79.4%: los compradores del sur de California están tres veces más listos que los mercados de comparación. La geografía de cabeza de playa se confirmó antes de que se tomara cualquier decisión de canal.",
                    "Pero la credibilidad quedó en solo 10.4%. El mercado no está rechazando la idea. Está rechazando la prueba vaga. Los compradores quieren el concepto. Necesitan una credencial veterinaria con nombre, cifras de electrolitos por porción, y un disparador de ocasión de uso en la etiqueta antes de ponerlo en su carrito. Esas no son preferencias de marketing: son condiciones de compra.",
                ]}
                aside={
                    <>
                        <InfoBoxes
                            layout="row"
                            boxes={[
                                { label: "Atractivo del Producto", title: "92.2%", body: "Los compradores aman el concepto de inmediato, sin necesidad de explicación." },
                                { label: "Claridad del Concepto", title: "94.5%", body: "Entendido sin explicación en ambos segmentos." },
                                { label: "Singularidad", title: "82.6%", body: "Sin competidor directo en su conjunto mental de consideración." },
                            ]}
                        />
                        <div className="mt-4">
                            <VerbatimQuote quote="Voy directo al panel de ingredientes. Si tiene un perfil de electrolitos claro, estoy atento. Le doy unos 10 segundos." source="Padre de mascota urbano, West LA" />
                            <VerbatimQuote quote="Si puedo conseguirlo consistentemente en la tienda de granja y forraje y se siente como un precio justo de herramienta para perro de trabajo, lo voy a tener en existencia." source="Dueño de perro de trabajo, condado de Riverside" />
                        </div>
                    </>
                }
            />

            <div className="bg-neutral-0 pt-120 pb-60">
                <div className="container-2200 px-lg-5 px-3">
                    <p className="cs-eyebrow text-uppercase mb-4">Los Dos Segmentos</p>
                    <h2 className="cs-section__heading mb-32" style={{ maxWidth: 820 }}>
                        Fisga no solo encuentra quién está interesado. Te muestra quién realmente comprará, y por qué.
                    </h2>
                    <p className="cs-body-text" style={{ maxWidth: 780 }}>
                        Dos paneles de consumidores. Dos Californias diferentes. Dos lógicas de compra completamente distintas. El mismo producto. El estudio los separó no solo por demografía, sino por la condición bajo la cual cada uno realmente convierte.
                    </p>
                    <div className="row g-4 mt-2">
                        <div className="col-lg-6 col-12">
                            <div className="cs-box" style={{ height: "100%" }}>
                                <div className="cs-box__label text-uppercase">Segmento 01 &middot; Padre de Mascota Urbano</div>
                                <h3 className="cs-box__title">Un perfil de comprador, 34 años, West LA / Santa Monica</h3>
                                <p className="cs-box__body">
                                    Compra en tiendas especializadas de mascotas. Precio óptimo $3.99. Puntuación de ajuste de canal 9/10. Ya compra Vedralit para ella misma, así que la historia de la marca conecta antes que la etiqueta del anaquel; la colocación especializada premium le da la señal de curaduría que usa para filtrar productos premium para mascotas.
                                </p>
                                <p className="cs-box__body">
                                    Qué la convierte: confianza en la etiqueta en 10 segundos y colocación especializada, cifras de electrolitos visibles al frente del paquete, una credencial de nutricionista veterinario con nombre, y una historia de marca en la que ya confía.
                                </p>
                                <VerbatimQuote quote="Voy directo al panel de ingredientes. Si tiene un perfil de electrolitos claro, estoy atenta." source="Padre de mascota urbano, West LA" />
                            </div>
                        </div>
                        <div className="col-lg-6 col-12">
                            <div className="cs-box" style={{ height: "100%" }}>
                                <div className="cs-box__label text-uppercase">Segmento 02 &middot; Dueño de Perro de Trabajo</div>
                                <h3 className="cs-box__title">Un perfil de comprador, 43 años, este de LA / Riverside / norte de San Diego</h3>
                                <p className="cs-box__body">
                                    Compra en tiendas de granja y forraje. Precio óptimo $3.49. Puntuación de ajuste de canal 8/10. Su perro es un compañero de trabajo, no un miembro de la familia, así que la prueba debe ser práctica, no emocional; la compra repetida está impulsada por disponibilidad constante y resultados funcionales, no afinidad de marca.
                                </p>
                                <p className="cs-box__body">
                                    Qué lo convierte: una credencial de nutricionista veterinario con nombre, resguardos de seguridad prominentes, dosificación en lenguaje claro en la etiqueta, y disponibilidad constante en su tienda habitual.
                                </p>
                                <VerbatimQuote quote="Si puedo conseguirlo consistentemente y se siente como un precio justo de herramienta para perro de trabajo, lo voy a tener en existencia." source="Dueño de perro de trabajo, condado de Riverside" />
                            </div>
                        </div>
                    </div>
                    <p className="cs-body-text mt-4" style={{ maxWidth: 820 }}>
                        Esta segmentación hizo más que describir dos tipos de comprador. Le dio al cliente dos manuales de lanzamiento distintos: diferentes colocaciones de anaquel, diferentes jerarquías de etiqueta, diferentes precios, y diferentes requisitos de prueba, del mismo producto. Ese es el valor estratégico de separar la lógica de compra, no solo la demografía.
                    </p>
                </div>
            </div>

            <TwoColSection
                eyebrow="La Realidad de los Precios"
                bg="alt"
                heading={
                    <>
                        El instinto decía $4.99. <br />
                        El panel dijo $3.99, y mostró exactamente dónde se rompe.
                    </>
                }
                paragraphs={[
                    "Antes del estudio, la hipótesis interna era un precio premium de $4.99, alineado con productos premium de salud para mascotas ya en anaqueles especializados. El panel lo rechazó. No porque el producto no merezca el precio, sino porque la brecha de credibilidad todavía está abierta.",
                    "$3.99 es el precio premium especializado óptimo: $1.33 por porción en tres porciones. Eso ya es una historia de valor creíble junto al propio producto de hidratación humana de la marca matriz. $3.49 es el precio de entrada de granja y forraje para el segmento de perro de trabajo: práctico, como una herramienta, consistente con cómo compra él, no un descuento.",
                    "$4.49 es el límite superior en el lanzamiento; reservarlo para futuros SKU. $4.99 se confirma como un techo psicológico que activa la reconsideración en ambos segmentos. Cada dólar por encima de $3.99 en el lanzamiento requiere más prueba, no menos, y ese expediente de pruebas todavía no está en su lugar.",
                ]}
                aside={
                    <BarList
                        title="Arquitectura de precios: lanzamiento en el sur de California"
                        rows={[
                            { label: "$3.49: precio de introducción granja/forraje", value: "Recomendado", pct: 70, tone: "accent" },
                            { label: "$3.99: precio base, especialidad premium", value: "Precio óptimo de lanzamiento", pct: 80, tone: "accent" },
                            { label: "$4.49: límite superior en el lanzamiento", value: "No usar en el lanzamiento", pct: 45, tone: "muted" },
                            { label: "$4.99: techo psicológico confirmado", value: "Evitar", pct: 20, tone: "muted" },
                        ]}
                    />
                }
            />

            <div className="bg-neutral-0 pt-120 pb-120">
                <div className="container-2200 px-lg-5 px-3">
                    <p className="cs-eyebrow text-uppercase mb-4">El Expediente de Pruebas</p>
                    <h2 className="cs-section__heading mb-32" style={{ maxWidth: 760 }}>
                        Cinco cosas que los compradores llamaron prerrequisitos. No preferencias.
                    </h2>
                    <p className="cs-body-text mb-5" style={{ maxWidth: 740 }}>
                        Ambos segmentos de comprador modelados identificaron de forma independiente los mismos cinco requisitos de prueba. No son extras deseables. No son diferenciadores. Son las cosas que necesitaban antes de poner a ElectroDog&reg; en su carrito.
                    </p>
                    <InfoBoxes
                        layout="row"
                        boxes={[
                            { label: "01", title: "Credencial de nutricionista veterinario con nombre", body: "Los compradores necesitan un nombre verificable, no una insignia. Una credencial con nombre en la etiqueta es la acción de credibilidad individual más rápida disponible antes del lanzamiento." },
                            { label: "02", title: "Cantidades de electrolitos por porción en la etiqueta", body: "Actualmente listadas solo por contenedor. Los compradores necesitan transparencia por porción; listar solo por contenedor crea la impresión de ocultamiento, no de transparencia." },
                            { label: "03", title: "Un disparador de ocasión de uso específico al frente del paquete", body: "Los compradores no saben cuándo usar este producto sin orientación. Una ocasión de uso clara lo convierte de un artículo de bienestar general en una herramienta situacional." },
                            { label: "04", title: "Resguardos de seguridad en colocación prominente", body: "Porciones máximas por día, sin cafeína, sin azúcar añadida. Estas no son notas al pie de responsabilidad legal: son facilitadores de compra para el comprador práctico." },
                            { label: "05", title: "Pruebas de terceros y un código de verificación", body: "Un código que enlaza a resultados de pruebas de terceros convierte a los escépticos que no se moverán solo con afirmaciones de etiqueta, y convierte una primera compra en una repetida." },
                        ]}
                    />
                </div>
            </div>

            <TwoColSection
                eyebrow="Secuencia de Lanzamiento"
                bg="dark"
                heading={
                    <>
                        Tres canales. Una secuencia. <br />
                        Uno que debe ir primero.
                    </>
                }
                paragraphs={[
                    "No todos los canales se crearon igual para este lanzamiento. El estudio puntuó tres canales activos y un canal hipotético en ajuste de segmento, compatibilidad con el expediente de pruebas, expectativas de velocidad de SKU, y riesgo de credibilidad de marca. La secuencia importa tanto como la selección.",
                    "La venta masiva nacional a través de la distribución existente de la marca matriz es el movimiento inicial equivocado, no de forma permanente, sino para este momento. La credibilidad se construye en anaqueles curados, no en los de escala.",
                ]}
                aside={
                    <>
                        <BarList
                            title="Puntuaciones de ajuste de canal de lanzamiento"
                            rows={[
                                { label: "Especialidad West LA / Santa Monica", value: "9.2 / 10", pct: 92, tone: "accent" },
                                { label: "Venta especializada regional para mascotas (sur de California)", value: "8.8 / 10", pct: 88, tone: "accent" },
                                { label: "Venta de granja y forraje", value: "7.9 / 10", pct: 79, tone: "neutral" },
                                { label: "Distribución masiva nacional", value: "Demasiado pronto", pct: 42, tone: "muted" },
                            ]}
                        />
                        <div className="d-flex flex-column gap-3 mt-4">
                            <div className="cs-box">
                                <div className="cs-box__label text-uppercase">Presupuesto de Piloto de 8 Semanas</div>
                                <h3 className="cs-box__title">$120K-$180K para un piloto significativo en el sur de California.</h3>
                                <p className="cs-box__body mb-0">Por debajo de este umbral es una prueba de empaque, no una prueba de mercado. Los pilotos subfinanciados producen datos no concluyentes.</p>
                            </div>
                            <div className="cs-box">
                                <div className="cs-box__label text-uppercase">El Caso de Cabeza de Playa</div>
                                <h3 className="cs-box__title">79.4% de Ajuste de Necesidad de California. Los compradores del sur de California están 3 veces más listos.</h3>
                                <p className="cs-box__body mb-0">La cabeza de playa no es una limitación; es una ventaja. Pruébalo aquí antes de escalar a todas partes.</p>
                            </div>
                        </div>
                    </>
                }
            />

            <TwoColSection
                eyebrow="Content Studio"
                bg="dark"
                heading={
                    <>
                        Hallazgos del estudio. Convertidos en los documentos <br />
                        que realmente necesitas.
                    </>
                }
                paragraphs={[
                    "El mismo conjunto de datos federal que produjo los hallazgos de segmento también impulsa Content Studio. Los resultados del estudio se convierten en briefs de presentación a minoristas, marcos de mensajería por segmento, y documentos de expediente de pruebas, listos para entregar, no resúmenes direccionales.",
                    "Cada documento generado en Content Studio se remonta a las mismas fuentes de datos federales que el estudio mismo. Cuando un comprador minorista pregunta de dónde vinieron los números, la respuesta es una cita, no una nota al pie de metodología.",
                ]}
                aside={
                    <ContentStudioPreview
                        title="Fisga Content Studio: Brief de Acercamiento a Minoristas"
                        docType="Brief de acercamiento a minoristas"
                        docTitle="Por qué el anaquel premium para mascotas necesita una credencial que pueda vender, y qué aporta ElectroDog&reg; a la conversación."
                        docBody={"El comprador que ambos buscamos ya gasta en salud premium para mascotas. Lee etiquetas. Investiga. Lo que no tiene es una opción de rehidratación lista para beber con cifras de electrolitos transparentes y una credencial con nombre detrás.\n\nEl 92.2% de los compradores en este estudio encontró el concepto inmediatamente atractivo. El 94.5% lo entendió sin explicación. La brecha no es demanda: es credibilidad en el anaquel. ElectroDog® aporta el producto. Tu anaquel aporta la señal de curaduría que cierra la venta."}
                        tags={["Con base en datos federales", "n=2,000 perfiles", "Cabeza de playa en el sur de California", "Fisga Estudio de Consumo Masivo - Abril 2026"]}
                    />
                }
            />

            <AnswerBand
                locale="es"
                heading={
                    <>
                        Especialidad premium primero. Cabeza de playa en el sur de California. <br />
                        Precio central en $3.99. <br />
                        El expediente de pruebas no es opcional. Es el lanzamiento.
                    </>
                }
                paragraphs={[
                    "El estudio respondió la pregunta con la que llegó Vedra Animal Health. Pero el hallazgo más importante no fue un número: fue una condición. La brecha de credibilidad no es una barrera para el éxito de este producto. Es una lista de verificación. Ciérrala antes de la primera conversación con cuentas, y el lanzamiento tiene una base real.",
                    "La distribución masiva nacional a través de la marca matriz es el movimiento inicial equivocado, no de forma permanente, sino para este momento. La credibilidad se construye en anaqueles curados, no en los de escala. La oportunidad de escala sigue ahí. Solo necesita venir en segundo lugar.",
                ]}
                verdicts={[
                    { label: "Decisión de Canal", title: "Especialidad y granja/forraje antes que masivo: alta confianza.", body: "Cuentas especializadas de West LA y Santa Monica primero, venta de granja y forraje en paralelo para el segmento de perro de trabajo. Venta masiva nacional solo después de que el expediente de pruebas esté establecido y los datos de venta de los primeros 90 días estén en mano." },
                    { label: "Decisión de Precio", title: "$3.99 premium / $3.49 granja-forraje. Reservar $4.49+ para futuros SKU.", body: "La brecha de credibilidad significa que cada dólar por encima de $3.99 en el lanzamiento necesita más prueba, no menos. $4.49 y más requieren que una credencial veterinaria con nombre ya esté establecida antes de poder sostenerse." },
                    { label: "El Expediente de Pruebas", title: "Cinco innegociables antes de cualquier acercamiento a cuentas.", body: "Veterinario con nombre. Etiqueta por porción. Disparador de ocasión de uso. Resguardos de seguridad. Código de verificación. Estas son condiciones de compra identificadas de forma independiente por ambos segmentos de comprador modelados." },
                    { label: "Piloto de 8 Semanas", title: "25 cuentas en el sur de California. Más de 500 muestras calificadas. Parques y playas para perros.", body: "Las primeras 500 muestras son la campaña: una recuperación real vista en público, y el dueño que la vio se convierte en un defensor de boca en boca. Expandir solo cuando la economía confirme el modelo." },
                ]}
            />

            <MoreStudies
                locale="es"
                prev={{ href: "/es/case-studies/concept-testing-nhmu-traveling-exhibition", tag: "Prueba de Concepto · Institución Cultural", title: "La elección de exhibición destacada de Meridian Science Center" }}
                next={{ href: "/es/case-studies/concept-testing-card-dial-rewards", tag: "Prueba de Concepto · Fintech", title: "La brecha de confianza de Card Dial" }}
            />
        </Layout>
    );
}
