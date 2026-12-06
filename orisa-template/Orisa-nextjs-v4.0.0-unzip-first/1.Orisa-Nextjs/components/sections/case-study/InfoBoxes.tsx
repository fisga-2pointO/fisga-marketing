interface Box {
    label: string;
    title: string;
    body: string;
}

interface Props {
    boxes: Box[];
    layout?: "stack" | "row";
}

export default function InfoBoxes({ boxes, layout = "stack" }: Props) {
    return (
        <div className={layout === "row" ? "row g-4" : "d-flex flex-column gap-4"}>
            {boxes.map((box, i) => (
                <div key={i} className={layout === "row" ? "col-md-4 col-12" : undefined}>
                    <div className="cs-box at_fade_anim" data-delay={`0.${i + 1}`}>
                        <div className="cs-box__label text-uppercase">{box.label}</div>
                        <h3 className="cs-box__title">{box.title}</h3>
                        <p className="cs-box__body mb-0">{box.body}</p>
                    </div>
                </div>
            ))}
        </div>
    );
}
