import Link from "next/link";
import { MainMenuRootList } from "@/components/layout/MobileMenuCloneContext";

const NAV_LINKS = [
    { href: "/", label: "Home" },
    { href: "/#what", label: "How It Works" },
    { href: "/#proof", label: "Studies" },
    { href: "/#faq", label: "FAQ" },
    { href: "/learn", label: "Learn" },
    { href: "/contact", label: "Contact" },
    { href: "https://koalendar.com/e/meet-with-fisga", label: "Book a demo", external: true },
];

function LinkSwap({ label }: { label: string }) {
    return (
        <span className="at-link-swap">
            <span className="text-1">{label}</span>
            <span className="text-2">{label}</span>
        </span>
    );
}

export default function MainMenuServer() {
    return (
        <MainMenuRootList>
            {NAV_LINKS.map((link) => (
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
        </MainMenuRootList>
    );
}
