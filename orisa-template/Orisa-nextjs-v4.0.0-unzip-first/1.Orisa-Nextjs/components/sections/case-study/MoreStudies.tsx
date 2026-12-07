import Link from "next/link";

interface StudyLink {
    href: string;
    tag: string;
    title: string;
}

interface Props {
    prev?: StudyLink;
    next?: StudyLink;
    locale?: "en" | "es";
}

export default function MoreStudies({ prev, next, locale = "en" }: Props) {
    const t = locale === "es"
        ? {
            eyebrow: "Sigue Explorando",
            heading: "Otra decisión. Otra respuesta.",
            prevDir: "← Estudio anterior",
            nextDir: "Siguiente estudio →",
            viewAll: "Ver todos los estudios →",
            viewAllHref: "/es/case-studies",
        }
        : {
            eyebrow: "Keep Exploring",
            heading: "Another decision. Another answer.",
            prevDir: "← Previous study",
            nextDir: "Next study →",
            viewAll: "View all studies →",
            viewAllHref: "/case-studies",
        };
    return (
        <div className="cs-more bg-neutral-50 pt-120 pb-120">
            <div className="container-2200 px-lg-5 px-3">
                <p className="cs-eyebrow text-uppercase mb-4">{t.eyebrow}</p>
                <h2 className="cs-section__heading mb-40">{t.heading}</h2>
                <div className="row g-4">
                    {prev && (
                        <div className="col-md-6 col-12">
                            <Link href={prev.href} className="cs-nav-card">
                                <span className="cs-nav-card__dir">{t.prevDir}</span>
                                <span className="cs-nav-card__tag">{prev.tag}</span>
                                <span className="cs-nav-card__title">{prev.title}</span>
                            </Link>
                        </div>
                    )}
                    {next && (
                        <div className="col-md-6 col-12">
                            <Link href={next.href} className="cs-nav-card">
                                <span className="cs-nav-card__dir">{t.nextDir}</span>
                                <span className="cs-nav-card__tag">{next.tag}</span>
                                <span className="cs-nav-card__title">{next.title}</span>
                            </Link>
                        </div>
                    )}
                </div>
                <Link href={t.viewAllHref} className="cs-nav-all mt-4 d-inline-block">
                    {t.viewAll}
                </Link>
            </div>
        </div>
    );
}
