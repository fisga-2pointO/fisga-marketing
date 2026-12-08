import Link from "next/link";
import Layout from "@/components/layout/Layout";
import RevealText from "@/components/effects/RevealText";

export const metadata = {
    title: "Términos de Servicio | Fisga",
    description: "Los Términos de Servicio que rigen el acceso y uso de la plataforma Fisga.",
    alternates: {
        canonical: "https://www.fisga.co/es/terms-of-service",
        languages: { en: "https://www.fisga.co/terms-of-service", es: "https://www.fisga.co/es/terms-of-service" },
    },
};

const h3Style = {
    fontSize: 16,
    fontWeight: 700,
    color: "var(--at-neutral-900)",
    marginTop: 30,
    marginBottom: 10,
} as const;

const upperStyle = {
    textTransform: "uppercase",
    fontSize: 13,
    letterSpacing: "0.02em",
} as const;

const tocItems = [
    { id: "agreement-to-terms", label: "Aceptación de los Términos" },
    { id: "eligibility-and-authority", label: "Elegibilidad y Autoridad" },
    { id: "the-service", label: "El Servicio" },
    { id: "accounts-and-security", label: "Cuentas y Seguridad" },
    { id: "plans-fees-and-payment", label: "Planes, Tarifas y Pago" },
    { id: "acceptable-use", label: "Uso Aceptable" },
    { id: "customer-content-and-uploads", label: "Contenido del Cliente y Cargas" },
    { id: "copyright-and-dmca", label: "Derechos de Autor y Política DMCA" },
    { id: "nature-of-outputs", label: "Naturaleza de los Resultados; Sin Asesoría Profesional" },
    { id: "intellectual-property", label: "Propiedad Intelectual" },
    { id: "confidentiality", label: "Confidencialidad" },
    { id: "third-party-services", label: "Servicios de Terceros" },
    { id: "disclaimers", label: "Renuncias de Garantía" },
    { id: "limitation-of-liability", label: "Limitación de Responsabilidad" },
    { id: "indemnification", label: "Indemnización" },
    { id: "term-and-termination", label: "Vigencia y Terminación" },
    { id: "dispute-resolution", label: "Resolución de Disputas; Arbitraje; Renuncia a Acciones Colectivas" },
    { id: "changes-to-terms", label: "Cambios a Estos Términos" },
    { id: "general", label: "Disposiciones Generales" },
    { id: "contact", label: "Contacto" },
];

export default function TermsOfServicePageEs() {
    return (
        <Layout headerStyle={7} footerStyle={7} headerProps={{ forceLogo: "white" }} locale="es" altHref="/terms-of-service">
            <div className="cs-hero bg-neutral-950 pt-160 pb-100">
                <div className="container-2200 px-lg-5 px-3">
                    <p className="cs-eyebrow text-uppercase mb-4">Legal</p>
                    <h1 className="cs-hero__title mb-0 reveal-text">
                        <RevealText>Términos de Servicio.</RevealText>
                    </h1>
                    <p className="cs-hero__meta mt-30 mb-0">
                        Fecha de vigencia: 14 de julio de 2026 &nbsp;&middot;&nbsp; Última actualización: 14 de julio de 2026
                    </p>
                </div>
            </div>
            <div className="bg-neutral-0 pt-120 pb-120">
                <div className="container-2200 px-lg-5 px-3">
                    <div className="row">
                        <div className="col-lg-8 mx-auto">
                            <p className="fz-font-lg neutral-900 mb-30">
                                Estos Términos de Servicio rigen tu acceso y uso de la plataforma Fisga y los servicios relacionados. Léelos con atención. Al usar el Servicio, aceptas estos Términos.
                            </p>

                            <div className="p-30 mb-50" style={{ background: "var(--at-neutral-50)", borderLeft: "3px solid var(--at-theme-primary)" }}>
                                <p className="fz-font-lg neutral-900 mb-0">
                                    Fisga es una herramienta de inteligencia de decisión para negocios. Sus resultados son estimaciones direccionales generadas a partir de conjuntos de datos federales públicos y modelado probabilístico. Se proporcionan para apoyar tu criterio, no para reemplazarlo, y no constituyen garantías de ningún resultado. Ver Sección 9 (Naturaleza de los Resultados) para más detalles.
                                </p>
                            </div>

                            <div className="mb-50" style={{ background: "var(--at-neutral-50)", border: "1px solid var(--at-neutral-100)", borderRadius: 8, padding: "24px 28px" }}>
                                <p className="fz-font-md neutral-500 text-uppercase mb-15" style={{ letterSpacing: "0.1em" }}>Contenido</p>
                                <ol style={{ columns: 2, columnGap: 32, paddingLeft: 18, margin: 0 }}>
                                    {tocItems.map((item) => (
                                        <li key={item.id} className="mb-2">
                                            <a href={`#${item.id}`}>{item.label}</a>
                                        </li>
                                    ))}
                                </ol>
                            </div>

                            <h2 id="agreement-to-terms" className="mb-20" style={{ scrollMarginTop: 140 }}>1. Aceptación de los Términos</h2>
                            <p className="fz-font-lg neutral-900 mb-20">
                                Estos Términos de Servicio (los &quot;Términos&quot;) constituyen un acuerdo vinculante entre tú y la entidad que representas (&quot;tú,&quot; &quot;tu,&quot; o &quot;Cliente&quot;) y Fisga (&quot;Fisga,&quot; &quot;nosotros&quot; o &quot;nuestro&quot;). Rigen tu acceso y uso del sitio web de Fisga en fisga.co, la aplicación Fisga, y cualquier servicio, función y contenido relacionado que proporcionemos (en conjunto, el &quot;Servicio&quot;).
                            </p>
                            <p className="fz-font-lg neutral-900 mb-20">
                                Al acceder o usar el Servicio, crear una cuenta, o hacer clic para aceptar estos Términos, aceptas quedar vinculado por ellos y por nuestra <Link href="/es/privacy-policy">Política de Privacidad</Link> y nuestra página de <Link href="/es/data-use">Uso y Procesamiento de Datos</Link>, que se incorporan por referencia. Si no estás de acuerdo, no uses el Servicio.
                            </p>
                            <p className="fz-font-lg neutral-900 mb-50">
                                Si has firmado un acuerdo escrito independiente o un formulario de pedido con nosotros que cubra tu uso del Servicio (un &quot;Formulario de Pedido&quot;), ese acuerdo prevalece en la medida en que entre en conflicto con estos Términos.
                            </p>

                            <h2 id="eligibility-and-authority" className="mb-20" style={{ scrollMarginTop: 140 }}>2. Elegibilidad y Autoridad</h2>
                            <p className="fz-font-lg neutral-900 mb-20">
                                El Servicio está destinado únicamente a uso empresarial y profesional. No está dirigido a consumidores ni a personas con fines personales, familiares o domésticos.
                            </p>
                            <ul className="mb-50">
                                <li className="fz-font-lg neutral-900">Debes tener al menos 18 años para usar el Servicio.</li>
                                <li className="fz-font-lg neutral-900">Declaras que tienes la autoridad para celebrar estos Términos en nombre de la empresa u organización que representas, y que estás autorizado para vincular a dicha organización.</li>
                                <li className="fz-font-lg neutral-900">Si te registras en nombre de una organización, &quot;tú&quot; y &quot;Cliente&quot; incluyen tanto a ti como a esa organización, y ambos son responsables del cumplimiento de estos Términos.</li>
                            </ul>

                            <h2 id="the-service" className="mb-20" style={{ scrollMarginTop: 140 }}>3. El Servicio</h2>
                            <p className="fz-font-lg neutral-900 mb-20">
                                Fisga es una plataforma de inteligencia de decisión que genera inteligencia de mercado y de consumo. Construye paneles de encuestados modelados con base en datos de referencia públicos (datos de hogares, gasto, empleo y salud), aplica modelado probabilístico, y produce resultados estructurados en distintos tipos de estudio que pueden incluir viabilidad, precios, posicionamiento, prueba de concepto y segmentación.
                            </p>
                            <p className="fz-font-lg neutral-900 mb-50">
                                Podemos agregar, modificar, suspender o discontinuar funciones del Servicio en cualquier momento. Haremos esfuerzos razonables para notificar cambios materiales que afecten negativamente a los Clientes de pago activos.
                            </p>

                            <h2 id="accounts-and-security" className="mb-20" style={{ scrollMarginTop: 140 }}>4. Cuentas y Seguridad</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                Para usar la mayoría de las funciones debes crear una cuenta. Aceptas proporcionar información precisa, actual y completa, y mantenerla actualizada. Eres responsable de toda actividad que ocurra bajo tu cuenta y de mantener la confidencialidad de tus credenciales. Notifícanos de inmediato a <a href="mailto:hello@fisga.co">hello@fisga.co</a> si sospechas un uso no autorizado. No somos responsables de pérdidas derivadas de tu falta de resguardo de tus credenciales.
                            </p>

                            <h2 id="plans-fees-and-payment" className="mb-20" style={{ scrollMarginTop: 140 }}>5. Planes, Tarifas y Pago</h2>
                            <h3 style={h3Style}>5.1 Planes y créditos</h3>
                            <p className="fz-font-lg neutral-900 mb-20">
                                El Servicio se ofrece mediante planes de suscripción, paquetes de pago único, y uso basado en créditos, según se describe al momento de la compra. Ciertas funciones consumen créditos o están sujetas a medición. Los detalles de tu plan, incluyendo los estudios incluidos, los puestos (seats) y cualquier vencimiento, se muestran al pagar o en tu Formulario de Pedido.
                            </p>
                            <h3 style={h3Style}>5.2 Facturación y procesador de pagos</h3>
                            <p className="fz-font-lg neutral-900 mb-20">
                                Los planes de pago se facturan a través de nuestro procesador de pagos externo. Nos autorizas a nosotros y a nuestro procesador a cobrar a tu método de pago designado todas las tarifas. Declaras que estás autorizado para usar el método de pago que proporcionas. Las tarifas se indican sin incluir impuestos, y eres responsable de cualquier impuesto sobre ventas, uso o similar que sea aplicable.
                            </p>
                            <h3 style={h3Style}>5.3 Renovaciones y cancelación</h3>
                            <p className="fz-font-lg neutral-900 mb-20">
                                Los planes de suscripción se renuevan automáticamente por períodos sucesivos a menos que se cancelen antes de que finalice el período vigente. Puedes cancelar desde la configuración de tu cuenta o contactándonos. La cancelación entra en vigor al final del período de facturación en curso.
                            </p>
                            <h3 style={h3Style}>5.4 Reembolsos</h3>
                            <p className="fz-font-lg neutral-900 mb-20">
                                Salvo que la ley lo exija o se indique expresamente al momento de la compra, las tarifas no son reembolsables y no se prorratean por períodos parciales o créditos no utilizados.
                            </p>
                            <h3 style={h3Style}>5.5 Falta de pago</h3>
                            <p className="fz-font-lg neutral-900 mb-50">
                                Si algún monto está vencido, podemos suspender o terminar tu acceso al Servicio hasta que se realice el pago.
                            </p>

                            <h2 id="acceptable-use" className="mb-20" style={{ scrollMarginTop: 140 }}>6. Uso Aceptable</h2>
                            <p className="fz-font-lg neutral-900 mb-20">Aceptas no hacer, ni permitir que otra persona haga, lo siguiente:</p>
                            <ul className="mb-20">
                                <li className="fz-font-lg neutral-900">usar el Servicio en violación de cualquier ley o reglamento, o para infringir los derechos de un tercero;</li>
                                <li className="fz-font-lg neutral-900">cargar o enviar contenido que no tengas derecho a enviar, o que sea ilegal, infractor, difamatorio o dañino;</li>
                                <li className="fz-font-lg neutral-900">cargar datos cuya divulgación te esté restringida por contrato o por ley, o datos regulados (como información de salud protegida, identificadores emitidos por el gobierno, o números completos de tarjetas de pago) a menos que hayamos acordado por escrito recibirlos;</li>
                                <li className="fz-font-lg neutral-900">realizar ingeniería inversa, descompilar, extraer mediante scraping, o intentar derivar el código fuente, los modelos, los prompts o las estructuras de datos subyacentes del Servicio, salvo en la medida en que esta restricción esté prohibida por ley;</li>
                                <li className="fz-font-lg neutral-900">revender, sublicenciar o proporcionar el Servicio a terceros como una oficina de servicios (service bureau), salvo cuando esté expresamente permitido;</li>
                                <li className="fz-font-lg neutral-900">interferir con, interrumpir o sondear el Servicio o su infraestructura, o eludir límites de uso, controles de seguridad o de acceso;</li>
                                <li className="fz-font-lg neutral-900">usar el Servicio para construir o entrenar un producto competidor, o para usarlo como referencia (benchmark) en favor de un competidor;</li>
                                <li className="fz-font-lg neutral-900">tergiversar los resultados del Servicio como resultados de encuestas humanas, investigación primaria, o predicciones garantizadas del comportamiento individual.</li>
                            </ul>
                            <p className="fz-font-lg neutral-900 mb-50">
                                Podemos investigar presuntas violaciones y podemos suspender o terminar el acceso por conductas que razonablemente creamos que violan estos Términos o que perjudican a otros usuarios, a nosotros o a terceros.
                            </p>

                            <h2 id="customer-content-and-uploads" className="mb-20" style={{ scrollMarginTop: 140 }}>7. Contenido del Cliente y Cargas</h2>
                            <p className="fz-font-lg neutral-900 mb-20">
                                &quot;Contenido del Cliente&quot; significa los documentos, briefs, datos, textos y demás materiales que cargas o envías a través del Servicio, y las configuraciones de estudio que creas.
                            </p>
                            <h3 style={h3Style}>7.1 Propiedad</h3>
                            <p className="fz-font-lg neutral-900 mb-20">
                                Entre tú y nosotros, conservas todos los derechos sobre tu Contenido del Cliente. No reclamamos su propiedad.
                            </p>
                            <h3 style={h3Style}>7.2 Licencia para operar el Servicio</h3>
                            <p className="fz-font-lg neutral-900 mb-20">
                                Nos otorgas una licencia limitada, no exclusiva y mundial para hospedar, almacenar, procesar, transmitir y mostrar tu Contenido del Cliente únicamente para proporcionar, asegurar, mantener y mejorar el Servicio para ti, y para enviarlo a los subprocesadores descritos en nuestra página de <Link href="/es/data-use">Uso y Procesamiento de Datos</Link> para ese fin. Esta licencia termina cuando se elimina tu Contenido del Cliente, salvo por copias residuales conservadas en copias de seguridad durante un período limitado o según lo exija la ley.
                            </p>
                            <h3 style={h3Style}>7.3 Tus declaraciones</h3>
                            <p className="fz-font-lg neutral-900 mb-20">
                                Declaras y garantizas que posees o tienes todos los derechos, licencias y permisos necesarios para cargar tu Contenido del Cliente y para otorgar la licencia de la Sección 7.2, y que tu Contenido del Cliente y su uso por nosotros conforme a estos Términos no infringen ni violan los derechos de ningún tercero ni ninguna ley.
                            </p>
                            <h3 style={h3Style}>7.4 Resultados</h3>
                            <p className="fz-font-lg neutral-900 mb-50">
                                &quot;Resultados&quot; significa los paneles, análisis, informes y demás resultados que el Servicio genera a partir de tus entradas. Sujeto al pago de las tarifas aplicables y al cumplimiento de estos Términos, te cedemos nuestros derechos sobre los Resultados generados para ti, de modo que puedas usarlos para tus fines comerciales internos. Eres responsable de cómo usas los Resultados. Debido a la naturaleza de los sistemas generativos y probabilísticos, los Resultados pueden no ser exclusivos para ti, y entradas similares de otros Clientes pueden generar Resultados similares.
                            </p>

                            <h2 id="copyright-and-dmca" className="mb-20" style={{ scrollMarginTop: 140 }}>8. Derechos de Autor y Política DMCA</h2>
                            <p className="fz-font-lg neutral-900 mb-20">
                                Respetamos los derechos de propiedad intelectual de terceros y esperamos que los usuarios hagan lo mismo. Eres el único responsable de los materiales que cargas, y al cargarlos declaras que tienes los derechos necesarios para hacerlo.
                            </p>
                            <h3 style={h3Style}>8.1 Cómo reportar una infracción</h3>
                            <p className="fz-font-lg neutral-900 mb-20">
                                Si crees que un material en el Servicio infringe tus derechos de autor, envía un aviso por escrito a nuestro Agente Designado que incluya: (1) la firma física o electrónica del titular de los derechos de autor o de una persona autorizada para actuar en su nombre; (2) la identificación de la obra protegida por derechos de autor que se alega infringida; (3) la identificación del material que se alega infractor e información razonablemente suficiente para que podamos localizarlo; (4) tu información de contacto; (5) una declaración de que tienes la creencia de buena fe de que el uso no está autorizado por el titular de los derechos de autor, su agente, o la ley; y (6) una declaración, bajo pena de perjurio, de que la información del aviso es exacta y de que eres el titular o estás autorizado para actuar en nombre del titular.
                            </p>
                            <h3 style={h3Style}>8.2 Agente Designado</h3>
                            <p className="fz-font-lg neutral-900 mb-20">
                                Agente DMCA, Fisga<br />
                                2720 S W Temple St<br />
                                South Salt Lake, UT 84115<br />
                                Estados Unidos<br />
                                Correo electrónico: <a href="mailto:hello@fisga.co">hello@fisga.co</a>
                            </p>
                            <h3 style={h3Style}>8.3 Contranotificación</h3>
                            <p className="fz-font-lg neutral-900 mb-20">
                                Si tu material fue retirado, puedes presentar una contranotificación que contenga: (1) tu firma; (2) la identificación del material retirado y su ubicación anterior; (3) una declaración, bajo pena de perjurio, de que tienes la creencia de buena fe de que el material fue retirado por error o identificación equivocada; y (4) tu nombre, dirección y número de teléfono, tu consentimiento a la jurisdicción del tribunal federal de tu distrito (o, si estás fuera de Estados Unidos, de cualquier distrito en el que podamos ser localizados), y tu aceptación de notificación de proceso de la parte que presentó el aviso original. Si recibimos una contranotificación válida, podemos restaurar el material en un plazo de 10 a 14 días hábiles, a menos que el reclamante original presente una acción judicial.
                            </p>
                            <h3 style={h3Style}>8.4 Infractores reincidentes</h3>
                            <p className="fz-font-lg neutral-900 mb-50">
                                En circunstancias apropiadas y a nuestra discreción, terminaremos las cuentas de usuarios que sean infractores reincidentes.
                            </p>

                            <h2 id="nature-of-outputs" className="mb-20" style={{ scrollMarginTop: 140 }}>9. Naturaleza de los Resultados; Sin Asesoría Profesional</h2>
                            <p className="fz-font-lg neutral-900 mb-20">Reconoces y aceptas que:</p>
                            <ul className="mb-50">
                                <li className="fz-font-lg neutral-900"><strong>Los Resultados son estimaciones modeladas y direccionales</strong> producidas mediante métodos probabilísticos y generativos basados en conjuntos de datos públicos. Son información de apoyo a la decisión, no declaraciones de hecho, garantías, ni asesoría profesional.</li>
                                <li className="fz-font-lg neutral-900">Los paneles y encuestados modelados que genera el Servicio <strong>no son personas reales</strong> y no representan respuestas recopiladas de participantes humanos en encuestas. Los Resultados no deben presentarse como investigación primaria humana.</li>
                                <li className="fz-font-lg neutral-900">El Servicio <strong>no predice el comportamiento de ninguna persona específica</strong> y no garantiza ningún resultado de mercado, ingreso, resultado de precios o resultado de negocio en particular.</li>
                                <li className="fz-font-lg neutral-900">Los Resultados pueden contener errores u omisiones y pueden variar entre ejecuciones. Eres responsable de evaluar de forma independiente los Resultados y de cualquier decisión que tomes con base en ellos.</li>
                                <li className="fz-font-lg neutral-900">El Servicio no proporciona asesoría legal, financiera, de inversión, fiscal, contable ni de otro tipo profesional. Debes obtener asesoría de un profesional calificado antes de actuar con base en los Resultados.</li>
                            </ul>

                            <h2 id="intellectual-property" className="mb-20" style={{ scrollMarginTop: 140 }}>10. Propiedad Intelectual</h2>
                            <p className="fz-font-lg neutral-900 mb-20">
                                El Servicio, incluyendo su software, modelos, prompts, interfaz de usuario, diseño, textos, gráficos, y el nombre y logotipo de Fisga, es propiedad nuestra o de nuestros licenciantes y está protegido por las leyes de propiedad intelectual. Salvo por los derechos expresamente otorgados en estos Términos, nos reservamos todos los derechos sobre el Servicio. No puedes usar nuestras marcas sin nuestro consentimiento previo por escrito.
                            </p>
                            <p className="fz-font-lg neutral-900 mb-50">
                                Si nos proporcionas comentarios o sugerencias sobre el Servicio, nos otorgas una licencia perpetua, irrevocable y libre de regalías para usarlos sin restricción ni obligación hacia ti.
                            </p>

                            <h2 id="confidentiality" className="mb-20" style={{ scrollMarginTop: 140 }}>11. Confidencialidad</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                Cada parte puede recibir información de la otra que esté marcada como confidencial o que una persona razonable entendería como confidencial (&quot;Información Confidencial&quot;). La parte receptora usará la Información Confidencial de la parte divulgante únicamente para cumplir con estos Términos y la protegerá con al menos un cuidado razonable. Esta sección no aplica a información que sea pública sin culpa de la parte receptora, que ya le fuera conocida sin deber de confidencialidad, o que haya sido desarrollada de forma independiente. Tratamos tu Contenido del Cliente como tu Información Confidencial.
                            </p>

                            <h2 id="third-party-services" className="mb-20" style={{ scrollMarginTop: 140 }}>12. Servicios de Terceros</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                El Servicio depende de, y puede enlazar a, servicios de terceros, incluyendo proveedores de hospedaje en la nube, bases de datos, modelos, analítica, búsqueda y correo electrónico descritos en nuestra página de <Link href="/es/data-use">Uso y Procesamiento de Datos</Link>. No somos responsables de los servicios de terceros, y tu uso de ellos puede estar sujeto a sus propios términos. Nuestra prestación del Servicio depende de la disponibilidad de estos proveedores.
                            </p>

                            <h2 id="disclaimers" className="mb-20" style={{ scrollMarginTop: 140 }}>13. Renuncias de Garantía</h2>
                            <p className="fz-font-lg neutral-900 mb-50" style={upperStyle}>
                                El Servicio y todos los Resultados se proporcionan &quot;tal cual&quot; y &quot;según disponibilidad,&quot; sin garantías de ningún tipo, ya sean expresas, implícitas o legales. En la máxima medida permitida por la ley, renunciamos a todas las garantías, incluyendo las garantías implícitas de comerciabilidad, idoneidad para un propósito particular, título y no infracción, y cualquier garantía respecto de la exactitud, confiabilidad, integridad, disponibilidad, o de que el Servicio será ininterrumpido o libre de errores. Asumes todo el riesgo derivado de tu uso del Servicio y de tu confianza en los Resultados.
                            </p>

                            <h2 id="limitation-of-liability" className="mb-20" style={{ scrollMarginTop: 140 }}>14. Limitación de Responsabilidad</h2>
                            <p className="fz-font-lg neutral-900 mb-20" style={upperStyle}>
                                En la máxima medida permitida por la ley, ninguna de las partes será responsable por daños indirectos, incidentales, especiales, consecuentes, ejemplares o punitivos, ni por pérdida de ganancias, ingresos, datos o reputación comercial, que surjan de o estén relacionados con estos Términos o el Servicio, incluso si se advirtió de la posibilidad de tales daños.
                            </p>
                            <p className="fz-font-lg neutral-900 mb-20" style={upperStyle}>
                                En la máxima medida permitida por la ley, nuestra responsabilidad total agregada que surja de o esté relacionada con estos Términos o el Servicio no excederá el monto mayor entre (a) las cantidades que nos hayas pagado por el Servicio en los doce meses anteriores al evento que dio origen a la responsabilidad, o (b) cien dólares estadounidenses ($100).
                            </p>
                            <p className="fz-font-lg neutral-900 mb-50">
                                Algunas jurisdicciones no permiten ciertas limitaciones, por lo que algunas de las anteriores pueden no aplicarte.
                            </p>

                            <h2 id="indemnification" className="mb-20" style={{ scrollMarginTop: 140 }}>15. Indemnización</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                Defenderás, indemnizarás y eximirás de responsabilidad a Fisga y a sus directivos, miembros, empleados y agentes frente a cualquier reclamo, daño, responsabilidad, costo y gasto (incluidos honorarios legales razonables) que surjan de o se relacionen con (a) tu Contenido del Cliente, (b) tu uso del Servicio o de los Resultados, (c) tu violación de estos Términos o de cualquier ley o derecho de terceros, o (d) tu representación de los Resultados ante terceros.
                            </p>

                            <h2 id="term-and-termination" className="mb-20" style={{ scrollMarginTop: 140 }}>16. Vigencia y Terminación</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                Estos Términos aplican mientras uses el Servicio. Puedes dejar de usar el Servicio y cerrar tu cuenta en cualquier momento. Podemos suspender o terminar tu acceso, con o sin previo aviso, si incumples estos Términos, si lo exige la ley, o si continuar prestando el Servicio se vuelve impracticable. Al terminar, tu derecho a usar el Servicio finaliza. Las secciones que por su naturaleza deban sobrevivir a la terminación sobrevivirán, incluyendo las Secciones 7, 9, 10, 11, 13, 14, 15, 17 y 19. Pondremos tu Contenido del Cliente a disposición para exportación durante un período limitado después de la terminación, a solicitud, después de lo cual podrá ser eliminado según se describe en nuestra página de Uso y Procesamiento de Datos.
                            </p>

                            <h2 id="dispute-resolution" className="mb-20" style={{ scrollMarginTop: 140 }}>17. Resolución de Disputas; Arbitraje Vinculante; Renuncia a Acciones Colectivas</h2>
                            <div className="p-30 mb-20" style={{ background: "var(--at-neutral-50)", borderLeft: "3px solid var(--at-theme-primary)" }}>
                                <p className="fz-font-lg neutral-900 mb-0">
                                    <strong>Lee esta sección con atención.</strong> Afecta tus derechos legales. Exige que la mayoría de las disputas se resuelvan mediante arbitraje individual y vinculante, y renuncia a tu derecho de participar en una acción colectiva o representativa. Puedes optar por no participar en el arbitraje dentro de los 30 días siguientes, como se describe más abajo.
                                </p>
                            </div>
                            <h3 style={h3Style}>17.1 Resolución informal</h3>
                            <p className="fz-font-lg neutral-900 mb-20">
                                Antes de iniciar un arbitraje, aceptas contactarnos primero en <a href="mailto:hello@fisga.co">hello@fisga.co</a> y darnos 30 días para resolver la disputa de manera informal. La mayoría de los problemas pueden resolverse de esta forma.
                            </p>
                            <h3 style={h3Style}>17.2 Arbitraje vinculante</h3>
                            <p className="fz-font-lg neutral-900 mb-20">
                                Salvo lo indicado en la Sección 17.5, tú y nosotros acordamos que cualquier disputa, reclamo o controversia que surja de o esté relacionada con estos Términos o el Servicio se resolverá mediante arbitraje individual final y vinculante, administrado por la American Arbitration Association (AAA) conforme a sus Reglas de Arbitraje Comercial. El arbitraje se llevará a cabo en el condado de Salt Lake, Utah, o por videoconferencia, y el fallo podrá ser registrado en cualquier tribunal con jurisdicción competente. El árbitro tiene autoridad exclusiva para resolver cualquier disputa sobre la interpretación, aplicabilidad o exigibilidad de este acuerdo de arbitraje.
                            </p>
                            <h3 style={h3Style}>17.3 Renuncia a acciones colectivas</h3>
                            <p className="fz-font-lg neutral-900 mb-20" style={upperStyle}>
                                Tú y nosotros acordamos que cada parte solo puede presentar reclamos contra la otra a título individual, y no como demandante o miembro de una clase en ningún procedimiento colectivo, consolidado o representativo. El árbitro no podrá consolidar los reclamos de más de una persona ni presidir ninguna forma de procedimiento representativo o colectivo.
                            </p>
                            <h3 style={h3Style}>17.4 Exclusión voluntaria en 30 días</h3>
                            <p className="fz-font-lg neutral-900 mb-20">
                                Puedes excluirte del acuerdo de arbitraje de las Secciones 17.2 y 17.3 enviando un correo a <a href="mailto:hello@fisga.co">hello@fisga.co</a> dentro de los 30 días siguientes a tu primera aceptación de estos Términos, indicando tu nombre, el correo de tu cuenta, y una declaración clara de que te excluyes del arbitraje. Excluirte no afecta ninguna otra parte de estos Términos.
                            </p>
                            <h3 style={h3Style}>17.5 Excepciones</h3>
                            <p className="fz-font-lg neutral-900 mb-20">
                                Cualquiera de las partes puede presentar una acción individual en un tribunal de reclamos menores, y cualquiera de las partes puede solicitar medidas cautelares o equitativas ante un tribunal con jurisdicción competente para proteger su propiedad intelectual o Información Confidencial. Si la renuncia a acciones colectivas de la Sección 17.3 se considera inaplicable respecto de un reclamo en particular, ese reclamo se separará y se resolverá en un tribunal, y el resto de esta Sección permanecerá vigente.
                            </p>
                            <h3 style={h3Style}>17.6 Ley aplicable</h3>
                            <p className="fz-font-lg neutral-900 mb-50">
                                Estos Términos y cualquier disputa se rigen por las leyes del Estado de Utah, sin consideración a sus normas de conflicto de leyes. Sujeto al acuerdo de arbitraje anterior, los tribunales estatales y federales ubicados en el condado de Salt Lake, Utah tienen jurisdicción exclusiva sobre cualquier disputa no sujeta a arbitraje, y consientes su jurisdicción y sede.
                            </p>

                            <h2 id="changes-to-terms" className="mb-20" style={{ scrollMarginTop: 140 }}>18. Cambios a Estos Términos</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                Podemos actualizar estos Términos de vez en cuando. Si hacemos cambios materiales, actualizaremos la fecha de &quot;Última actualización&quot; y daremos aviso razonable, como por correo electrónico o un aviso dentro del Servicio. Los cambios entran en vigor al publicarse, salvo que se indique lo contrario. Tu uso continuado del Servicio después de que los cambios entren en vigor significa que aceptas los Términos actualizados.
                            </p>

                            <h2 id="general" className="mb-20" style={{ scrollMarginTop: 140 }}>19. Disposiciones Generales</h2>
                            <p className="fz-font-lg neutral-900 mb-20"><strong>Acuerdo completo.</strong> Estos Términos, la Política de Privacidad, la página de Uso y Procesamiento de Datos, y cualquier Formulario de Pedido constituyen el acuerdo completo entre tú y nosotros respecto del Servicio y sustituyen los acuerdos previos sobre esa materia.</p>
                            <p className="fz-font-lg neutral-900 mb-20"><strong>Cesión.</strong> No puedes ceder estos Términos sin nuestro consentimiento previo por escrito. Nosotros podemos cederlos en relación con una fusión, adquisición o venta de activos.</p>
                            <p className="fz-font-lg neutral-900 mb-20"><strong>Divisibilidad.</strong> Si alguna disposición se considera inaplicable, el resto permanece vigente.</p>
                            <p className="fz-font-lg neutral-900 mb-20"><strong>Sin renuncia.</strong> Nuestra falta de exigir el cumplimiento de alguna disposición no constituye una renuncia a ella.</p>
                            <p className="fz-font-lg neutral-900 mb-20"><strong>Fuerza mayor.</strong> No somos responsables por retrasos o incumplimientos causados por eventos fuera de nuestro control razonable.</p>
                            <p className="fz-font-lg neutral-900 mb-20"><strong>Notificaciones.</strong> Podemos enviarte notificaciones por correo electrónico o a través del Servicio. Puedes enviarnos notificaciones al contacto indicado abajo.</p>
                            <p className="fz-font-lg neutral-900 mb-50"><strong>Relación entre las partes.</strong> Las partes son contratistas independientes. Estos Términos no crean ninguna relación de sociedad, agencia o empleo.</p>

                            <h2 id="contact" className="mb-20" style={{ scrollMarginTop: 140 }}>20. Contacto</h2>
                            <p className="fz-font-lg neutral-900 mb-0">
                                Fisga<br />
                                2720 S W Temple St<br />
                                South Salt Lake, UT 84115<br />
                                Estados Unidos<br />
                                General: <a href="mailto:hello@fisga.co">hello@fisga.co</a><br />
                                Derechos de autor/DMCA: <a href="mailto:hello@fisga.co">hello@fisga.co</a>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
