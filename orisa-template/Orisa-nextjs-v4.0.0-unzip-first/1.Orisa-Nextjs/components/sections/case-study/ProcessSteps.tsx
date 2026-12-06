interface Step {
    num: string;
    name: string;
    detail: string;
}

interface Props {
    steps: Step[];
}

export default function ProcessSteps({ steps }: Props) {
    return (
        <div className="cs-process row g-4 mb-5">
            {steps.map((step) => (
                <div key={step.num} className="col-md-6 col-xl-3 col-12">
                    <div className="cs-process__step at_fade_anim">
                        <div className="cs-process__num">{step.num}</div>
                        <div className="cs-process__name">{step.name}</div>
                        <p className="cs-process__detail mb-0">{step.detail}</p>
                    </div>
                </div>
            ))}
        </div>
    );
}
