import RevealText from "@/components/effects/RevealText";

interface Props {
    eyebrow: string;
    heading: React.ReactNode;
    paragraphs: string[];
    bg?: "light" | "dark" | "alt";
    aside?: React.ReactNode;
    id?: string;
}

const BG_CLASS: Record<string, string> = {
    light: "bg-neutral-0",
    alt: "bg-neutral-50",
    dark: "bg-neutral-950 cs-section--dark",
};

export default function TwoColSection({ eyebrow, heading, paragraphs, bg = "light", aside, id }: Props) {
    return (
        <div id={id} className={`cs-section ${BG_CLASS[bg]} pt-120 pb-120`}>
            <div className="container-2200 px-lg-5 px-3">
                <p className="cs-eyebrow text-uppercase mb-4">{eyebrow}</p>
                <div className="row g-4 g-xl-5">
                    <div className="col-lg-7 col-12">
                        <h2 className="cs-section__heading mb-32 reveal-text">
                            <RevealText>{heading}</RevealText>
                        </h2>
                        {paragraphs.map((p, i) => (
                            <p key={i} className="cs-body-text at_fade_anim" data-delay={`0.${i + 1}`}>
                                {p}
                            </p>
                        ))}
                    </div>
                    {aside && <div className="col-lg-5 col-12">{aside}</div>}
                </div>
            </div>
        </div>
    );
}
