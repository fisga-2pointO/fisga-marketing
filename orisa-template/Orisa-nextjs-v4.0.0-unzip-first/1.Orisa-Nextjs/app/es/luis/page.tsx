import Image from "next/image";
import type { Metadata, Viewport } from "next";
import ContactButton from "@/app/ed/ContactButton";

export const metadata: Metadata = {
    title: "Luis Farfan · Fisga",
    description: "Guarda el contacto de Luis Farfan, reserva una reunión, o sigue a Fisga.",
    robots: { index: false, follow: true },
    alternates: {
        canonical: "https://www.fisga.co/es/luis",
        languages: { en: "https://www.fisga.co/luis", es: "https://www.fisga.co/es/luis" },
    },
    openGraph: {
        title: "Luis Farfan · Fisga",
        description: "Guarda el contacto de Luis Farfan, reserva una reunión, o sigue a Fisga.",
        url: "https://www.fisga.co/es/luis",
        type: "profile",
        images: [
            {
                url: "https://www.fisga.co/assets/imgs/pages/home-7/team/luis.jpg",
                width: 800,
                height: 640,
                alt: "Luis Farfan",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Luis Farfan · Fisga",
        description: "Guarda el contacto de Luis Farfan, reserva una reunión, o sigue a Fisga.",
        images: ["https://www.fisga.co/assets/imgs/pages/home-7/team/luis.jpg"],
    },
};

export const viewport: Viewport = {
    themeColor: "#0F0F0F",
};

const LINKS = [
    { type: "link" as const, label: "Guardar mi contacto", href: "/luis/luis.vcf", primary: true },
    { type: "link" as const, label: "LinkedIn", href: "https://www.linkedin.com/in/ljfarfan/", external: true },
    { type: "link" as const, label: "Sitio de Fisga", href: "/es" },
    {
        type: "link" as const,
        label: "Boletín Building Fisga",
        href: "https://www.linkedin.com/build-relation/newsletter-follow?entityUrn=7508622648260706304",
        external: true,
    },
    { type: "email" as const, label: "Enviarme un correo" },
    { type: "tel" as const, label: "Llamarme" },
    { type: "link" as const, label: "Reservar una reunión", href: "https://calendly.com/ljfarfan/30-min-with-luis-1?utm_source=schedule_from_linkedin", external: true },
];

export default function LuisContactPageEs() {
    return (
        <div className="ed-card bg-neutral-950">
            <div className="ed-card__dots" aria-hidden="true" />
            <div className="ed-card__inner">
                <div className="ed-card__top reveal">
                    <a href="/es" className="ed-card__logo" aria-label="Inicio de Fisga">
                        <Image
                            width={1384}
                            height={471}
                            src="/assets/imgs/template/logo/fisga-logo-white-dot.png"
                            alt="Fisga"
                            priority
                            style={{ width: "148px", height: "auto" }}
                        />
                    </a>
                    <div className="ed-card__toggle" role="group" aria-label="Idioma">
                        <a href="/luis" hrefLang="en" lang="en" className="ed-card__toggle-seg">EN</a>
                        <span className="ed-card__toggle-seg ed-card__toggle-seg--active">ES</span>
                    </div>
                </div>

                <h1 className="ed-card__name reveal" style={{ animationDelay: ".08s" }}>Luis Farfan</h1>
                <p className="ed-card__role reveal" style={{ animationDelay: ".16s" }}>CRO y Cofundador, Fisga</p>
                <p className="ed-card__tagline reveal" style={{ animationDelay: ".24s" }}>Sabe antes de gastar.</p>

                <div className="ed-card__actions">
                    {LINKS.map((link, i) => {
                        const className = `at-btn ed-card__btn reveal ${"primary" in link && link.primary ? "ed-card__btn--primary" : ""}`;
                        const style = { animationDelay: `${0.32 + i * 0.08}s` };
                        if (link.type === "email") {
                            return (
                                <ContactButton
                                    key="email"
                                    kind="email"
                                    userCodes={[108, 117, 105, 115]}
                                    label={link.label}
                                    className={className}
                                    style={style}
                                />
                            );
                        }
                        if (link.type === "tel") {
                            return (
                                <ContactButton
                                    key="tel"
                                    kind="tel"
                                    digitCodes={[49, 56, 48, 49, 51, 48, 48, 53, 55, 49, 48]}
                                    label={link.label}
                                    className={className}
                                    style={style}
                                />
                            );
                        }
                        return (
                            <a
                                key={link.href}
                                href={link.href}
                                target={link.external ? "_blank" : undefined}
                                rel={link.external ? "noopener" : undefined}
                                className={className}
                                style={style}
                            >
                                {link.label}
                            </a>
                        );
                    })}
                </div>
            </div>

            <style>{`
                .ed-card {
                    position: relative;
                    min-height: 100vh;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 32px 20px;
                    overflow: hidden;
                }
                .ed-card__dots {
                    position: absolute;
                    top: 0;
                    right: 0;
                    width: min(58vw, 260px);
                    height: min(58vw, 260px);
                    background-image: radial-gradient(var(--at-theme-primary) 1.5px, transparent 1.5px);
                    background-size: 22px 22px;
                    -webkit-mask-image: radial-gradient(circle at top right, rgba(0, 0, 0, .45) 0%, transparent 65%);
                    mask-image: radial-gradient(circle at top right, rgba(0, 0, 0, .45) 0%, transparent 65%);
                    pointer-events: none;
                }
                @media (min-width: 480px) {
                    .ed-card__dots {
                        width: min(45vw, 420px);
                        height: min(45vw, 420px);
                    }
                }
                .ed-card__inner {
                    position: relative;
                    z-index: 1;
                    width: 100%;
                    max-width: 420px;
                    display: flex;
                    flex-direction: column;
                    align-items: flex-start;
                }
                .ed-card__top {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    width: 100%;
                    margin-bottom: 40px;
                }
                .ed-card__logo {
                    display: block;
                }
                .ed-card__toggle {
                    display: flex;
                    align-items: center;
                    gap: 2px;
                    border: 1px solid rgba(255, 255, 255, 0.24);
                    border-radius: 50px;
                    padding: 3px;
                }
                .ed-card__toggle-seg {
                    font-family: var(--at-ff-body);
                    font-size: 13px;
                    font-weight: 700;
                    letter-spacing: 0.02em;
                    color: var(--at-neutral-0);
                    opacity: 0.55;
                    text-decoration: none;
                    border-radius: 50px;
                    padding: 5px 14px;
                }
                a.ed-card__toggle-seg:hover {
                    opacity: 0.85;
                }
                .ed-card__toggle-seg--active {
                    background-color: var(--at-theme-primary);
                    color: var(--at-neutral-950);
                    opacity: 1;
                }
                .ed-card__name {
                    font-family: var(--at-ff-heading);
                    color: var(--at-neutral-0);
                    font-size: clamp(28px, 7vw, 36px);
                    font-weight: 700;
                    letter-spacing: -0.02em;
                    margin: 0 0 8px;
                }
                .ed-card__role {
                    font-family: var(--at-ff-body);
                    color: var(--at-neutral-0);
                    opacity: 0.8;
                    font-size: 17px;
                    margin: 0 0 4px;
                }
                .ed-card__tagline {
                    font-family: var(--at-ff-body);
                    color: var(--at-theme-primary);
                    font-size: 15px;
                    font-weight: 600;
                    margin: 0 0 32px;
                }
                .ed-card__actions {
                    display: flex;
                    flex-direction: column;
                    gap: 12px;
                    width: 100%;
                }
                .ed-card__btn {
                    width: 100%;
                    text-align: center;
                    text-decoration: none;
                    text-transform: none;
                    border: 1px solid rgba(255, 255, 255, 0.16);
                    background-color: rgba(255, 255, 255, 0.04);
                    font-family: inherit;
                    cursor: pointer;
                }
                .ed-card__btn:hover {
                    background-color: rgba(255, 255, 255, 0.08);
                }
                .ed-card__btn--primary {
                    background-color: var(--at-theme-primary);
                    color: var(--at-neutral-950);
                    border-color: var(--at-theme-primary);
                }
                .ed-card__btn--primary:hover {
                    background-color: var(--at-theme-primary);
                    opacity: 0.88;
                    color: var(--at-neutral-950);
                }
                @media (prefers-reduced-motion: no-preference) {
                    .reveal {
                        opacity: 0;
                        transform: translateY(10px);
                        animation: edIn .5s ease forwards;
                    }
                }
                @keyframes edIn {
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
            `}</style>
        </div>
    );
}
