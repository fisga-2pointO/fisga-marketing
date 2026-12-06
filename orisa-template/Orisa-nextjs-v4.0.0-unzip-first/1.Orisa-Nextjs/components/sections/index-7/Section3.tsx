{/* Home 7 Section 3 — Testimonials */}

const TESTIMONIALS = [
    {
        quote: "We needed to understand the US pet supplement market before committing. Fisga showed us exactly which channels and demographics to target first. We entered with confidence.",
        name: "ElectroDog®",
        role: "Pet Supplement · US Market Entry from Mexico",
    },
    {
        quote: "We came in with two paths. Fisga didn't pick one for us. It showed us clearly which one had the stronger foundation. That's exactly what we needed.",
        name: "Pilot Client",
        role: "CPG Brand · Plant-Based Category",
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
