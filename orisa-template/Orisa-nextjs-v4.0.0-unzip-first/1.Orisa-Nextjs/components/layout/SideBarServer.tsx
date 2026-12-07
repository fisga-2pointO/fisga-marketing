import Image from "next/image";
import Link from "next/link";
import MenuClone from "./MenuClone";
import { OffcanvasMenuMount } from "@/components/layout/MobileMenuCloneContext";

function CloseIconSvg() {
    return (
        <svg width="37" height="38" viewBox="0 0 37 38" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9.19141 9.80762L27.5762 28.1924" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M9.19141 28.1924L27.5762 9.80761" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

function SocialGrid() {
    return (
        <ul className="at-offcanvas-social__grid">
            <li>
                <a
                    href="https://www.linkedin.com/company/fisga-ai-insights/"
                    target="_blank"
                    rel="noopener"
                    className="at-offcanvas-social__link"
                    aria-label="LinkedIn"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                        <path fillRule="evenodd" clipRule="evenodd" d="M15.3352 15.339H12.6697V11.1622C12.6697 10.1662 12.6495 8.8845 11.2807 8.8845C9.89102 8.8845 9.67872 9.9683 9.67872 11.0887V15.339H7.01322V6.75H9.57372V7.9207H9.60822C9.96602 7.2457 10.836 6.53325 12.1357 6.53325C14.8365 6.53325 15.336 8.3108 15.336 10.6245L15.3352 15.339ZM4.00275 5.57475C3.14475 5.57475 2.4555 4.88025 2.4555 4.026C2.4555 3.1725 3.1455 2.47875 4.00275 2.47875C4.85775 2.47875 5.55075 3.1725 5.55075 4.026C5.55075 4.88025 4.857 5.57475 4.00275 5.57475ZM5.33925 15.339H2.66625V6.75H5.33925V15.339ZM16.6687 0H1.32825C0.594 0 0 0.5805 0 1.29675V16.7033C0 17.4202 0.594 18 1.32825 18H16.6665C17.4 18 18 17.4202 18 16.7033V1.29675C18 0.5805 17.4 0 16.6665 0H16.6687Z" fill="currentColor" />
                    </svg>
                    <span>LinkedIn</span>
                </a>
            </li>
        </ul>
    );
}

type Locale = "en" | "es";

const COPY: Record<Locale, { eyebrow: string; desc: string; getInTouch: string; bookDemo: string; followUs: string; close: string }> = {
    en: {
        eyebrow: "Decision intelligence",
        desc: "Market research built for the speed mid-market CPG brands and the agencies that serve them actually move at.",
        getInTouch: "Get in touch",
        bookDemo: "Book a demo",
        followUs: "Follow Us",
        close: "Close",
    },
    es: {
        eyebrow: "Inteligencia de decisión",
        desc: "Investigación de mercado hecha a la velocidad a la que realmente se mueven las marcas medianas de consumo masivo y las agencias que las representan.",
        getInTouch: "Contáctanos",
        bookDemo: "Reserva una demo",
        followUs: "Síguenos",
        close: "Cerrar",
    },
};

export default function SideBarServer({ locale = "en" }: { locale?: Locale }) {
    const t = COPY[locale];
    return (
        <OffcanvasMenuMount>
            {/* at-offcanvas-area */}
            <div className="at-offcanvas-area">
                <div className="at-offcanvas">
                    <div className="at-offcanvas-top d-flex align-items-center justify-content-between">
                        <div className="at-offcanvas-logo">
                            <Link href="/">
                                {/* This panel's background flips with the theme toggle
                                    (var(--at-common-white)), so the wordmark must too. */}
                                <Image
                                    width={2506}
                                    height={852}
                                    src="/assets/imgs/template/logo/fisga-logo-dark-dot.png"
                                    alt="Fisga"
                                    className="fisga-logo-dot fisga-logo-dot--light-bg"
                                    style={{ width: "148px", height: "auto" }}
                                />
                                <Image
                                    width={1384}
                                    height={471}
                                    src="/assets/imgs/template/logo/fisga-logo-white-dot.png"
                                    alt="Fisga"
                                    className="fisga-logo-dot fisga-logo-dot--dark-bg"
                                    style={{ width: "148px", height: "auto" }}
                                />
                            </Link>
                        </div>
                        <div className="at-offcanvas-close-btn">
                            <button type="button" className="close-btn close-sidebar" aria-label={t.close}>
                                <CloseIconSvg />
                            </button>
                        </div>
                    </div>
                    <div className="at-offcanvas-content d-none d-xl-block">
                        <h3 className="at-offcanvas-title">{t.eyebrow}</h3>
                        <p className="fz-font-lg">
                            {t.desc}
                        </p>
                    </div>
                    <div className="at-offcanvas-menu pb-50">
                        <nav />
                        <MenuClone />
                    </div>
                    <div className="at-offcanvas-contact">
                        <h5 className="at-offcanvas-title sm">{t.getInTouch}</h5>
                        <ul>
                            <li>
                                <a className="fz-font-lg" href="mailto:hello@fisga.co">hello@fisga.co</a>
                            </li>
                            <li>
                                <a className="fz-font-lg" href="https://koalendar.com/e/meet-with-fisga" target="_blank" rel="noopener">
                                    {t.bookDemo}
                                </a>
                            </li>
                        </ul>
                    </div>
                    <div className="at-offcanvas-social">
                        <h3 className="at-offcanvas-title sm">{t.followUs}</h3>
                        <SocialGrid />
                    </div>
                </div>
            </div>

            <div className="body-overlay sidebar-overlay" aria-hidden="true" />

            {/* at-offcanvas-2-area */}
            <div className="at-offcanvas-2-area">
                <div className="offcanvas-bg" />
                <div className="at-offcanvas-2-wrapper offcanvas-menu sidebar-left">
                    <div className="at-offcanvas-2-left">
                        <div className="at-header-logo d-flex justify-content-between align-items-center mb-50">
                            <Link href="/">
                                <Image
                                    width={1437}
                                    height={471}
                                    src="/assets/imgs/template/logo/fisga-logo-white-dot.png"
                                    alt="Fisga"
                                    className="fisga-logo-dot"
                                    style={{ width: "148px", height: "auto" }}
                                />
                            </Link>
                            <span className="hamburger-close-btn close-sidebar" role="button" tabIndex={0} aria-label={t.close}>
                                <CloseIconSvg />
                            </span>
                        </div>
                        <div className="at-offcanvas-menu counter-row">
                            <nav />
                        </div>
                        <div className="at-offcanvas-social">
                            <SocialGrid />
                        </div>
                        <span className="hamburger-close-btn hamburger-mobile-close-btn close-sidebar d-md-none" role="button" tabIndex={0} aria-label={t.close}>
                            {locale === "es" ? "CERRAR" : "CLOSE"}
                        </span>
                    </div>
                </div>
            </div>
        </OffcanvasMenuMount>
    );
}
