import Link from "next/link";

// Footer 7 (Home 7) - Fisga footer: nav row, output types, resources, contact, legal, bottom bar

const NAV_LINKS = [
    { label: "Home", href: "/", delay: "0.1" },
    { label: "Learn", href: "/learn", delay: "0.2" },
    { label: "Case Studies", href: "/case-studies", delay: "0.3" },
    { label: "FAQ", href: "/faq", delay: "0.4" },
    { label: "Contact", href: "/contact", delay: "0.5" },
    { label: "Book a demo", href: "https://koalendar.com/e/meet-with-fisga", delay: "0.6" },
];

const OUTPUT_TYPES = [
    { label: "Market Readiness", href: "#types" },
    { label: "Pricing Intelligence", href: "#types" },
    { label: "Audience Map", href: "#types" },
    { label: "Concept Clarity", href: "#types" },
    { label: "Story Fit", href: "#types" },
    { label: "Growth Map", href: "#types" },
];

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

export default function Footer7() {
    return (
        <footer className="footer-7 overflow-hidden">
            <div className="container-2200 px-lg-5 px-3">
                {/* Top navigation */}
                <div className="footer-7__top">
                    <nav className="footer-7__nav" aria-label="Footer navigation">
                        {NAV_LINKS.map((link) => (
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
                                <p className="footer-7__contact-line neutral-0 mb-3 at_fade_anim" data-delay="0.1">Output Types</p>
                                <ul className="list-unstyled mb-0">
                                    {OUTPUT_TYPES.map((item, i) => (
                                        <li key={item.label} className="at_fade_anim" data-delay={`0.${i + 1}`}>
                                            <Link href={item.href}>
                                                <div className="d-flex align-items-center gap-2">
                                                    {item.label}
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
                                <p className="footer-7__contact-line neutral-0 mb-1 at_fade_anim" data-delay="0.1">
                                    <Link href="/learn">Learn</Link>
                                </p>
                                <p className="footer-7__contact-line neutral-0 mb-1 at_fade_anim" data-delay="0.2">
                                    <Link href="/case-studies">Case Studies</Link>
                                </p>
                                <p className="footer-7__contact-line neutral-0 mb-1 at_fade_anim" data-delay="0.3">
                                    <Link href="/faq">FAQ</Link>
                                </p>
                                <p className="footer-7__contact-line neutral-0 mb-3 at_fade_anim" data-delay="0.4">
                                    <Link href="/methodology">Methodology</Link>
                                </p>
                                <p className="footer-7__contact-line neutral-0 mb-1 at_fade_anim" data-delay="0.5">
                                    <Link href="/contact">Contact</Link>
                                </p>
                                <p className="footer-7__contact-line neutral-0 mb-1 at_fade_anim" data-delay="0.6">
                                    <Link href="mailto:hello@fisga.co">hello@fisga.co</Link>
                                </p>
                                <p className="footer-7__contact-line neutral-0 mb-0 at_fade_anim" data-delay="0.7">
                                    <Link href="https://www.linkedin.com/company/fisga-ai-insights/" target="_blank" rel="noopener">LinkedIn &#8599;</Link>
                                </p>
                            </div>
                        </div>

                        {/* Legal */}
                        <div className="col-xxl-3 col-lg-4 col-md-6 ms-xxl-auto">
                            <div className="footer-7__contact">
                                <p className="footer-7__contact-line neutral-0 mb-1 at_fade_anim" data-delay="0.1">
                                    <Link href="/terms-of-service">Terms of Service</Link>
                                </p>
                                <p className="footer-7__contact-line neutral-0 mb-1 at_fade_anim" data-delay="0.2">
                                    <Link href="/privacy-policy">Privacy Policy</Link>
                                </p>
                                <p className="footer-7__contact-line neutral-0 mb-0 at_fade_anim" data-delay="0.3">
                                    <Link href="/data-use">Data Use &amp; Processing</Link>
                                </p>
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
                        <span className="footer-7__copy">Salt Lake City, Utah &middot; Serving US CPG brands, the agencies that serve them, and international brands entering the US</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
