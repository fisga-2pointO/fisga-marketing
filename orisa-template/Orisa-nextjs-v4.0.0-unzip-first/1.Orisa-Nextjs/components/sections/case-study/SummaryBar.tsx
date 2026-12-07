interface Props {
    date: string;
    category: string;
    text: string;
    locale?: "en" | "es";
}

export default function SummaryBar({ date, category, text, locale = "en" }: Props) {
    return (
        <div className="cs-summary bg-neutral-0 pt-120 pb-120">
            <div className="container-2200 px-lg-5 px-3">
                <p className="cs-eyebrow text-uppercase mb-3">{locale === "es" ? "Resumen del Estudio" : "Study Summary"}</p>
                <p className="cs-summary__meta mb-3">
                    {locale === "es" ? "Publicado" : "Published"} {date} &middot; {category}
                </p>
                <p className="cs-summary__text mb-0">{text}</p>
            </div>
        </div>
    );
}
