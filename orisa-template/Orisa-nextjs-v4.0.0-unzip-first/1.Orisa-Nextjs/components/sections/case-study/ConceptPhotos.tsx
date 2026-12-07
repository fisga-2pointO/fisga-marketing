import Image from "next/image";

interface ConceptPhoto {
    src: string;
    alt: string;
    width: number;
    height: number;
    label: string;
}

interface Props {
    items: ConceptPhoto[];
    ratio?: "43" | "11" | "169";
}

export default function ConceptPhotos({ items, ratio = "43" }: Props) {
    const colClass = items.length === 1 ? "col-12" : "col-md-6 col-12";
    return (
        <div className="row g-4 mb-5">
            {items.map((item, i) => (
                <div key={i} className={`${colClass} at_fade_anim`} data-delay={`0.${i + 1}`}>
                    <div className={`cs-photo cs-photo--${ratio}`}>
                        <Image
                            className="cs-photo__img"
                            src={item.src}
                            alt={item.alt}
                            width={item.width}
                            height={item.height}
                        />
                    </div>
                    <div className="cs-concept-label text-uppercase">{item.label}</div>
                </div>
            ))}
        </div>
    );
}
