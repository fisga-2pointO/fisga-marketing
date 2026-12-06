interface BarRow {
    label: string;
    value: string;
    pct: number;
    tone?: "accent" | "neutral" | "muted";
}

interface Props {
    title: string;
    rows: BarRow[];
}

const TONE_CLASS: Record<string, string> = {
    accent: "cs-bar__fill--accent",
    neutral: "cs-bar__fill--neutral",
    muted: "cs-bar__fill--muted",
};

export default function BarList({ title, rows }: Props) {
    return (
        <div className="cs-barlist at_fade_anim">
            <div className="cs-barlist__title">{title}</div>
            {rows.map((row, i) => (
                <div key={i} className="cs-bar">
                    <div className="cs-bar__meta">
                        <span className="cs-bar__label">{row.label}</span>
                        <span className="cs-bar__value">{row.value}</span>
                    </div>
                    <div className="cs-bar__track">
                        <div
                            className={`cs-bar__fill ${TONE_CLASS[row.tone ?? "neutral"]}`}
                            style={{ width: `${row.pct}%` }}
                        />
                    </div>
                </div>
            ))}
        </div>
    );
}
