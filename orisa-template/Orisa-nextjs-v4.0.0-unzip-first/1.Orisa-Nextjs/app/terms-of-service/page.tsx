import Link from "next/link";
import Layout from "@/components/layout/Layout";
import RevealText from "@/components/effects/RevealText";

export const metadata = {
    title: "Terms of Service | Fisga",
    description: "The Terms of Service governing access to and use of the Fisga platform.",
    alternates: {
        canonical: "https://www.fisga.co/terms-of-service",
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
    { id: "agreement-to-terms", label: "Agreement to Terms" },
    { id: "eligibility-and-authority", label: "Eligibility and Authority" },
    { id: "the-service", label: "The Service" },
    { id: "accounts-and-security", label: "Accounts and Security" },
    { id: "plans-fees-and-payment", label: "Plans, Fees, and Payment" },
    { id: "acceptable-use", label: "Acceptable Use" },
    { id: "customer-content-and-uploads", label: "Customer Content and Uploads" },
    { id: "copyright-and-dmca", label: "Copyright and DMCA Policy" },
    { id: "nature-of-outputs", label: "Nature of Outputs; No Professional Advice" },
    { id: "intellectual-property", label: "Intellectual Property" },
    { id: "confidentiality", label: "Confidentiality" },
    { id: "third-party-services", label: "Third-Party Services" },
    { id: "disclaimers", label: "Disclaimers" },
    { id: "limitation-of-liability", label: "Limitation of Liability" },
    { id: "indemnification", label: "Indemnification" },
    { id: "term-and-termination", label: "Term and Termination" },
    { id: "dispute-resolution", label: "Dispute Resolution; Arbitration; Class Waiver" },
    { id: "changes-to-terms", label: "Changes to These Terms" },
    { id: "general", label: "General" },
    { id: "contact", label: "Contact" },
];

export default function TermsOfServicePage() {
    return (
        <Layout headerStyle={7} footerStyle={7} headerProps={{ forceLogo: "white" }} locale="en" altHref="/es/terms-of-service">
            <div className="cs-hero bg-neutral-950 pt-160 pb-100">
                <div className="container-2200 px-lg-5 px-3">
                    <p className="cs-eyebrow text-uppercase mb-4">Legal</p>
                    <h1 className="cs-hero__title mb-0 reveal-text">
                        <RevealText>Terms of Service.</RevealText>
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
                                These Terms of Service govern your access to and use of the Fisga platform and related services. Please read them carefully. By using the Service, you agree to these Terms.
                            </p>

                            <div className="p-30 mb-50" style={{ background: "var(--at-neutral-50)", borderLeft: "3px solid var(--at-theme-primary)" }}>
                                <p className="fz-font-lg neutral-900 mb-0">
                                    Fisga is a business decision-intelligence tool. Its outputs are directional estimates generated from public federal datasets and probabilistic modeling. They are provided to support your judgment, not to replace it, and they are not guarantees of any outcome. See Section 9 (Nature of Outputs) for details.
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

                            <h2 id="agreement-to-terms" className="mb-20" style={{ scrollMarginTop: 140 }}>1. Agreement to Terms</h2>
                            <p className="fz-font-lg neutral-900 mb-20">
                                These Terms of Service (the &quot;Terms&quot;) are a binding agreement between you and the entity you represent (&quot;you,&quot; &quot;your,&quot; or &quot;Customer&quot;) and Fisga (&quot;Fisga,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;). They govern your access to and use of the Fisga website at fisga.co, the Fisga application, and any related services, features, and content we provide (together, the &quot;Service&quot;).
                            </p>
                            <p className="fz-font-lg neutral-900 mb-20">
                                By accessing or using the Service, creating an account, or clicking to accept these Terms, you agree to be bound by them and by our <Link href="/privacy-policy">Privacy Policy</Link> and <Link href="/data-use">Data Use and Processing</Link> page, which are incorporated by reference. If you do not agree, do not use the Service.
                            </p>
                            <p className="fz-font-lg neutral-900 mb-50">
                                If you have signed a separate written agreement or order form with us that covers your use of the Service (an &quot;Order Form&quot;), that agreement controls to the extent it conflicts with these Terms.
                            </p>

                            <h2 id="eligibility-and-authority" className="mb-20" style={{ scrollMarginTop: 140 }}>2. Eligibility and Authority</h2>
                            <p className="fz-font-lg neutral-900 mb-20">
                                The Service is intended for business and professional use only. It is not directed to consumers or to individuals for personal, family, or household purposes.
                            </p>
                            <ul className="mb-50">
                                <li className="fz-font-lg neutral-900">You must be at least 18 years old to use the Service.</li>
                                <li className="fz-font-lg neutral-900">You represent that you have the authority to enter into these Terms on behalf of the business or organization you represent, and that you are authorized to bind that organization.</li>
                                <li className="fz-font-lg neutral-900">If you register on behalf of an organization, &quot;you&quot; and &quot;Customer&quot; include both you and that organization, and both are responsible for compliance with these Terms.</li>
                            </ul>

                            <h2 id="the-service" className="mb-20" style={{ scrollMarginTop: 140 }}>3. The Service</h2>
                            <p className="fz-font-lg neutral-900 mb-20">
                                Fisga is a decision-intelligence platform that generates market and consumer intelligence. It builds modeled respondent panels grounded in public ground truth data (household, spending, labor and health data), applies probabilistic modeling, and produces structured outputs across study types that may include feasibility, pricing, positioning, concept testing, and segmentation.
                            </p>
                            <p className="fz-font-lg neutral-900 mb-50">
                                We may add, change, suspend, or discontinue features of the Service at any time. We will use reasonable efforts to give notice of material changes that adversely affect active paid Customers.
                            </p>

                            <h2 id="accounts-and-security" className="mb-20" style={{ scrollMarginTop: 140 }}>4. Accounts and Security</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                To use most features you must create an account. You agree to provide accurate, current, and complete information and to keep it up to date. You are responsible for all activity that occurs under your account and for maintaining the confidentiality of your credentials. Notify us promptly at <a href="mailto:hello@fisga.co">hello@fisga.co</a> if you suspect unauthorized use. We are not liable for losses arising from your failure to safeguard your credentials.
                            </p>

                            <h2 id="plans-fees-and-payment" className="mb-20" style={{ scrollMarginTop: 140 }}>5. Plans, Fees, and Payment</h2>
                            <h3 style={h3Style}>5.1 Plans and credits</h3>
                            <p className="fz-font-lg neutral-900 mb-20">
                                The Service is offered through subscription plans, one-time packages, and credit-based usage, as described at the point of purchase. Certain features consume credits or are metered. Details of your plan, including included studies, seats, and any expiration, are shown at checkout or in your Order Form.
                            </p>
                            <h3 style={h3Style}>5.2 Billing and payment processor</h3>
                            <p className="fz-font-lg neutral-900 mb-20">
                                Paid plans are billed through our third-party payment processor. You authorize us and our processor to charge your designated payment method for all fees. You represent that you are authorized to use the payment method you provide. Fees are stated exclusive of taxes, and you are responsible for any applicable sales, use, or similar taxes.
                            </p>
                            <h3 style={h3Style}>5.3 Renewals and cancellation</h3>
                            <p className="fz-font-lg neutral-900 mb-20">
                                Subscription plans renew automatically for successive periods unless cancelled before the end of the then-current term. You may cancel from your account settings or by contacting us. Cancellation takes effect at the end of the current billing period.
                            </p>
                            <h3 style={h3Style}>5.4 Refunds</h3>
                            <p className="fz-font-lg neutral-900 mb-20">
                                Except where required by law or expressly stated at purchase, fees are non-refundable and are not prorated for partial periods or unused credits.
                            </p>
                            <h3 style={h3Style}>5.5 Non-payment</h3>
                            <p className="fz-font-lg neutral-900 mb-50">
                                If any amount is past due, we may suspend or terminate your access to the Service until payment is made.
                            </p>

                            <h2 id="acceptable-use" className="mb-20" style={{ scrollMarginTop: 140 }}>6. Acceptable Use</h2>
                            <p className="fz-font-lg neutral-900 mb-20">You agree not to, and not to permit anyone else to:</p>
                            <ul className="mb-20">
                                <li className="fz-font-lg neutral-900">use the Service in violation of any law or regulation, or to infringe the rights of any third party;</li>
                                <li className="fz-font-lg neutral-900">upload or submit content you do not have the right to submit, or that is unlawful, infringing, defamatory, or harmful;</li>
                                <li className="fz-font-lg neutral-900">upload data that you are contractually or legally restricted from disclosing, or regulated data (such as protected health information, government-issued identifiers, or full payment card numbers) unless we have agreed in writing to receive it;</li>
                                <li className="fz-font-lg neutral-900">reverse engineer, decompile, scrape, or attempt to derive the source code, models, prompts, or underlying data structures of the Service, except to the extent this restriction is prohibited by law;</li>
                                <li className="fz-font-lg neutral-900">resell, sublicense, or provide the Service to third parties as a service bureau, except as expressly permitted;</li>
                                <li className="fz-font-lg neutral-900">interfere with, disrupt, or probe the Service or its infrastructure, or circumvent usage limits, security, or access controls;</li>
                                <li className="fz-font-lg neutral-900">use the Service to build or train a competing product, or to benchmark it for a competitor;</li>
                                <li className="fz-font-lg neutral-900">misrepresent the outputs of the Service as human survey results, primary research, or guaranteed predictions of individual behavior.</li>
                            </ul>
                            <p className="fz-font-lg neutral-900 mb-50">
                                We may investigate suspected violations and may suspend or terminate access for conduct we reasonably believe violates these Terms or harms other users, us, or third parties.
                            </p>

                            <h2 id="customer-content-and-uploads" className="mb-20" style={{ scrollMarginTop: 140 }}>7. Customer Content and Uploads</h2>
                            <p className="fz-font-lg neutral-900 mb-20">
                                &quot;Customer Content&quot; means the documents, briefs, data, text, and other materials you upload to or submit through the Service, and the study configurations you create.
                            </p>
                            <h3 style={h3Style}>7.1 Ownership</h3>
                            <p className="fz-font-lg neutral-900 mb-20">
                                As between you and us, you retain all rights in your Customer Content. We do not claim ownership of it.
                            </p>
                            <h3 style={h3Style}>7.2 License to operate the Service</h3>
                            <p className="fz-font-lg neutral-900 mb-20">
                                You grant us a limited, non-exclusive, worldwide license to host, store, process, transmit, and display your Customer Content solely to provide, secure, maintain, and improve the Service for you, and to send it to the subprocessors described in our <Link href="/data-use">Data Use and Processing</Link> page for that purpose. This license ends when your Customer Content is deleted, except for residual copies retained in backups for a limited period or as required by law.
                            </p>
                            <h3 style={h3Style}>7.3 Your representations</h3>
                            <p className="fz-font-lg neutral-900 mb-20">
                                You represent and warrant that you own or have all rights, licenses, and permissions necessary to upload your Customer Content and to grant the license in Section 7.2, and that your Customer Content and its use by us in accordance with these Terms do not infringe or violate the rights of any third party or any law.
                            </p>
                            <h3 style={h3Style}>7.4 Outputs</h3>
                            <p className="fz-font-lg neutral-900 mb-50">
                                &quot;Outputs&quot; means the panels, analyses, reports, and other results the Service generates from your inputs. Subject to your payment of applicable fees and your compliance with these Terms, we assign to you our rights in the Outputs generated for you, so that you may use them for your internal business purposes. You are responsible for how you use Outputs. Because of the nature of generative and probabilistic systems, Outputs may not be unique to you, and similar inputs from other Customers may generate similar Outputs.
                            </p>

                            <h2 id="copyright-and-dmca" className="mb-20" style={{ scrollMarginTop: 140 }}>8. Copyright and DMCA Policy</h2>
                            <p className="fz-font-lg neutral-900 mb-20">
                                We respect the intellectual property rights of others and expect users to do the same. You are solely responsible for the materials you upload, and by uploading you represent that you have the necessary rights to do so.
                            </p>
                            <h3 style={h3Style}>8.1 Reporting infringement</h3>
                            <p className="fz-font-lg neutral-900 mb-20">
                                If you believe material on the Service infringes your copyright, send a written notice to our Designated Agent that includes: (1) a physical or electronic signature of the copyright owner or a person authorized to act on their behalf; (2) identification of the copyrighted work claimed to be infringed; (3) identification of the material claimed to be infringing and information reasonably sufficient to let us locate it; (4) your contact information; (5) a statement that you have a good-faith belief the use is not authorized by the copyright owner, its agent, or the law; and (6) a statement, under penalty of perjury, that the information in the notice is accurate and that you are the owner or are authorized to act on the owner&apos;s behalf.
                            </p>
                            <h3 style={h3Style}>8.2 Designated Agent</h3>
                            <p className="fz-font-lg neutral-900 mb-20">
                                DMCA Agent, Fisga<br />
                                2720 S W Temple St<br />
                                South Salt Lake, UT 84115<br />
                                United States<br />
                                Email: <a href="mailto:hello@fisga.co">hello@fisga.co</a>
                            </p>
                            <h3 style={h3Style}>8.3 Counter-notification</h3>
                            <p className="fz-font-lg neutral-900 mb-20">
                                If your material was removed, you may submit a counter-notice containing: (1) your signature; (2) identification of the removed material and its prior location; (3) a statement under penalty of perjury that you have a good-faith belief the material was removed by mistake or misidentification; and (4) your name, address, and phone number, your consent to the jurisdiction of the federal court for your district (or, if outside the United States, any district in which we may be found), and your acceptance of service of process from the party who filed the original notice. If we receive a valid counter-notice, we may restore the material in 10 to 14 business days unless the original complainant files a court action.
                            </p>
                            <h3 style={h3Style}>8.4 Repeat infringers</h3>
                            <p className="fz-font-lg neutral-900 mb-50">
                                We will, in appropriate circumstances and at our discretion, terminate the accounts of users who are repeat infringers.
                            </p>

                            <h2 id="nature-of-outputs" className="mb-20" style={{ scrollMarginTop: 140 }}>9. Nature of Outputs; No Professional Advice</h2>
                            <p className="fz-font-lg neutral-900 mb-20">You acknowledge and agree that:</p>
                            <ul className="mb-50">
                                <li className="fz-font-lg neutral-900"><strong>Outputs are modeled, directional estimates</strong> produced by probabilistic and generative methods grounded in public datasets. They are decision-support information, not statements of fact, guarantees, or professional advice.</li>
                                <li className="fz-font-lg neutral-900">The modeled panels and respondents generated by the Service are <strong>not real people</strong> and do not represent responses collected from human survey participants. Outputs should not be presented as human primary research.</li>
                                <li className="fz-font-lg neutral-900">The Service <strong>does not predict the behavior of any specific individual</strong> and does not guarantee any particular market outcome, revenue, pricing result, or business result.</li>
                                <li className="fz-font-lg neutral-900">Outputs may contain errors or omissions and may vary between runs. You are responsible for independently evaluating Outputs and for any decision you make based on them.</li>
                                <li className="fz-font-lg neutral-900">The Service does not provide legal, financial, investment, tax, accounting, or other professional advice. You should obtain advice from a qualified professional before acting on Outputs.</li>
                            </ul>

                            <h2 id="intellectual-property" className="mb-20" style={{ scrollMarginTop: 140 }}>10. Intellectual Property</h2>
                            <p className="fz-font-lg neutral-900 mb-20">
                                The Service, including its software, models, prompts, user interface, design, text, graphics, and the Fisga name and logo, is owned by us or our licensors and is protected by intellectual property laws. Except for the rights expressly granted in these Terms, we reserve all rights in the Service. You may not use our trademarks without our prior written consent.
                            </p>
                            <p className="fz-font-lg neutral-900 mb-50">
                                If you provide feedback or suggestions about the Service, you grant us a perpetual, irrevocable, royalty-free license to use them without restriction or obligation to you.
                            </p>

                            <h2 id="confidentiality" className="mb-20" style={{ scrollMarginTop: 140 }}>11. Confidentiality</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                Each party may receive information of the other that is marked confidential or that a reasonable person would understand to be confidential (&quot;Confidential Information&quot;). The receiving party will use the disclosing party&apos;s Confidential Information only to perform under these Terms and will protect it using at least reasonable care. This section does not apply to information that is public through no fault of the receiving party, was known to it without duty of confidence, or is independently developed. We treat your Customer Content as your Confidential Information.
                            </p>

                            <h2 id="third-party-services" className="mb-20" style={{ scrollMarginTop: 140 }}>12. Third-Party Services</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                The Service relies on and may link to third-party services, including cloud hosting, database, model, analytics, search, and email providers described in our <Link href="/data-use">Data Use and Processing</Link> page. We are not responsible for third-party services, and your use of them may be subject to their terms. Our provision of the Service depends on the availability of these providers.
                            </p>

                            <h2 id="disclaimers" className="mb-20" style={{ scrollMarginTop: 140 }}>13. Disclaimers</h2>
                            <p className="fz-font-lg neutral-900 mb-50" style={upperStyle}>
                                The Service and all Outputs are provided &quot;as is&quot; and &quot;as available,&quot; without warranties of any kind, whether express, implied, or statutory. To the maximum extent permitted by law, we disclaim all warranties, including implied warranties of merchantability, fitness for a particular purpose, title, and non-infringement, and any warranty regarding accuracy, reliability, completeness, availability, or that the Service will be uninterrupted or error-free. You assume all risk arising from your use of the Service and reliance on Outputs.
                            </p>

                            <h2 id="limitation-of-liability" className="mb-20" style={{ scrollMarginTop: 140 }}>14. Limitation of Liability</h2>
                            <p className="fz-font-lg neutral-900 mb-20" style={upperStyle}>
                                To the maximum extent permitted by law, neither party will be liable for any indirect, incidental, special, consequential, exemplary, or punitive damages, or for lost profits, revenue, data, or goodwill, arising out of or relating to these Terms or the Service, even if advised of the possibility of such damages.
                            </p>
                            <p className="fz-font-lg neutral-900 mb-20" style={upperStyle}>
                                To the maximum extent permitted by law, our total aggregate liability arising out of or relating to these Terms or the Service will not exceed the greater of (a) the amounts you paid us for the Service in the twelve months before the event giving rise to the liability, or (b) one hundred U.S. dollars ($100).
                            </p>
                            <p className="fz-font-lg neutral-900 mb-50">
                                Some jurisdictions do not allow certain limitations, so some of the above may not apply to you.
                            </p>

                            <h2 id="indemnification" className="mb-20" style={{ scrollMarginTop: 140 }}>15. Indemnification</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                You will defend, indemnify, and hold harmless Fisga and its officers, members, employees, and agents from and against any claims, damages, liabilities, costs, and expenses (including reasonable legal fees) arising out of or related to (a) your Customer Content, (b) your use of the Service or Outputs, (c) your violation of these Terms or of any law or third-party right, or (d) your representation of Outputs to third parties.
                            </p>

                            <h2 id="term-and-termination" className="mb-20" style={{ scrollMarginTop: 140 }}>16. Term and Termination</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                These Terms apply while you use the Service. You may stop using the Service and close your account at any time. We may suspend or terminate your access, with or without notice, if you breach these Terms, if required by law, or if continuing to provide the Service becomes impractical. On termination, your right to use the Service ends. Sections that by their nature should survive termination will survive, including Sections 7, 9, 10, 11, 13, 14, 15, 17, and 19. We will make your Customer Content available for export for a limited period after termination on request, after which it may be deleted as described in our Data Use and Processing page.
                            </p>

                            <h2 id="dispute-resolution" className="mb-20" style={{ scrollMarginTop: 140 }}>17. Dispute Resolution; Binding Arbitration; Class Action Waiver</h2>
                            <div className="p-30 mb-20" style={{ background: "var(--at-neutral-50)", borderLeft: "3px solid var(--at-theme-primary)" }}>
                                <p className="fz-font-lg neutral-900 mb-0">
                                    <strong>Please read this section carefully.</strong> It affects your legal rights. It requires that most disputes be resolved by individual binding arbitration and waives your right to participate in a class or representative action. You may opt out of arbitration within 30 days as described below.
                                </p>
                            </div>
                            <h3 style={h3Style}>17.1 Informal resolution</h3>
                            <p className="fz-font-lg neutral-900 mb-20">
                                Before starting an arbitration, you agree to first contact us at <a href="mailto:hello@fisga.co">hello@fisga.co</a> and give us 30 days to resolve the dispute informally. Most concerns can be resolved this way.
                            </p>
                            <h3 style={h3Style}>17.2 Binding arbitration</h3>
                            <p className="fz-font-lg neutral-900 mb-20">
                                Except as stated in Section 17.5, you and we agree that any dispute, claim, or controversy arising out of or relating to these Terms or the Service will be resolved by final and binding individual arbitration administered by the American Arbitration Association (AAA) under its Commercial Arbitration Rules. The arbitration will be conducted in Salt Lake County, Utah, or by videoconference, and judgment on the award may be entered in any court of competent jurisdiction. The arbitrator has exclusive authority to resolve any dispute about the interpretation, applicability, or enforceability of this arbitration agreement.
                            </p>
                            <h3 style={h3Style}>17.3 Class action waiver</h3>
                            <p className="fz-font-lg neutral-900 mb-20" style={upperStyle}>
                                You and we agree that each may bring claims against the other only in an individual capacity, and not as a plaintiff or class member in any purported class, collective, consolidated, or representative proceeding. The arbitrator may not consolidate more than one person&apos;s claims and may not preside over any form of a representative or class proceeding.
                            </p>
                            <h3 style={h3Style}>17.4 30-day opt-out</h3>
                            <p className="fz-font-lg neutral-900 mb-20">
                                You may opt out of the arbitration agreement in Sections 17.2 and 17.3 by emailing <a href="mailto:hello@fisga.co">hello@fisga.co</a> within 30 days of first accepting these Terms, with your name, account email, and a clear statement that you opt out of arbitration. Opting out does not affect any other part of these Terms.
                            </p>
                            <h3 style={h3Style}>17.5 Exceptions</h3>
                            <p className="fz-font-lg neutral-900 mb-20">
                                Either party may bring an individual action in small-claims court, and either party may seek injunctive or equitable relief in a court of competent jurisdiction to protect its intellectual property or Confidential Information. If the class action waiver in Section 17.3 is found unenforceable as to a particular claim, that claim will be severed and heard in court, and the rest of this Section will remain in effect.
                            </p>
                            <h3 style={h3Style}>17.6 Governing law</h3>
                            <p className="fz-font-lg neutral-900 mb-50">
                                These Terms and any dispute are governed by the laws of the State of Utah, without regard to its conflict-of-laws rules. Subject to the arbitration agreement above, the state and federal courts located in Salt Lake County, Utah have exclusive jurisdiction over any dispute not subject to arbitration, and you consent to their jurisdiction and venue.
                            </p>

                            <h2 id="changes-to-terms" className="mb-20" style={{ scrollMarginTop: 140 }}>18. Changes to These Terms</h2>
                            <p className="fz-font-lg neutral-900 mb-50">
                                We may update these Terms from time to time. If we make material changes, we will update the &quot;Last updated&quot; date and provide reasonable notice, such as by email or an in-Service notice. Changes take effect when posted unless stated otherwise. Your continued use of the Service after changes take effect means you accept the updated Terms.
                            </p>

                            <h2 id="general" className="mb-20" style={{ scrollMarginTop: 140 }}>19. General</h2>
                            <p className="fz-font-lg neutral-900 mb-20"><strong>Entire agreement.</strong> These Terms, the Privacy Policy, the Data Use and Processing page, and any Order Form are the entire agreement between you and us about the Service and supersede prior agreements on that subject.</p>
                            <p className="fz-font-lg neutral-900 mb-20"><strong>Assignment.</strong> You may not assign these Terms without our prior written consent. We may assign them in connection with a merger, acquisition, or sale of assets.</p>
                            <p className="fz-font-lg neutral-900 mb-20"><strong>Severability.</strong> If any provision is found unenforceable, the rest remain in effect.</p>
                            <p className="fz-font-lg neutral-900 mb-20"><strong>No waiver.</strong> Our failure to enforce any provision is not a waiver of it.</p>
                            <p className="fz-font-lg neutral-900 mb-20"><strong>Force majeure.</strong> We are not liable for delays or failures caused by events beyond our reasonable control.</p>
                            <p className="fz-font-lg neutral-900 mb-20"><strong>Notices.</strong> We may give notices to you by email or through the Service. You may send notices to us at the contact below.</p>
                            <p className="fz-font-lg neutral-900 mb-50"><strong>Relationship.</strong> The parties are independent contractors. These Terms create no partnership, agency, or employment relationship.</p>

                            <h2 id="contact" className="mb-20" style={{ scrollMarginTop: 140 }}>20. Contact</h2>
                            <p className="fz-font-lg neutral-900 mb-0">
                                Fisga<br />
                                2720 S W Temple St<br />
                                South Salt Lake, UT 84115<br />
                                United States<br />
                                General: <a href="mailto:hello@fisga.co">hello@fisga.co</a><br />
                                Copyright/DMCA: <a href="mailto:hello@fisga.co">hello@fisga.co</a>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
