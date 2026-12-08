import Link from "next/link";
import Layout from "@/components/layout/Layout";
import RevealText from "@/components/effects/RevealText";

export const metadata = {
    title: "Uso y Procesamiento de Datos | Fisga",
    description: "Qué datos procesa la plataforma Fisga, quién los procesa, dónde se almacenan, cómo se protegen, y las responsabilidades del cliente.",
    alternates: {
        canonical: "https://www.fisga.co/es/data-use",
        languages: { en: "https://www.fisga.co/data-use", es: "https://www.fisga.co/es/data-use" },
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
    { id: "roles", label: "Roles" },
    { id: "data-we-process", label: "Datos Que Procesamos" },
    { id: "purpose-and-scope", label: "Finalidad y Alcance" },
    { id: "subprocessors", label: "Subprocesadores" },
    { id: "no-model-training", label: "Sin Entrenamiento de Modelos con Tu Contenido" },
    { id: "security-measures", label: "Medidas de Seguridad" },
    { id: "data-residency", label: "Residencia de los Datos" },
    { id: "retention-and-deletion", label: "Retención y Eliminación" },
    { id: "incident-notification", label: "Notificación de Incidentes" },
    { id: "customer-responsibilities", label: "Responsabilidades del Cliente" },
    { id: "dpa", label: "Anexo de Procesamiento de Datos" },
    { id: "changes-and-contact", label: "Cambios y Contacto" },
];

const DATA_CATEGORIES = [
    { category: "Datos de cuenta", examples: "Nombre, correo electrónico laboral, organización, rol, credenciales con hash", role: "Responsable del tratamiento" },
    { category: "Contenido del Cliente", examples: "Documentos cargados, briefs, parámetros de estudio, prompts, y cualquier información personal que el cliente decida incluir", role: "Encargado del tratamiento" },
    { category: "Resultados Generados", examples: "Paneles modelados, análisis e informes generados a partir de los datos proporcionados por el cliente", role: "Encargado del tratamiento" },
    { category: "Uso y telemetría", examples: "Solicitudes a las funciones de estudio y chat, marcas de tiempo, créditos utilizados, metadatos de prompts y respuestas, diagnósticos", role: "Responsable del tratamiento" },
    { category: "Datos de facturación", examples: "Plan, estado de la transacción, últimos cuatro dígitos de la tarjeta (los datos completos de la tarjeta los maneja el procesador de pagos)", role: "Responsable del tratamiento" },
    { category: "Datos de registro y de dispositivo", examples: "Dirección IP, tipo de navegador, registros de acceso", role: "Responsable del tratamiento" },
];

const SUBPROCESSORS = [
    { name: "OpenAI", fn: "APIs de modelos de IA (generación de paneles, funciones de contenido)", data: "Entradas y el Contenido del Cliente relevante enviado para la generación" },
    { name: "Anthropic", fn: "APIs de modelos de IA (funciones de la plataforma y del asistente)", data: "Entradas y el Contenido del Cliente relevante enviado para la generación" },
    { name: "Supabase", fn: "Base de datos y almacenamiento de archivos", data: "Datos de cuenta, Contenido del Cliente, Resultados" },
    { name: "Railway", fn: "Alojamiento y despliegue de la aplicación", data: "Tráfico de la aplicación y datos en tiempo de ejecución" },
    { name: "Langfuse", fn: "Gestión de prompts y observabilidad/telemetría", data: "Metadatos y contenido de los prompts y respuestas de las solicitudes" },
    { name: "SerpAPI", fn: "Señales de búsqueda y tendencias de terceros (Google Trends)", data: "Términos de búsqueda derivados de la configuración del estudio" },
    { name: "Resend", fn: "Correo electrónico transaccional y de notificaciones", data: "Correo electrónico del destinatario y contenido del mensaje" },
    { name: "[Procesador de pagos]", fn: "Pagos y facturación", data: "Datos de facturación y de pago" },
];

export default function DataUsePage() {
    return (
        <Layout headerStyle={7} footerStyle={7} headerProps={{ forceLogo: "white" }} locale="es" altHref="/data-use">
            <div className="cs-hero bg-neutral-950 pt-160 pb-100">
                <div className="container-2200 px-lg-5 px-3">
                    <p className="cs-eyebrow text-uppercase mb-4">Legal</p>
                    <h1 className="cs-hero__title mb-0 reveal-text">
                        <RevealText>Uso y Procesamiento de Datos.</RevealText>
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
                                Esta p&aacute;gina explica, en t&eacute;rminos pr&aacute;cticos, qu&eacute; datos procesa la plataforma Fisga, qui&eacute;n los procesa, d&oacute;nde se almacenan, c&oacute;mo se protegen, y de qu&eacute; somos responsables nosotros y de qu&eacute; son responsables nuestros clientes. Complementa nuestros <Link href="/es/terms-of-service">T&eacute;rminos de Servicio</Link> y nuestra <Link href="/es/privacy-policy">Pol&iacute;tica de Privacidad</Link>, y est&aacute; escrita para compradores, equipos de seguridad y equipos de adquisiciones.
                            </p>

                            <div className="p-30 mb-50" style={{ background: "var(--at-neutral-50)", borderLeft: "3px solid var(--at-theme-primary)" }}>
                                <p className="fz-font-lg neutral-900 mb-0">
                                    <strong>La versi&oacute;n breve.</strong> Fisga procesa el contenido del cliente &uacute;nicamente para ejecutar los estudios que solicitas. Los datos se almacenan en Estados Unidos. No vendemos datos y no usamos tu contenido para entrenar modelos de IA. Un Anexo de Procesamiento de Datos est&aacute; disponible para clientes contractuales que lo soliciten.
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

                            <h2 id="roles" className="mb-20" style={{ scrollMarginTop: 140 }}>1. Roles</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                Para los documentos, briefs, configuraciones de estudio y dem&aacute;s materiales que un cliente carga (&quot;Contenido del Cliente&quot;), Fisga act&uacute;a como proveedor de servicios y encargado del tratamiento. El cliente decide qu&eacute; carga y con qu&eacute; finalidad, y nosotros procesamos ese contenido en nombre del cliente y conforme a sus instrucciones. Para los datos de cuenta, facturaci&oacute;n y anal&iacute;tica del sitio web, actuamos como responsable del tratamiento. Esta distinci&oacute;n se describe en nuestra <Link href="/es/privacy-policy">Pol&iacute;tica de Privacidad</Link>.
                            </p>

                            <h2 id="data-we-process" className="mb-20" style={{ scrollMarginTop: 140 }}>2. Datos Que Procesamos</h2>
                            <div style={{ border: "1px solid var(--at-neutral-100)", borderRadius: 8, overflow: "hidden", margin: "0 0 20px", overflowX: "auto" as const }}>
                                <table style={{ width: "100%", borderCollapse: "collapse" as const }}>
                                    <thead>
                                        <tr>
                                            <th style={thStyle}>Categor&iacute;a</th>
                                            <th style={thStyle}>Ejemplos</th>
                                            <th style={thStyle}>Rol</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {DATA_CATEGORIES.map((row) => (
                                            <tr key={row.category}>
                                                <td style={tdStyle}>{row.category}</td>
                                                <td style={tdStyle}>{row.examples}</td>
                                                <td style={tdStyle}>{row.role}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            <p className="fz-font-lg neutral-900 mb-50">
                                Los conjuntos de datos de referencia en los que se basa el modelado (datos de hogares, gasto, empleo y salud) son fuentes de datos p&uacute;blicas y no contienen tu Contenido del Cliente.
                            </p>

                            <h2 id="purpose-and-scope" className="mb-20" style={{ scrollMarginTop: 140 }}>3. Finalidad y Alcance</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                Procesamos el Contenido del Cliente &uacute;nicamente para prestar el Servicio: para ejecutar los estudios que configuras, generar Resultados, y almacenar y poner esos Resultados a tu disposici&oacute;n. Tambi&eacute;n procesamos datos operativos para proteger, mantener, depurar y mejorar el Servicio. No usamos el Contenido del Cliente para publicidad, y no lo vendemos.
                            </p>

                            <h2 id="subprocessors" className="mb-20" style={{ scrollMarginTop: 140 }}>4. Subprocesadores</h2>
                            <p className="fz-font-lg neutral-900 mb-20">
                                Contratamos a los siguientes subprocesadores para prestar el Servicio. Cada uno est&aacute; sujeto a obligaciones contractuales de proteger los datos y de procesarlos &uacute;nicamente para prestarnos su servicio.
                            </p>
                            <div style={{ border: "1px solid var(--at-neutral-100)", borderRadius: 8, overflow: "hidden", margin: "0 0 20px", overflowX: "auto" as const }}>
                                <table style={{ width: "100%", borderCollapse: "collapse" as const }}>
                                    <thead>
                                        <tr>
                                            <th style={thStyle}>Subprocesador</th>
                                            <th style={thStyle}>Funci&oacute;n</th>
                                            <th style={thStyle}>Datos procesados</th>
                                            <th style={thStyle}>Ubicaci&oacute;n</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {SUBPROCESSORS.map((row) => (
                                            <tr key={row.name}>
                                                <td style={tdStyle}>{row.name}</td>
                                                <td style={tdStyle}>{row.fn}</td>
                                                <td style={tdStyle}>{row.data}</td>
                                                <td style={tdStyle}>Estados Unidos</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            <p className="fz-font-lg neutral-900 mb-50">
                                Podemos actualizar esta lista a medida que evoluciona nuestra infraestructura. Para clientes contractuales, notificaremos con antelaci&oacute;n la incorporaci&oacute;n de nuevos subprocesadores cuando el Anexo de Procesamiento de Datos as&iacute; lo exija.
                            </p>

                            <h2 id="no-model-training" className="mb-20" style={{ scrollMarginTop: 140 }}>5. Sin Entrenamiento de Modelos con Tu Contenido</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                Accedemos a proveedores de IA a trav&eacute;s de sus niveles de API bajo t&eacute;rminos que no les permiten usar tu contenido para entrenar sus modelos. No usamos el Contenido del Cliente para entrenar nuestros propios modelos fundacionales ni los de terceros. El Contenido del Cliente se usa para generar los Resultados que solicitas y para operar y depurar el Servicio, no para construir modelos de prop&oacute;sito general.
                            </p>

                            <h2 id="security-measures" className="mb-20" style={{ scrollMarginTop: 140 }}>6. Medidas de Seguridad</h2>
                            <ul className="mb-20">
                                <li className="fz-font-lg neutral-900"><strong>Cifrado en tr&aacute;nsito</strong> mediante TLS para los datos que se mueven entre tu navegador, nuestros sistemas y nuestros subprocesadores.</li>
                                <li className="fz-font-lg neutral-900"><strong>Cifrado en reposo</strong> para los datos almacenados, en la capa de base de datos y almacenamiento que proveen nuestros proveedores de hosting y base de datos.</li>
                                <li className="fz-font-lg neutral-900"><strong>Controles de acceso</strong>, incluyendo autenticaci&oacute;n, permisos basados en roles, y seguridad a nivel de fila en la base de datos para separar los datos de cada cliente.</li>
                                <li className="fz-font-lg neutral-900"><strong>Acceso de privilegio m&iacute;nimo</strong> a los sistemas de producci&oacute;n, restringido al personal que lo necesita para operar el Servicio.</li>
                                <li className="fz-font-lg neutral-900"><strong>Gesti&oacute;n de secretos</strong> para llaves de API y credenciales, mantenidas fuera del control de versiones.</li>
                                <li className="fz-font-lg neutral-900"><strong>Monitoreo y registro</strong> para detectar e investigar anomal&iacute;as y errores.</li>
                            </ul>
                            <p className="fz-font-lg neutral-900 mb-50">
                                Ning&uacute;n sistema es perfectamente seguro. Seguimos mejorando nuestros controles a medida que el producto madura.
                            </p>

                            <h2 id="data-residency" className="mb-20" style={{ scrollMarginTop: 140 }}>7. Residencia de los Datos</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                El Contenido del Cliente, los datos de cuenta y los Resultados se almacenan y procesan en Estados Unidos. Nuestros subprocesadores procesan datos en Estados Unidos, seg&uacute;n se indica en la Secci&oacute;n 4.
                            </p>

                            <h2 id="retention-and-deletion" className="mb-20" style={{ scrollMarginTop: 140 }}>8. Retenci&oacute;n y Eliminaci&oacute;n</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                Conservamos el Contenido del Cliente mientras dure tu cuenta o hasta que lo elimines. Cuando eliminas contenido o cierras tu cuenta, se elimina de los sistemas activos y se purga de las copias de seguridad dentro de un plazo limitado, salvo que su conservaci&oacute;n sea necesaria para cumplir con la ley, resolver disputas o hacer valer nuestros acuerdos. Al terminar la relaci&oacute;n, ponemos el Contenido del Cliente a disposici&oacute;n para su exportaci&oacute;n durante un plazo limitado, a solicitud, antes de eliminarlo. Los clientes contractuales pueden acordar t&eacute;rminos espec&iacute;ficos de retenci&oacute;n y eliminaci&oacute;n en un Formulario de Pedido o en un Anexo de Procesamiento de Datos.
                            </p>

                            <h2 id="incident-notification" className="mb-20" style={{ scrollMarginTop: 140 }}>9. Notificaci&oacute;n de Incidentes</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                Si tomamos conocimiento de un incidente de seguridad que comprometa la confidencialidad, integridad o disponibilidad del Contenido del Cliente, notificaremos a los clientes afectados sin demora injustificada y proporcionaremos la informaci&oacute;n razonablemente disponible para ayudar al cliente a cumplir con sus propias obligaciones. Los plazos espec&iacute;ficos pueden establecerse en un Anexo de Procesamiento de Datos.
                            </p>

                            <h2 id="customer-responsibilities" className="mb-20" style={{ scrollMarginTop: 140 }}>10. Responsabilidades del Cliente</h2>
                            <p className="fz-font-lg neutral-900 mb-20">Dado que t&uacute; controlas lo que cargas, eres responsable de:</p>
                            <ul className="mb-50">
                                <li className="fz-font-lg neutral-900">contar con los derechos y permisos necesarios para cargar tu Contenido del Cliente y para que nosotros lo procesemos;</li>
                                <li className="fz-font-lg neutral-900">no cargar datos regulados o altamente sensibles (como informaci&oacute;n de salud protegida, identificadores emitidos por el gobierno, o n&uacute;meros completos de tarjetas de pago) a menos que hayamos acordado por escrito recibirlos;</li>
                                <li className="fz-font-lg neutral-900">configurar adecuadamente el acceso dentro de tu organizaci&oacute;n y gestionar a tus usuarios y sus permisos;</li>
                                <li className="fz-font-lg neutral-900">proporcionar los avisos correspondientes y obtener los consentimientos necesarios de las personas cuya informaci&oacute;n incluyas en el Contenido del Cliente;</li>
                                <li className="fz-font-lg neutral-900">usar los Resultados de manera responsable y conforme a nuestros <Link href="/es/terms-of-service">T&eacute;rminos de Servicio</Link>, incluyendo no presentar los Resultados como resultados de encuestas humanas ni como predicciones garantizadas.</li>
                            </ul>

                            <h2 id="dpa" className="mb-20" style={{ scrollMarginTop: 140 }}>11. Anexo de Procesamiento de Datos</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                Los clientes contractuales que necesiten un Anexo de Procesamiento de Datos (DPA), un compromiso de notificaci&oacute;n de subprocesadores, o que se complete un cuestionario de seguridad, pueden solicitarlo a <a href="mailto:hello@fisga.co">hello@fisga.co</a>. Con gusto apoyamos las revisiones de adquisiciones y de seguridad de proveedores.
                            </p>

                            <h2 id="changes-and-contact" className="mb-20" style={{ scrollMarginTop: 140 }}>12. Cambios y Contacto</h2>
                            <p className="fz-font-lg neutral-900 mb-20">
                                Podemos actualizar esta p&aacute;gina a medida que cambian el Servicio y nuestra infraestructura. Los cambios importantes se reflejar&aacute;n en la fecha de &quot;&Uacute;ltima actualizaci&oacute;n&quot; indicada arriba.
                            </p>
                            <p className="fz-font-lg neutral-900 mb-0">
                                Fisga<br />
                                2720 S W Temple St<br />
                                South Salt Lake, UT 84115<br />
                                Estados Unidos<br />
                                Datos y privacidad: <a href="mailto:hello@fisga.co">hello@fisga.co</a><br />
                                Seguridad: <a href="mailto:hello@fisga.co">hello@fisga.co</a>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
