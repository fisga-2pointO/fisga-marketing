import Image from "next/image";
import RevealText from "@/components/effects/RevealText";

interface HeroImage {
    src: string;
    alt: string;
    width: number;
    height: number;
}

interface Props {
    category: string;
    headline: React.ReactNode;
    dek: string;
    date: string;
    image?: HeroImage;
    locale?: "en" | "es";
}

export default function CaseStudyHero({ category, headline, dek, date, image, locale = "en" }: Props) {
    return (
        <div className={`cs-hero bg-neutral-950 pt-160 pb-100${image ? " cs-hero--photo" : ""}`}>
            {image && (
                <>
                    <Image
                        className="cs-hero__bg-img"
                        src={image.src}
                        alt={image.alt}
                        width={image.width}
                        height={image.height}
                        priority
                    />
                    <div className="cs-hero__overlay" aria-hidden="true" />
                </>
            )}
            <div className="container-2200 px-lg-5 px-3">
                <p className="cs-eyebrow text-uppercase mb-4">{category}</p>
                <h1 className="cs-hero__title mb-40 reveal-text">
                    <RevealText>{headline}</RevealText>
                </h1>
                <p className="cs-hero__dek mb-3">{dek}</p>
                <p className="cs-hero__meta mb-0">{locale === "es" ? "Publicado" : "Published"} {date}</p>
            </div>
        </div>
    );
}
