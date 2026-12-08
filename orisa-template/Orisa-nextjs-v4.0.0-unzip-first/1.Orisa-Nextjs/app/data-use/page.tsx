import Link from "next/link";
import Layout from "@/components/layout/Layout";
import RevealText from "@/components/effects/RevealText";

export const metadata = {
    title: "Data Use and Processing | Fisga",
    description: "What data the Fisga platform processes, who processes it, where it lives, how it is protected, and customer responsibilities.",
    alternates: {
        canonical: "https://www.fisga.co/data-use",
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
    { id: "data-we-process", label: "Data We Process" },
    { id: "purpose-and-scope", label: "Purpose and Scope" },
    { id: "subprocessors", label: "Subprocessors" },
    { id: "no-model-training", label: "No Model Training on Your Content" },
    { id: "security-measures", label: "Security Measures" },
    { id: "data-residency", label: "Data Residency" },
    { id: "retention-and-deletion", label: "Retention and Deletion" },
    { id: "incident-notification", label: "Incident Notification" },
    { id: "customer-responsibilities", label: "Customer Responsibilities" },
    { id: "dpa", label: "Data Processing Addendum" },
    { id: "changes-and-contact", label: "Changes and Contact" },
];

const DATA_CATEGORIES = [
    { category: "Account data", examples: "Name, business email, organization, role, hashed credentials", role: "Controller" },
    { category: "Customer Content", examples: "Uploaded documents, briefs, study parameters, prompts, and any personal information a customer chooses to include", role: "Processor" },
    { category: "Generated Outputs", examples: "Modeled panels, analyses, and reports produced from customer inputs", role: "Processor" },
    { category: "Usage and telemetry", examples: "Requests to study and chat features, timestamps, credits used, prompt and response metadata, diagnostics", role: "Controller" },
    { category: "Billing data", examples: "Plan, transaction status, last four digits of card (full card data handled by the payment processor)", role: "Controller" },
    { category: "Log and device data", examples: "IP address, browser type, access logs", role: "Controller" },
];

const SUBPROCESSORS = [
    { name: "OpenAI", fn: "AI model APIs (panel generation, content features)", data: "Inputs and relevant Customer Content sent for generation" },
    { name: "Anthropic", fn: "AI model APIs (platform and assistant features)", data: "Inputs and relevant Customer Content sent for generation" },
    { name: "Supabase", fn: "Database and file storage", data: "Account data, Customer Content, Outputs" },
    { name: "Railway", fn: "Application hosting and deployment", data: "Application traffic and runtime data" },
    { name: "Langfuse", fn: "Prompt management and observability/telemetry", data: "Prompt and response metadata and content for requests" },
    { name: "SerpAPI", fn: "Third-party search and trends signals (Google Trends)", data: "Query terms derived from study configuration" },
    { name: "Resend", fn: "Transactional and notification email", data: "Recipient email and message content" },
    { name: "[Payment processor]", fn: "Payments and billing", data: "Billing and payment data" },
];

export default function DataUsePage() {
    return (
        <Layout headerStyle={7} footerStyle={7} headerProps={{ forceLogo: "white" }} locale="en" altHref="/es/data-use">
            <div className="cs-hero bg-neutral-950 pt-160 pb-100">
                <div className="container-2200 px-lg-5 px-3">
                    <p className="cs-eyebrow text-uppercase mb-4">Legal</p>
                    <h1 className="cs-hero__title mb-0 reveal-text">
                        <RevealText>Data Use and Processing.</RevealText>
                    </h1>
                    <p className="cs-hero__meta mt-30 mb-0">
                        Effective date: July 14, 2026 &nbsp;&middot;&nbsp; Last updated: July 14, 2026
                    </p>
                </div>
            </div>
            <div className="bg-neutral-0 pt-120 pb-120">
                <div className="container-2200 px-lg-5 px-3">
                    <div className="row">
                        <div className="col-lg-8 mx-auto">
                            <p className="fz-font-lg neutral-900 mb-30">
                                This page explains, in practical terms, what data the Fisga platform processes, who processes it, where it lives, how it is protected, and what we and our customers are each responsible for. It supports our <Link href="/terms-of-service">Terms of Service</Link> and <Link href="/privacy-policy">Privacy Policy</Link> and is written for buyers, security reviewers, and procurement teams.
                            </p>

                            <div className="p-30 mb-50" style={{ background: "var(--at-neutral-50)", borderLeft: "3px solid var(--at-theme-primary)" }}>
                                <p className="fz-font-lg neutral-900 mb-0">
                                    <strong>The short version.</strong> Fisga processes customer content only to run the studies you request. Data is stored in the United States. We do not sell data and we do not use your content to train AI models. A Data Processing Addendum is available for contract customers on request.
                                </p>
                            </div>

                            <div className="mb-50" style={{ background: "var(--at-neutral-50)", border: "1px solid var(--at-neutral-100)", borderRadius: 8, padding: "24px 28px" }}>
                                <p className="fz-font-md neutral-500 text-uppercase mb-15" style={{ letterSpacing: "0.1em" }}>Contents</p>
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
                                For the documents, briefs, study configurations, and other materials a customer uploads (&quot;Customer Content&quot;), Fisga acts as a service provider and processor. The customer decides what to upload and for what purpose, and we process that content on the customer&apos;s behalf and per its instructions. For account, billing, and website analytics data, we act as a controller. This split is described in our <Link href="/privacy-policy">Privacy Policy</Link>.
                            </p>

                            <h2 id="data-we-process" className="mb-20" style={{ scrollMarginTop: 140 }}>2. Data We Process</h2>
                            <div style={{ border: "1px solid var(--at-neutral-100)", borderRadius: 8, overflow: "hidden", margin: "0 0 20px", overflowX: "auto" as const }}>
                                <table style={{ width: "100%", borderCollapse: "collapse" as const }}>
                                    <thead>
                                        <tr>
                                            <th style={thStyle}>Category</th>
                                            <th style={thStyle}>Examples</th>
                                            <th style={thStyle}>Role</th>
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
                                The ground truth datasets that ground the modeling (household, spending, labor and health data) are public data sources and do not contain your Customer Content.
                            </p>

                            <h2 id="purpose-and-scope" className="mb-20" style={{ scrollMarginTop: 140 }}>3. Purpose and Scope</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                We process Customer Content solely to provide the Service: to run the studies you configure, to generate Outputs, and to store and make those Outputs available to you. We also process operational data to secure, maintain, debug, and improve the Service. We do not use Customer Content for advertising, and we do not sell it.
                            </p>

                            <h2 id="subprocessors" className="mb-20" style={{ scrollMarginTop: 140 }}>4. Subprocessors</h2>
                            <p className="fz-font-lg neutral-900 mb-20">
                                We engage the following subprocessors to deliver the Service. Each is bound by contractual obligations to protect data and to process it only to provide their service to us.
                            </p>
                            <div style={{ border: "1px solid var(--at-neutral-100)", borderRadius: 8, overflow: "hidden", margin: "0 0 20px", overflowX: "auto" as const }}>
                                <table style={{ width: "100%", borderCollapse: "collapse" as const }}>
                                    <thead>
                                        <tr>
                                            <th style={thStyle}>Subprocessor</th>
                                            <th style={thStyle}>Function</th>
                                            <th style={thStyle}>Data processed</th>
                                            <th style={thStyle}>Location</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {SUBPROCESSORS.map((row) => (
                                            <tr key={row.name}>
                                                <td style={tdStyle}>{row.name}</td>
                                                <td style={tdStyle}>{row.fn}</td>
                                                <td style={tdStyle}>{row.data}</td>
                                                <td style={tdStyle}>United States</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            <p className="fz-font-lg neutral-900 mb-50">
                                We may update this list as our infrastructure evolves. For contract customers, we will provide advance notice of new subprocessors where the Data Processing Addendum requires it.
                            </p>

                            <h2 id="no-model-training" className="mb-20" style={{ scrollMarginTop: 140 }}>5. No Model Training on Your Content</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                We access AI providers through their API tiers under terms that do not permit them to use your content to train their models. We do not use Customer Content to train our own or any third party&apos;s foundation models. Customer Content is used to generate the Outputs you request and to operate and debug the Service, not to build general-purpose models.
                            </p>

                            <h2 id="security-measures" className="mb-20" style={{ scrollMarginTop: 140 }}>6. Security Measures</h2>
                            <ul className="mb-20">
                                <li className="fz-font-lg neutral-900"><strong>Encryption in transit</strong> using TLS for data moving between your browser, our systems, and our subprocessors.</li>
                                <li className="fz-font-lg neutral-900"><strong>Encryption at rest</strong> for stored data at the database and storage layer provided by our hosting and database providers.</li>
                                <li className="fz-font-lg neutral-900"><strong>Access controls</strong> including authentication, role-based permissions, and row-level security in the database to separate customer data.</li>
                                <li className="fz-font-lg neutral-900"><strong>Least-privilege access</strong> to production systems, restricted to personnel who need it to operate the Service.</li>
                                <li className="fz-font-lg neutral-900"><strong>Secrets management</strong> for API keys and credentials, kept out of source control.</li>
                                <li className="fz-font-lg neutral-900"><strong>Monitoring and logging</strong> to detect and investigate anomalies and errors.</li>
                            </ul>
                            <p className="fz-font-lg neutral-900 mb-50">
                                No system is perfectly secure. We continue to improve our controls as the product matures.
                            </p>

                            <h2 id="data-residency" className="mb-20" style={{ scrollMarginTop: 140 }}>7. Data Residency</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                Customer Content, account data, and Outputs are stored and processed in the United States. Our subprocessors process data in the United States as listed in Section 4.
                            </p>

                            <h2 id="retention-and-deletion" className="mb-20" style={{ scrollMarginTop: 140 }}>8. Retention and Deletion</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                We retain Customer Content for the life of your account or until you delete it. When you delete content or close your account, it is removed from active systems and purged from backups within a limited period, except where retention is required to comply with law, resolve disputes, or enforce our agreements. On termination, we make Customer Content available for export for a limited period on request before deletion. Contract customers may agree to specific retention and deletion terms in an Order Form or Data Processing Addendum.
                            </p>

                            <h2 id="incident-notification" className="mb-20" style={{ scrollMarginTop: 140 }}>9. Incident Notification</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                If we become aware of a security incident that compromises the confidentiality, integrity, or availability of Customer Content, we will notify affected customers without undue delay and provide information reasonably available to us to help the customer meet its own obligations. Specific timelines may be set in a Data Processing Addendum.
                            </p>

                            <h2 id="customer-responsibilities" className="mb-20" style={{ scrollMarginTop: 140 }}>10. Customer Responsibilities</h2>
                            <p className="fz-font-lg neutral-900 mb-20">Because you control what you upload, you are responsible for:</p>
                            <ul className="mb-50">
                                <li className="fz-font-lg neutral-900">having the rights and permissions to upload your Customer Content and to have us process it;</li>
                                <li className="fz-font-lg neutral-900">not uploading regulated or highly sensitive data (such as protected health information, government-issued identifiers, or full payment card numbers) unless we have agreed in writing to receive it;</li>
                                <li className="fz-font-lg neutral-900">configuring access within your organization appropriately and managing your users and their permissions;</li>
                                <li className="fz-font-lg neutral-900">providing any notices to, and obtaining any consents from, individuals whose information you include in Customer Content;</li>
                                <li className="fz-font-lg neutral-900">using Outputs responsibly and consistent with our <Link href="/terms-of-service">Terms of Service</Link>, including not presenting Outputs as human survey results or as guaranteed predictions.</li>
                            </ul>

                            <h2 id="dpa" className="mb-20" style={{ scrollMarginTop: 140 }}>11. Data Processing Addendum</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                Contract customers that need a Data Processing Addendum (DPA), a subprocessor notification commitment, or a security questionnaire completed can request one at <a href="mailto:hello@fisga.co">hello@fisga.co</a>. We are happy to support procurement and vendor-security reviews.
                            </p>

                            <h2 id="changes-and-contact" className="mb-20" style={{ scrollMarginTop: 140 }}>12. Changes and Contact</h2>
                            <p className="fz-font-lg neutral-900 mb-20">
                                We may update this page as the Service and our infrastructure change. Material changes will be reflected in the &quot;Last updated&quot; date above.
                            </p>
                            <p className="fz-font-lg neutral-900 mb-0">
                                Fisga<br />
                                2720 S W Temple St<br />
                                South Salt Lake, UT 84115<br />
                                United States<br />
                                Data and privacy: <a href="mailto:hello@fisga.co">hello@fisga.co</a><br />
                                Security: <a href="mailto:hello@fisga.co">hello@fisga.co</a>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
