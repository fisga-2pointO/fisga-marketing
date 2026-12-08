import Layout from "@/components/layout/Layout";
import RevealText from "@/components/effects/RevealText";
import ContactForm from "@/components/sections/contact/ContactForm";

export const metadata = {
    title: "Contact Fisga",
    description: "Send Fisga a message or book a time directly, without leaving the page.",
    alternates: {
        canonical: "https://www.fisga.co/contact",
        languages: { en: "https://www.fisga.co/contact", es: "https://www.fisga.co/es/contact" },
    },
};

export default function ContactPage() {
    return (
        <Layout headerStyle={7} footerStyle={7} headerProps={{ forceLogo: "white" }} locale="en" altHref="/es/contact">
            {/* SECTION 1 — Hero with the contact form */}
            <div className="cs-hero bg-neutral-950 pt-160 pb-100">
                <div className="container-2200 px-lg-5 px-3">
                    <div className="row g-5 align-items-start">
                        <div className="col-lg-7">
                            <p className="cs-eyebrow text-uppercase mb-4">Contact</p>
                            <h1 className="cs-hero__title mb-0 reveal-text">
                                <RevealText>Let&apos;s talk.</RevealText>
                            </h1>
                            <p className="cs-hero__dek mt-30 mb-0">
                                Send us a note, or pick a time below. Either way, you stay right here.
                            </p>
                        </div>
                        <div className="col-lg-5">
                            <ContactForm idPrefix="contact-page" />
                        </div>
                    </div>
                </div>
            </div>

            {/* SECTION 2 — Book a time, embedded inline (no redirect) */}
            <div className="bg-neutral-0 pt-120 pb-120">
                <div className="container-2200 px-lg-5 px-3">
                    <p className="cs-eyebrow text-uppercase mb-30">Prefer to book directly?</p>
                    <div
                        style={{
                            borderRadius: 12,
                            overflow: "hidden",
                            border: "1px solid var(--at-neutral-100)",
                        }}
                    >
                        <iframe
                            src="https://koalendar.com/e/meet-with-fisga"
                            title="Book a meeting with Fisga"
                            loading="lazy"
                            style={{ width: "100%", height: "750px", border: "0", display: "block" }}
                        />
                    </div>
                </div>
            </div>
        </Layout>
    );
}
