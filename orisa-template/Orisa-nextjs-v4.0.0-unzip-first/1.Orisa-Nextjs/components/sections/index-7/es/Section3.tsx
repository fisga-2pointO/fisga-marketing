{/* Home 7 Section 3 — Testimonials — Spanish */}

const TESTIMONIALS = [
    {
        quote: "Necesitábamos entender el mercado estadounidense de suplementos para mascotas antes de comprometernos. Fisga nos mostró exactamente qué canales y datos demográficos priorizar primero. Entramos con confianza.",
        name: "ElectroDog®",
        role: "Suplementos para Mascotas · Entrada a Mercado Internacional",
    },
    {
        quote: "Llegamos con dos caminos posibles. Fisga no eligió uno por nosotros. Nos mostró con claridad cuál tenía la base más sólida. Eso era exactamente lo que necesitábamos.",
        name: "Cliente Piloto",
        role: "Marca de Consumo Masivo · Categoría a Base de Plantas",
    },
];

export default function Section3() {
    return (
        <div className="py-4">
            <div className="container-2200 px-lg-5 px-3 py-80">
                <div className="row g-4 g-lg-5">
                    {TESTIMONIALS.map((t, i) => (
                        <div key={i} className="col-lg-6 col-12">
                            <div className="rounded-4 bg-neutral-50 p-4 p-lg-5 h-100">
                                <p className="mb-4" style={{ fontSize: 20, lineHeight: 1.4 }}>&ldquo;{t.quote}&rdquo;</p>
                                <h3 className="h6 mb-0">{t.name}</h3>
                                <p className="mb-0 text-uppercase" style={{ fontSize: 12, letterSpacing: "0.04em", opacity: 0.6 }}>{t.role}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
