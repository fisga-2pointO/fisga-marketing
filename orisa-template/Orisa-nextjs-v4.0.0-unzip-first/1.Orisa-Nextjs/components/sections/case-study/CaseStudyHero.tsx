import RevealText from "@/components/effects/RevealText";

interface Props {
    category: string;
    headline: React.ReactNode;
    dek: string;
    date: string;
}

export default function CaseStudyHero({ category, headline, dek, date }: Props) {
    return (
        <div className="cs-hero bg-neutral-950 pt-160 pb-100">
            <div className="container-2200 px-lg-5 px-3">
                <p className="cs-eyebrow text-uppercase mb-4">{category}</p>
                <h1 className="cs-hero__title mb-40 reveal-text">
                    <RevealText>{headline}</RevealText>
                </h1>
                <p className="cs-hero__dek mb-3">{dek}</p>
                <p className="cs-hero__meta mb-0">Published {date}</p>
            </div>
        </div>
    );
}
