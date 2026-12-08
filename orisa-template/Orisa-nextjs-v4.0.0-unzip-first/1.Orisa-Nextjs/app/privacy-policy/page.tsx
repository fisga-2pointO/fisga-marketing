import Link from "next/link";
import Layout from "@/components/layout/Layout";
import RevealText from "@/components/effects/RevealText";

export const metadata = {
    title: "Privacy Policy | Fisga",
    description: "How Fisga collects, uses, shares, and protects information in connection with the Fisga platform.",
    alternates: {
        canonical: "https://www.fisga.co/privacy-policy",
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
    { id: "scope-and-roles", label: "Scope and Roles" },
    { id: "information-we-collect", label: "Information We Collect" },
    { id: "how-we-use-information", label: "How We Use Information" },
    { id: "ai-processing", label: "AI Processing of Your Content" },
    { id: "how-we-share-information", label: "How We Share Information" },
    { id: "subprocessors", label: "Subprocessors" },
    { id: "cookies-and-analytics", label: "Cookies and Analytics" },
    { id: "data-retention", label: "Data Retention" },
    { id: "data-security", label: "Data Security" },
    { id: "data-location", label: "Data Location" },
    { id: "your-rights", label: "Your Choices and Rights" },
    { id: "childrens-privacy", label: "Children's Privacy" },
    { id: "changes-to-policy", label: "Changes to This Policy" },
    { id: "contact-us", label: "Contact Us" },
];

const SUBPROCESSORS = [
    { provider: "OpenAI", purpose: "AI model APIs for panel generation and content features" },
    { provider: "Anthropic", purpose: "AI model APIs for platform and assistant features" },
    { provider: "Supabase", purpose: "Database and storage of account data and Customer Content" },
    { provider: "Railway", purpose: "Application hosting and deployment" },
    { provider: "Langfuse", purpose: "Prompt management and request observability/telemetry" },
    { provider: "SerpAPI (Google Trends data)", purpose: "Third-party search and trends signals" },
    { provider: "Resend", purpose: "Transactional and notification email delivery" },
    { provider: "[Payment processor]", purpose: "Payment processing and billing" },
];

export default function PrivacyPolicyPage() {
    return (
        <Layout headerStyle={7} footerStyle={7} headerProps={{ forceLogo: "white" }} locale="en" altHref="/es/privacy-policy">
            <div className="cs-hero bg-neutral-950 pt-160 pb-100">
                <div className="container-2200 px-lg-5 px-3">
                    <p className="cs-eyebrow text-uppercase mb-4">Legal</p>
                    <h1 className="cs-hero__title mb-0 reveal-text">
                        <RevealText>Privacy Policy.</RevealText>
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
                                This Privacy Policy explains how Fisga (&quot;Fisga,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) collects, uses, shares, and protects information in connection with the Fisga platform at fisga.co and related services (the &quot;Service&quot;).
                            </p>

                            <div className="p-30 mb-50" style={{ background: "var(--at-neutral-50)", borderLeft: "3px solid var(--at-theme-primary)" }}>
                                <p className="fz-font-lg neutral-900 mb-0">
                                    Fisga is a business tool used by organizations. We act as a <strong>service provider and data processor</strong> for the documents and content our customers upload. We do not sell personal information, and we do not use customer content to train third-party AI models. See Sections 4 and 6.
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

                            <h2 id="scope-and-roles" className="mb-20" style={{ scrollMarginTop: 140 }}>1. Scope and Roles</h2>
                            <p className="fz-font-lg neutral-900 mb-20">
                                This Policy covers information we process when you visit fisga.co, create an account, or use the Service.
                            </p>
                            <p className="fz-font-lg neutral-900 mb-50">
                                For account, billing, and website data, we act as the party that determines how the data is used (a &quot;controller&quot;). For the documents, briefs, and other content a customer uploads to run studies (&quot;Customer Content&quot;), we act as a &quot;service provider&quot; or &quot;processor&quot; on behalf of the customer, and we handle that content according to the customer&apos;s instructions and our <Link href="/terms-of-service">Terms of Service</Link> and <Link href="/data-use">Data Use and Processing</Link> page. If you are an individual whose information appears in Customer Content, please direct privacy requests to the customer that controls that data.
                            </p>

                            <h2 id="information-we-collect" className="mb-20" style={{ scrollMarginTop: 140 }}>2. Information We Collect</h2>
                            <h3 style={{ fontSize: 16, fontWeight: 700, color: "var(--at-neutral-900)", marginTop: 0, marginBottom: 10 }}>2.1 Information you provide</h3>
                            <ul className="mb-30">
                                <li className="fz-font-lg neutral-900"><strong>Account information</strong> such as your name, business email address, organization, role, and password.</li>
                                <li className="fz-font-lg neutral-900"><strong>Customer Content</strong> that you upload or submit, including documents, briefs, study parameters, and prompts. Customer Content may contain personal information if you choose to include it.</li>
                                <li className="fz-font-lg neutral-900"><strong>Communications</strong> you send us, such as support requests and emails.</li>
                                <li className="fz-font-lg neutral-900"><strong>Billing details.</strong> Payments are processed by our payment processor. We receive limited billing information such as your plan, transaction status, and the last four digits of your card. We do not store full payment card numbers.</li>
                            </ul>
                            <h3 style={{ fontSize: 16, fontWeight: 700, color: "var(--at-neutral-900)", marginTop: 30, marginBottom: 10 }}>2.2 Information we collect automatically</h3>
                            <ul className="mb-50">
                                <li className="fz-font-lg neutral-900"><strong>Usage and telemetry data</strong> about how you interact with the Service, including requests to our chat and study features, timestamps, feature usage, credits consumed, and prompt and response metadata captured through our model and observability tooling.</li>
                                <li className="fz-font-lg neutral-900"><strong>Device and log data</strong> such as IP address, browser type, pages viewed, and diagnostic information.</li>
                                <li className="fz-font-lg neutral-900"><strong>Cookies and similar technologies</strong> as described in Section 7.</li>
                            </ul>

                            <h2 id="how-we-use-information" className="mb-20" style={{ scrollMarginTop: 140 }}>3. How We Use Information</h2>
                            <p className="fz-font-lg neutral-900 mb-20">We use information to:</p>
                            <ul className="mb-50">
                                <li className="fz-font-lg neutral-900">provide, operate, secure, and maintain the Service and generate the Outputs you request;</li>
                                <li className="fz-font-lg neutral-900">create and manage your account and authenticate you;</li>
                                <li className="fz-font-lg neutral-900">process payments and manage subscriptions;</li>
                                <li className="fz-font-lg neutral-900">monitor, debug, and improve the quality, reliability, and performance of the Service, including through telemetry on requests;</li>
                                <li className="fz-font-lg neutral-900">communicate with you about the Service, including support, security, and administrative messages;</li>
                                <li className="fz-font-lg neutral-900">detect, prevent, and address fraud, abuse, and security incidents;</li>
                                <li className="fz-font-lg neutral-900">comply with legal obligations and enforce our agreements.</li>
                            </ul>

                            <h2 id="ai-processing" className="mb-20" style={{ scrollMarginTop: 140 }}>4. AI Processing of Your Content</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                To generate Outputs, we send your inputs and relevant Customer Content to third-party artificial intelligence providers through their application programming interfaces (APIs). We use these providers under terms that permit them to process your content only to provide the service to us, and that do not permit them to use your content to train their models. We also use an observability and prompt-management tool to log requests and responses so we can operate, debug, and improve the Service. We do not use your Customer Content to train our own or third parties&apos; foundation models. The AI providers and other subprocessors we use are listed in Section 6 and in our <Link href="/data-use">Data Use and Processing</Link> page.
                            </p>

                            <h2 id="how-we-share-information" className="mb-20" style={{ scrollMarginTop: 140 }}>5. How We Share Information</h2>
                            <p className="fz-font-lg neutral-900 mb-20">We share information only as follows:</p>
                            <ul className="mb-20">
                                <li className="fz-font-lg neutral-900"><strong>Subprocessors.</strong> With the service providers listed in Section 6, who process data on our behalf to deliver the Service, under contracts that require them to protect it.</li>
                                <li className="fz-font-lg neutral-900"><strong>Legal and safety.</strong> When required by law, legal process, or governmental request, or to protect the rights, property, or safety of Fisga, our users, or the public.</li>
                                <li className="fz-font-lg neutral-900"><strong>Business transfers.</strong> In connection with a merger, acquisition, financing, or sale of assets, subject to this Policy.</li>
                                <li className="fz-font-lg neutral-900"><strong>With your direction.</strong> When you ask us to share information or make it available to others through the Service.</li>
                            </ul>
                            <p className="fz-font-lg neutral-900 mb-50">
                                We do not sell personal information, and we do not share it for cross-context behavioral advertising.
                            </p>

                            <h2 id="subprocessors" className="mb-20" style={{ scrollMarginTop: 140 }}>6. Subprocessors</h2>
                            <p className="fz-font-lg neutral-900 mb-20">
                                We rely on the following subprocessors to provide the Service. A current list is maintained on our <Link href="/data-use">Data Use and Processing</Link> page.
                            </p>
                            <div style={{ border: "1px solid var(--at-neutral-100)", borderRadius: 8, overflow: "hidden", margin: "0 0 50px", overflowX: "auto" as const }}>
                                <table style={{ width: "100%", borderCollapse: "collapse" as const }}>
                                    <thead>
                                        <tr>
                                            <th style={thStyle}>Provider</th>
                                            <th style={thStyle}>Purpose</th>
                                            <th style={thStyle}>Location</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {SUBPROCESSORS.map((row) => (
                                            <tr key={row.provider}>
                                                <td style={tdStyle}>{row.provider}</td>
                                                <td style={tdStyle}>{row.purpose}</td>
                                                <td style={tdStyle}>United States</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            <h2 id="cookies-and-analytics" className="mb-20" style={{ scrollMarginTop: 140 }}>7. Cookies and Analytics</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                We use cookies and similar technologies that are necessary to operate the Service (for example, to keep you signed in) and, where applicable, to understand usage and improve the Service. You can control cookies through your browser settings, though disabling some may affect functionality.
                            </p>

                            <h2 id="data-retention" className="mb-20" style={{ scrollMarginTop: 140 }}>8. Data Retention</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                We retain account information for as long as your account is active and as needed to provide the Service. We retain Customer Content until you delete it or your account is closed, after which it is deleted from active systems and removed from backups within a limited period, except where we must retain it to comply with law, resolve disputes, or enforce agreements. Usage and log data are retained for a limited period for security, debugging, and analytics.
                            </p>

                            <h2 id="data-security" className="mb-20" style={{ scrollMarginTop: 140 }}>9. Data Security</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                We use administrative, technical, and organizational measures designed to protect information, including encryption in transit, access controls and role-based database security, and restricted access to production systems. No method of transmission or storage is completely secure, and we cannot guarantee absolute security. Details are on our <Link href="/data-use">Data Use and Processing</Link> page.
                            </p>

                            <h2 id="data-location" className="mb-20" style={{ scrollMarginTop: 140 }}>10. Data Location</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                We and our subprocessors store and process information in the United States. If you access the Service from outside the United States, you understand that your information will be processed in the United States, where data protection laws may differ from those in your location.
                            </p>

                            <h2 id="your-rights" className="mb-20" style={{ scrollMarginTop: 140 }}>11. Your Choices and Rights</h2>
                            <p className="fz-font-lg neutral-900 mb-20">
                                Depending on your role and location, you may have rights to access, correct, delete, or obtain a copy of personal information we hold about you, and to object to or restrict certain processing. To exercise these rights, contact us at <a href="mailto:hello@fisga.co">hello@fisga.co</a>. We will respond as required by applicable law. If your information appears in a customer&apos;s Customer Content, we will refer your request to that customer.
                            </p>
                            <p className="fz-font-lg neutral-900 mb-50">
                                <strong>U.S. state privacy rights.</strong> Some U.S. states give residents rights regarding their personal information, including rights to access, delete, correct, and to opt out of the sale or sharing of personal information. We do not sell or share personal information for cross-context behavioral advertising. To make a request, email <a href="mailto:hello@fisga.co">hello@fisga.co</a>. We will not discriminate against you for exercising these rights.
                            </p>

                            <h2 id="childrens-privacy" className="mb-20" style={{ scrollMarginTop: 140 }}>12. Children&apos;s Privacy</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                The Service is for business use and is not directed to children. We do not knowingly collect personal information from anyone under 18. If you believe a child has provided us personal information, contact us and we will delete it.
                            </p>

                            <h2 id="changes-to-policy" className="mb-20" style={{ scrollMarginTop: 140 }}>13. Changes to This Policy</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                We may update this Policy from time to time. If we make material changes, we will update the &quot;Last updated&quot; date and provide reasonable notice. Your continued use of the Service after changes take effect means you accept the updated Policy.
                            </p>

                            <h2 id="contact-us" className="mb-20" style={{ scrollMarginTop: 140 }}>14. Contact Us</h2>
                            <p className="fz-font-lg neutral-900 mb-0">
                                Fisga<br />
                                2720 S W Temple St<br />
                                South Salt Lake, UT 84115<br />
                                United States<br />
                                Privacy: <a href="mailto:hello@fisga.co">hello@fisga.co</a>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
