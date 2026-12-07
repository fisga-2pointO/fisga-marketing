import RevealText from "@/components/effects/RevealText";

interface VerdictBox {
    label: string;
    title: string;
    body: string;
}

interface Props {
    heading: React.ReactNode;
    paragraphs: string[];
    verdicts: VerdictBox[];
    locale?: "en" | "es";
}

export default function AnswerBand({ heading, paragraphs, verdicts, locale = "en" }: Props) {
    return (
        <div className="cs-answer pt-140 pb-140">
            <div className="container-2200 px-lg-5 px-3">
                <p className="cs-eyebrow cs-eyebrow--on-accent text-uppercase mb-4">{locale === "es" ? "La Respuesta" : "The Answer"}</p>
                <h2 className="cs-section__heading cs-section__heading--on-accent mb-32 reveal-text" style={{ maxWidth: 800 }}>
                    <RevealText>{heading}</RevealText>
                </h2>
                {paragraphs.map((p, i) => (
                    <p key={i} className="cs-body-text cs-body-text--on-accent at_fade_anim" style={{ maxWidth: 720 }}>
                        {p}
                    </p>
                ))}
                <div className="row g-4 mt-2">
                    {verdicts.map((v, i) => (
                        <div key={i} className="col-md-6 col-xl-3 col-12">
                            <div className="cs-box cs-box--on-accent at_fade_anim" data-delay={`0.${i + 1}`}>
                                <div className="cs-box__label text-uppercase">{v.label}</div>
                                <h3 className="cs-box__title">{v.title}</h3>
                                <p className="cs-box__body mb-0">{v.body}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
