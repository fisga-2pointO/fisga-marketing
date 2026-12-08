import Link from "next/link";
import Layout from "@/components/layout/Layout";
import RevealText from "@/components/effects/RevealText";

export const metadata = {
    title: "Política de Privacidad | Fisga",
    description: "Cómo Fisga recopila, usa, comparte y protege la información en relación con la plataforma Fisga.",
    alternates: {
        canonical: "https://www.fisga.co/es/privacy-policy",
        languages: { en: "https://www.fisga.co/privacy-policy", es: "https://www.fisga.co/es/privacy-policy" },
    },
};

const thStyle = {
    textAlign: "left" as const,
    padding: "10px 14px",
    borderBottom: "1px solid var(--at-neutral-100)",
    background: "var(--at-neutral-50)",
    fontWeight: 700,
    fontSize: 12,
    letterSpacing: "0.04em",
    color: "var(--at-neutral-900)",
};

const tdStyle = {
    textAlign: "left" as const,
    padding: "10px 14px",
    borderBottom: "1px solid var(--at-neutral-100)",
    verticalAlign: "top" as const,
    fontSize: 14,
    color: "var(--at-neutral-900)",
};

const tocItems = [
    { id: "scope-and-roles", label: "Alcance y Roles" },
    { id: "information-we-collect", label: "Información Que Recopilamos" },
    { id: "how-we-use-information", label: "Cómo Usamos la Información" },
    { id: "ai-processing", label: "Procesamiento con IA de Tu Contenido" },
    { id: "how-we-share-information", label: "Cómo Compartimos la Información" },
    { id: "subprocessors", label: "Subprocesadores" },
    { id: "cookies-and-analytics", label: "Cookies y Analítica" },
    { id: "data-retention", label: "Retención de Datos" },
    { id: "data-security", label: "Seguridad de los Datos" },
    { id: "data-location", label: "Ubicación de los Datos" },
    { id: "your-rights", label: "Tus Opciones y Derechos" },
    { id: "childrens-privacy", label: "Privacidad de Menores" },
    { id: "changes-to-policy", label: "Cambios a Esta Política" },
    { id: "contact-us", label: "Contáctanos" },
];

const SUBPROCESSORS = [
    { provider: "OpenAI", purpose: "APIs de modelos de IA para generación de paneles y funciones de contenido" },
    { provider: "Anthropic", purpose: "APIs de modelos de IA para funciones de la plataforma y del asistente" },
    { provider: "Supabase", purpose: "Base de datos y almacenamiento de datos de cuenta y Contenido del Cliente" },
    { provider: "Railway", purpose: "Hospedaje y despliegue de la aplicación" },
    { provider: "Langfuse", purpose: "Gestión de prompts y observabilidad/telemetría de solicitudes" },
    { provider: "SerpAPI (datos de Google Trends)", purpose: "Señales de búsqueda y tendencias de terceros" },
    { provider: "Resend", purpose: "Entrega de correos transaccionales y de notificación" },
    { provider: "[Procesador de pagos]", purpose: "Procesamiento de pagos y facturación" },
];

export default function PrivacyPolicyPageEs() {
    return (
        <Layout headerStyle={7} footerStyle={7} headerProps={{ forceLogo: "white" }} locale="es" altHref="/privacy-policy">
            <div className="cs-hero bg-neutral-950 pt-160 pb-100">
                <div className="container-2200 px-lg-5 px-3">
                    <p className="cs-eyebrow text-uppercase mb-4">Legal</p>
                    <h1 className="cs-hero__title mb-0 reveal-text">
                        <RevealText>Política de Privacidad.</RevealText>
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
                                Esta Política de Privacidad explica cómo Fisga (&quot;Fisga,&quot; &quot;nosotros&quot; o &quot;nuestro&quot;) recopila, usa, comparte y protege la información en relación con la plataforma Fisga en fisga.co y los servicios relacionados (el &quot;Servicio&quot;).
                            </p>

                            <div className="p-30 mb-50" style={{ background: "var(--at-neutral-50)", borderLeft: "3px solid var(--at-theme-primary)" }}>
                                <p className="fz-font-lg neutral-900 mb-0">
                                    Fisga es una herramienta de negocio usada por organizaciones. Actuamos como <strong>proveedor de servicios y encargado del tratamiento de datos</strong> para los documentos y el contenido que nuestros clientes cargan. No vendemos información personal y no usamos el contenido de los clientes para entrenar modelos de IA de terceros. Ver Secciones 4 y 6.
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

                            <h2 id="scope-and-roles" className="mb-20" style={{ scrollMarginTop: 140 }}>1. Alcance y Roles</h2>
                            <p className="fz-font-lg neutral-900 mb-20">
                                Esta Política cubre la información que procesamos cuando visitas fisga.co, creas una cuenta o usas el Servicio.
                            </p>
                            <p className="fz-font-lg neutral-900 mb-50">
                                Para datos de cuenta, facturación y del sitio web, actuamos como la parte que determina cómo se usan los datos (un &quot;responsable del tratamiento&quot;). Para los documentos, briefs y demás contenido que un cliente carga para ejecutar estudios (&quot;Contenido del Cliente&quot;), actuamos como &quot;proveedor de servicios&quot; o &quot;encargado del tratamiento&quot; en nombre del cliente, y manejamos ese contenido según las instrucciones del cliente y nuestras páginas de <Link href="/es/terms-of-service">Términos de Servicio</Link> y <Link href="/es/data-use">Uso y Procesamiento de Datos</Link>. Si eres una persona cuya información aparece en Contenido del Cliente, dirige tus solicitudes de privacidad al cliente que controla esos datos.
                            </p>

                            <h2 id="information-we-collect" className="mb-20" style={{ scrollMarginTop: 140 }}>2. Información Que Recopilamos</h2>
                            <h3 style={{ fontSize: 16, fontWeight: 700, color: "var(--at-neutral-900)", marginTop: 0, marginBottom: 10 }}>2.1 Información que tú proporcionas</h3>
                            <ul className="mb-30">
                                <li className="fz-font-lg neutral-900"><strong>Información de cuenta</strong> como tu nombre, correo electrónico de negocio, organización, rol y contraseña.</li>
                                <li className="fz-font-lg neutral-900"><strong>Contenido del Cliente</strong> que cargas o envías, incluyendo documentos, briefs, parámetros de estudio y prompts. El Contenido del Cliente puede contener información personal si decides incluirla.</li>
                                <li className="fz-font-lg neutral-900"><strong>Comunicaciones</strong> que nos envías, como solicitudes de soporte y correos electrónicos.</li>
                                <li className="fz-font-lg neutral-900"><strong>Detalles de facturación.</strong> Los pagos son procesados por nuestro procesador de pagos. Recibimos información de facturación limitada como tu plan, el estado de la transacción y los últimos cuatro dígitos de tu tarjeta. No almacenamos números completos de tarjetas de pago.</li>
                            </ul>
                            <h3 style={{ fontSize: 16, fontWeight: 700, color: "var(--at-neutral-900)", marginTop: 30, marginBottom: 10 }}>2.2 Información que recopilamos automáticamente</h3>
                            <ul className="mb-50">
                                <li className="fz-font-lg neutral-900"><strong>Datos de uso y telemetría</strong> sobre cómo interactúas con el Servicio, incluyendo solicitudes a nuestras funciones de chat y estudios, marcas de tiempo, uso de funciones, créditos consumidos, y metadatos de prompts y respuestas capturados mediante nuestras herramientas de modelos y observabilidad.</li>
                                <li className="fz-font-lg neutral-900"><strong>Datos de dispositivo y registro</strong> como dirección IP, tipo de navegador, páginas vistas e información de diagnóstico.</li>
                                <li className="fz-font-lg neutral-900"><strong>Cookies y tecnologías similares</strong> como se describe en la Sección 7.</li>
                            </ul>

                            <h2 id="how-we-use-information" className="mb-20" style={{ scrollMarginTop: 140 }}>3. Cómo Usamos la Información</h2>
                            <p className="fz-font-lg neutral-900 mb-20">Usamos la información para:</p>
                            <ul className="mb-50">
                                <li className="fz-font-lg neutral-900">proporcionar, operar, asegurar y mantener el Servicio y generar los Resultados que solicitas;</li>
                                <li className="fz-font-lg neutral-900">crear y administrar tu cuenta y autenticarte;</li>
                                <li className="fz-font-lg neutral-900">procesar pagos y administrar suscripciones;</li>
                                <li className="fz-font-lg neutral-900">monitorear, depurar y mejorar la calidad, confiabilidad y rendimiento del Servicio, incluyendo mediante telemetría de solicitudes;</li>
                                <li className="fz-font-lg neutral-900">comunicarnos contigo sobre el Servicio, incluyendo mensajes de soporte, seguridad y administrativos;</li>
                                <li className="fz-font-lg neutral-900">detectar, prevenir y abordar fraude, abuso e incidentes de seguridad;</li>
                                <li className="fz-font-lg neutral-900">cumplir con obligaciones legales y hacer cumplir nuestros acuerdos.</li>
                            </ul>

                            <h2 id="ai-processing" className="mb-20" style={{ scrollMarginTop: 140 }}>4. Procesamiento con IA de Tu Contenido</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                Para generar Resultados, enviamos tus entradas y el Contenido del Cliente relevante a proveedores externos de inteligencia artificial a través de sus interfaces de programación de aplicaciones (APIs). Usamos estos proveedores bajo términos que les permiten procesar tu contenido únicamente para prestarnos el servicio a nosotros, y que no les permiten usar tu contenido para entrenar sus modelos. También usamos una herramienta de observabilidad y gestión de prompts para registrar solicitudes y respuestas, de modo que podamos operar, depurar y mejorar el Servicio. No usamos tu Contenido del Cliente para entrenar nuestros propios modelos fundacionales ni los de terceros. Los proveedores de IA y demás subprocesadores que usamos se enumeran en la Sección 6 y en nuestra página de <Link href="/es/data-use">Uso y Procesamiento de Datos</Link>.
                            </p>

                            <h2 id="how-we-share-information" className="mb-20" style={{ scrollMarginTop: 140 }}>5. Cómo Compartimos la Información</h2>
                            <p className="fz-font-lg neutral-900 mb-20">Compartimos información únicamente de las siguientes formas:</p>
                            <ul className="mb-20">
                                <li className="fz-font-lg neutral-900"><strong>Subprocesadores.</strong> Con los proveedores de servicios enumerados en la Sección 6, quienes procesan datos en nuestro nombre para prestar el Servicio, bajo contratos que les exigen protegerlos.</li>
                                <li className="fz-font-lg neutral-900"><strong>Asuntos legales y de seguridad.</strong> Cuando lo exija la ley, un proceso legal o una solicitud gubernamental, o para proteger los derechos, la propiedad o la seguridad de Fisga, nuestros usuarios o el público.</li>
                                <li className="fz-font-lg neutral-900"><strong>Transferencias de negocio.</strong> En relación con una fusión, adquisición, financiamiento o venta de activos, sujeto a esta Política.</li>
                                <li className="fz-font-lg neutral-900"><strong>Por tu indicación.</strong> Cuando nos pides compartir información o hacerla disponible a otros a través del Servicio.</li>
                            </ul>
                            <p className="fz-font-lg neutral-900 mb-50">
                                No vendemos información personal ni la compartimos para publicidad conductual entre contextos.
                            </p>

                            <h2 id="subprocessors" className="mb-20" style={{ scrollMarginTop: 140 }}>6. Subprocesadores</h2>
                            <p className="fz-font-lg neutral-900 mb-20">
                                Dependemos de los siguientes subprocesadores para prestar el Servicio. Se mantiene una lista actualizada en nuestra página de <Link href="/es/data-use">Uso y Procesamiento de Datos</Link>.
                            </p>
                            <div style={{ border: "1px solid var(--at-neutral-100)", borderRadius: 8, overflow: "hidden", margin: "0 0 50px", overflowX: "auto" as const }}>
                                <table style={{ width: "100%", borderCollapse: "collapse" as const }}>
                                    <thead>
                                        <tr>
                                            <th style={thStyle}>Proveedor</th>
                                            <th style={thStyle}>Propósito</th>
                                            <th style={thStyle}>Ubicación</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {SUBPROCESSORS.map((row) => (
                                            <tr key={row.provider}>
                                                <td style={tdStyle}>{row.provider}</td>
                                                <td style={tdStyle}>{row.purpose}</td>
                                                <td style={tdStyle}>Estados Unidos</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            <h2 id="cookies-and-analytics" className="mb-20" style={{ scrollMarginTop: 140 }}>7. Cookies y Analítica</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                Usamos cookies y tecnologías similares que son necesarias para operar el Servicio (por ejemplo, para mantener tu sesión iniciada) y, cuando corresponde, para entender el uso y mejorar el Servicio. Puedes controlar las cookies mediante la configuración de tu navegador, aunque desactivar algunas puede afectar la funcionalidad.
                            </p>

                            <h2 id="data-retention" className="mb-20" style={{ scrollMarginTop: 140 }}>8. Retención de Datos</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                Retenemos la información de cuenta mientras tu cuenta esté activa y según sea necesario para prestar el Servicio. Retenemos el Contenido del Cliente hasta que lo elimines o tu cuenta se cierre, después de lo cual se elimina de los sistemas activos y se retira de las copias de seguridad dentro de un período limitado, salvo que debamos conservarlo para cumplir con la ley, resolver disputas o hacer cumplir acuerdos. Los datos de uso y de registro se conservan por un período limitado para fines de seguridad, depuración y analítica.
                            </p>

                            <h2 id="data-security" className="mb-20" style={{ scrollMarginTop: 140 }}>9. Seguridad de los Datos</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                Usamos medidas administrativas, técnicas y organizativas diseñadas para proteger la información, incluyendo cifrado en tránsito, controles de acceso y seguridad de bases de datos basada en roles, y acceso restringido a los sistemas de producción. Ningún método de transmisión o almacenamiento es completamente seguro, y no podemos garantizar seguridad absoluta. Los detalles están en nuestra página de <Link href="/es/data-use">Uso y Procesamiento de Datos</Link>.
                            </p>

                            <h2 id="data-location" className="mb-20" style={{ scrollMarginTop: 140 }}>10. Ubicación de los Datos</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                Nosotros y nuestros subprocesadores almacenamos y procesamos información en Estados Unidos. Si accedes al Servicio desde fuera de Estados Unidos, entiendes que tu información será procesada en Estados Unidos, donde las leyes de protección de datos pueden diferir de las de tu ubicación.
                            </p>

                            <h2 id="your-rights" className="mb-20" style={{ scrollMarginTop: 140 }}>11. Tus Opciones y Derechos</h2>
                            <p className="fz-font-lg neutral-900 mb-20">
                                Según tu rol y ubicación, es posible que tengas derechos para acceder, corregir, eliminar u obtener una copia de la información personal que mantenemos sobre ti, y para oponerte o restringir cierto procesamiento. Para ejercer estos derechos, contáctanos en <a href="mailto:hello@fisga.co">hello@fisga.co</a>. Responderemos según lo exija la ley aplicable. Si tu información aparece en el Contenido del Cliente de un cliente, remitiremos tu solicitud a ese cliente.
                            </p>
                            <p className="fz-font-lg neutral-900 mb-50">
                                <strong>Derechos de privacidad de estados de EE. UU.</strong> Algunos estados de EE. UU. otorgan a sus residentes derechos sobre su información personal, incluyendo derechos de acceso, eliminación, corrección y de optar por no participar en la venta o el intercambio de información personal. No vendemos ni compartimos información personal para publicidad conductual entre contextos. Para hacer una solicitud, escribe a <a href="mailto:hello@fisga.co">hello@fisga.co</a>. No te discriminaremos por ejercer estos derechos.
                            </p>

                            <h2 id="childrens-privacy" className="mb-20" style={{ scrollMarginTop: 140 }}>12. Privacidad de Menores</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                El Servicio es para uso empresarial y no está dirigido a menores. No recopilamos a sabiendas información personal de personas menores de 18 años. Si crees que un menor nos ha proporcionado información personal, contáctanos y la eliminaremos.
                            </p>

                            <h2 id="changes-to-policy" className="mb-20" style={{ scrollMarginTop: 140 }}>13. Cambios a Esta Política</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                Podemos actualizar esta Política de vez en cuando. Si hacemos cambios materiales, actualizaremos la fecha de &quot;Última actualización&quot; y daremos aviso razonable. Tu uso continuado del Servicio después de que los cambios entren en vigor significa que aceptas la Política actualizada.
                            </p>

                            <h2 id="contact-us" className="mb-20" style={{ scrollMarginTop: 140 }}>14. Contáctanos</h2>
                            <p className="fz-font-lg neutral-900 mb-0">
                                Fisga<br />
                                2720 S W Temple St<br />
                                South Salt Lake, UT 84115<br />
                                Estados Unidos<br />
                                Privacidad: <a href="mailto:hello@fisga.co">hello@fisga.co</a>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
