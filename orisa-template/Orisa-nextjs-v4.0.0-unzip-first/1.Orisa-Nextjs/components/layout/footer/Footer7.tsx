import Link from "next/link";

// Footer 7 (Home 7) - Fisga footer: nav row, output types, resources, contact, legal, bottom bar

type Locale = "en" | "es";

const NAV_LINKS: Record<Locale, Array<{ label: string; href: string; delay: string }>> = {
    en: [
        { label: "Home", href: "/", delay: "0.1" },
        { label: "Learn", href: "/learn", delay: "0.2" },
        { label: "Case Studies", href: "/case-studies", delay: "0.3" },
        { label: "FAQ", href: "/faq", delay: "0.4" },
        { label: "Contact", href: "/contact", delay: "0.5" },
        { label: "Book a demo", href: "https://koalendar.com/e/meet-with-fisga", delay: "0.6" },
    ],
    es: [
        { label: "Inicio", href: "/es", delay: "0.1" },
        { label: "Aprende", href: "/es/learn", delay: "0.2" },
        { label: "Casos de Estudio", href: "/es/case-studies", delay: "0.3" },
        { label: "Preguntas Frecuentes", href: "/es/faq", delay: "0.4" },
        { label: "Contacto", href: "/es/contact", delay: "0.5" },
        { label: "Reserva una demo", href: "https://koalendar.com/e/meet-with-fisga", delay: "0.6" },
    ],
};

const OUTPUT_TYPES: Record<Locale, string[]> = {
    en: ["Market Readiness", "Pricing Intelligence", "Audience Map", "Concept Clarity", "Story Fit", "Growth Map"],
    es: ["Preparación del Mercado", "Inteligencia de Precios", "Mapa de Audiencia", "Claridad del Concepto", "Ajuste del Mensaje", "Mapa de Crecimiento"],
};

const RESOURCES_LABEL: Record<Locale, string> = { en: "Output Types", es: "Tipos de Entregables" };

const RESOURCE_LINKS: Record<Locale, Array<{ label: string; href: string }>> = {
    en: [
        { label: "Learn", href: "/learn" },
        { label: "Case Studies", href: "/case-studies" },
        { label: "FAQ", href: "/faq" },
        { label: "Methodology", href: "/methodology" },
        { label: "Contact", href: "/contact" },
    ],
    es: [
        { label: "Aprende", href: "/es/learn" },
        { label: "Casos de Estudio", href: "/es/case-studies" },
        { label: "Preguntas Frecuentes", href: "/es/faq" },
        { label: "Metodología", href: "/es/methodology" },
        { label: "Contacto", href: "/es/contact" },
    ],
};

const LEGAL_LINKS: Record<Locale, Array<{ label: string; href: string }>> = {
    en: [
        { label: "Terms of Service", href: "/terms-of-service" },
        { label: "Privacy Policy", href: "/privacy-policy" },
        { label: "Data Use & Processing", href: "/data-use" },
    ],
    es: [
        { label: "Términos de Servicio", href: "/es/terms-of-service" },
        { label: "Política de Privacidad", href: "/es/privacy-policy" },
        { label: "Uso y Procesamiento de Datos", href: "/es/data-use" },
    ],
};

const BOTTOM_TEXT: Record<Locale, string> = {
    en: "Salt Lake City, Utah · Serving US CPG brands, the agencies that serve them, and international brands entering the US",
    es: "Salt Lake City, Utah · Al servicio de marcas de consumo masivo en EE. UU., las agencias que las representan, y marcas internacionales que ingresan al mercado estadounidense",
};

const LANG_SWITCH_LABEL: Record<Locale, string> = { en: "Español", es: "English" };

const NAV_ARROW_SVG = (
    <svg className="footer-7__nav-arrow" xmlns="http://www.w3.org/2000/svg" width="14" height="13" viewBox="0 0 14 13" fill="none" aria-hidden="true">
        <path d="M11.0037 3.41421L2.39712 12.0208L0.98291 10.6066L9.5895 2H2.00373V0H13.0037V11H11.0037V3.41421Z" fill="currentColor" />
    </svg>
);

const SOCIAL_ARROW_SVG = (
    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="10" viewBox="0 0 12 10" fill="none" aria-hidden="true">
        <path d="M7.60201e-05 6.26559L0 2.03894e-05L1.49997 -4.58971e-07L1.50004 4.87322L9.12873 4.87329L6.16652 2.12355L7.22714 1.139L12 5.56948L7.22713 10L6.16652 9.01545L9.12876 6.26566L7.60201e-05 6.26559Z" fill="currentColor" />
    </svg>
);

const DECO_SVG_1 = (
    <svg xmlns="http://www.w3.org/2000/svg" width="57" height="91" viewBox="0 0 57 91" fill="none">
        <path opacity="0.1" d="M0 0L56.4024 33.572V90.336L0 56.46V0Z" fill="#515151" />
    </svg>
);

const DECO_SVG_2 = (
    <svg xmlns="http://www.w3.org/2000/svg" width="113" height="68" viewBox="0 0 113 68" fill="none">
        <path opacity="0.3" d="M0 33.876L56.4024 0L112.805 33.876V34.1294L56.4024 68.0054L0 34.1294V33.876Z" fill="#515151" />
    </svg>
);

const DECO_SVG_3 = (
    <svg xmlns="http://www.w3.org/2000/svg" width="57" height="91" viewBox="0 0 57 91" fill="none">
        <path opacity="0.2" d="M56.4009 0L8.7738e-05 33.5367V90.2413L56.4009 56.4008V0Z" fill="#515151" />
    </svg>
);

export default function Footer7({ locale = "en", altHref }: { locale?: Locale; altHref?: string }) {
    const navLinks = NAV_LINKS[locale];
    const outputTypes = OUTPUT_TYPES[locale];
    const resourceLinks = RESOURCE_LINKS[locale];
    const legalLinks = LEGAL_LINKS[locale];
    const switchHref = altHref ?? (locale === "en" ? "/es" : "/");
    const switchTargetLocale: Locale = locale === "en" ? "es" : "en";

    return (
        <footer className="footer-7 overflow-hidden">
            <div className="container-2200 px-lg-5 px-3">
                {/* Top navigation */}
                <div className="footer-7__top">
                    <nav className="footer-7__nav" aria-label="Footer navigation">
                        {navLinks.map((link) => (
                            <Link
                                key={link.label}
                                className="footer-7__nav-link at_fade_anim"
                                data-delay={link.delay}
                                href={link.href}
                                target={link.href.startsWith("http") ? "_blank" : undefined}
                                rel={link.href.startsWith("http") ? "noopener" : undefined}
                            >
                                <span>{link.label}</span>
                                {NAV_ARROW_SVG}
                            </Link>
                        ))}
                    </nav>
                </div>

                <div className="footer-7__mid">
                    <div className="row g-5">
                        {/* Output Types */}
                        <div className="col-xxl-3 col-lg-4 col-md-6">
                            <div className="alt-footer-social-item">
                                <p className="footer-7__contact-line neutral-0 mb-3 at_fade_anim" data-delay="0.1">{RESOURCES_LABEL[locale]}</p>
                                <ul className="list-unstyled mb-0">
                                    {outputTypes.map((label, i) => (
                                        <li key={label} className="at_fade_anim" data-delay={`0.${i + 1}`}>
                                            <Link href="#types">
                                                <div className="d-flex align-items-center gap-2">
                                                    {label}
                                                </div>
                                                {SOCIAL_ARROW_SVG}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* Decorative object */}
                        <div className="col-xxl-3 d-none d-xxl-block pt-4">
                            <div className="row p-relative pt-4">
                                <div className="pt-4">
                                    <div className="col-4 ms-auto pt-4">
                                        <div className="at-about-svg-wrap">
                                            {DECO_SVG_1}
                                            {DECO_SVG_2}
                                            {DECO_SVG_3}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Resources + Contact */}
                        <div className="col-xxl-3 col-lg-4 col-md-6">
                            <div className="footer-7__contact">
                                {resourceLinks.map((link, i) => (
                                    <p
                                        key={link.label}
                                        className={`footer-7__contact-line neutral-0 ${i === resourceLinks.length - 1 ? "mb-3" : "mb-1"} at_fade_anim`}
                                        data-delay={`0.${i + 1}`}
                                    >
                                        <Link href={link.href}>{link.label}</Link>
                                    </p>
                                ))}
                                <p className="footer-7__contact-line neutral-0 mb-1 at_fade_anim" data-delay="0.5">
                                    <Link href="mailto:hello@fisga.co">hello@fisga.co</Link>
                                </p>
                                <p className="footer-7__contact-line neutral-0 mb-1 at_fade_anim" data-delay="0.6">
                                    <Link href="https://www.linkedin.com/company/fisga-ai-insights/" target="_blank" rel="noopener">LinkedIn &#8599;</Link>
                                </p>
                                <p className="footer-7__contact-line neutral-0 mb-0 at_fade_anim" data-delay="0.7">
                                    <Link href={switchHref} hrefLang={switchTargetLocale} lang={switchTargetLocale}>{LANG_SWITCH_LABEL[locale]}</Link>
                                </p>
                            </div>
                        </div>

                        {/* Legal */}
                        <div className="col-xxl-3 col-lg-4 col-md-6 ms-xxl-auto">
                            <div className="footer-7__contact">
                                {legalLinks.map((link, i) => (
                                    <p
                                        key={link.label}
                                        className={`footer-7__contact-line neutral-0 ${i === legalLinks.length - 1 ? "mb-0" : "mb-1"} at_fade_anim`}
                                        data-delay={`0.${i + 1}`}
                                    >
                                        <Link href={link.href}>{link.label}</Link>
                                    </p>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Big word */}
                    <div className="at_fade_anim text-center" data-delay="0.1">
                        <h2 className="footer-7__word fw-900 mb-0 text-scale-anim" aria-hidden="true">
                            FISGA
                        </h2>
                    </div>
                </div>

                {/* Bottom */}
                <div className="footer-7__bottom" data-delay="0.1" data-start="100%">
                    <div className="footer-7__bottom-inner d-flex flex-wrap gap-3 align-items-center justify-content-between">
                        <span className="footer-7__copy">{BOTTOM_TEXT[locale]}</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
