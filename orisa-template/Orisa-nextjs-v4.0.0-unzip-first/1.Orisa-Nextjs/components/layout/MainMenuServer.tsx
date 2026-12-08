import Link from "next/link";
import { MainMenuRootList } from "@/components/layout/MobileMenuCloneContext";

export type Locale = "en" | "es";

type NavLink = { href: string; label: string; external?: boolean };

const NAV_LINKS: Record<Locale, NavLink[]> = {
    en: [
        { href: "/", label: "Home" },
        { href: "/#what", label: "How It Works" },
        { href: "/#proof", label: "Studies" },
        { href: "/#faq", label: "FAQ" },
        { href: "/learn", label: "Learn" },
        { href: "/contact", label: "Contact" },
        { href: "https://koalendar.com/e/meet-with-fisga", label: "Book a demo", external: true },
    ],
    es: [
        { href: "/es", label: "Inicio" },
        { href: "/es/#what", label: "Cómo Funciona" },
        { href: "/es/#proof", label: "Estudios" },
        { href: "/es/#faq", label: "Preguntas Frecuentes" },
        { href: "/es/learn", label: "Aprende" },
        { href: "/es/contact", label: "Contacto" },
        { href: "https://koalendar.com/e/meet-with-fisga", label: "Reserva una demo", external: true },
    ],
};

function LinkSwap({ label }: { label: string }) {
    return (
        <span className="at-link-swap">
            <span className="text-1">{label}</span>
            <span className="text-2">{label}</span>
        </span>
    );
}

export default function MainMenuServer({
    locale = "en",
    altHref,
}: {
    locale?: Locale;
    altHref?: string;
}) {
    const links = NAV_LINKS[locale];
    const switchLabel = locale === "en" ? "Español" : "English";
    const switchHref = altHref ?? (locale === "en" ? "/es" : "/");
    const switchTargetLocale: Locale = locale === "en" ? "es" : "en";

    return (
        <MainMenuRootList>
            {links.map((link) => (
                <li key={link.label}>
                    <Link
                        href={link.href}
                        target={link.external ? "_blank" : undefined}
                        rel={link.external ? "noopener" : undefined}
                    >
                        <LinkSwap label={link.label} />
                    </Link>
                </li>
            ))}
            <li key="lang-switch" className="at-lang-switch">
                <Link href={switchHref} hrefLang={switchTargetLocale} lang={switchTargetLocale}>
                    <LinkSwap label={switchLabel} />
                </Link>
            </li>
        </MainMenuRootList>
    );
}
