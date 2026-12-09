export interface CaseStudyImage {
    src: string;
    alt: string;
    width: number;
    height: number;
}

export interface CaseStudySummary {
    href: string;
    label: string;
    tag: string;
    title: string;
    meta: string;
    image: CaseStudyImage;
}

export function caseStudyBreadcrumbs(locale: "en" | "es", href: string) {
    const list = locale === "es" ? CASE_STUDIES_ES : CASE_STUDIES;
    const entry = list.find((item) => item.href === href);
    const base = locale === "es" ? "https://www.fisga.co/es" : "https://www.fisga.co";
    return [
        { name: locale === "es" ? "Inicio" : "Home", url: locale === "es" ? "https://www.fisga.co/es" : "https://www.fisga.co/" },
        { name: locale === "es" ? "Casos de Estudio" : "Case Studies", url: `${base}/case-studies` },
        { name: entry?.title ?? "", url: `https://www.fisga.co${href}` },
    ];
}

export const CASE_STUDIES: CaseStudySummary[] = [
    {
        href: "/case-studies/concept-testing-cookie-launch-denver-boise",
        label: "Packaged Food · Denver + Boise",
        tag: "Concept Testing · Packaged Food",
        title: "People loved the cookie delivery idea. They chose the grocery pack.",
        meta: "72% chose the grocery pack over warm cookies delivered to the door.",
        image: {
            src: "/assets/imgs/pages/case-studies/cookie-launch-denver-boise/hero.jpg",
            alt: "A grocery pack of cookies and a cookie delivery box on a kitchen counter",
            width: 1344,
            height: 768,
        },
    },
    {
        href: "/case-studies/concept-testing-telehealth-membership-houston-nashville",
        label: "Health Membership · Houston + Nashville",
        tag: "Concept Testing · Health Membership",
        title: "Parents liked both telehealth plans. Most would only pay for one.",
        meta: "90% liked the plan for one person. Only 13% would pay for it.",
        image: {
            src: "/assets/imgs/pages/case-studies/telehealth-membership-houston-nashville/hero.jpg",
            alt: "A parent at night holding a phone with a child asleep beside them",
            width: 1344,
            height: 768,
        },
    },
    {
        href: "/case-studies/go-to-market-pricing-porsche-912",
        label: "Premium Automotive",
        tag: "Feasibility Study: Automotive",
        title: "“The right channel. The right price. Just minutes.”",
        meta: "Einstieg came to Fisga with a perfect product and a go-to-market decision they could not afford to get wrong.",
        image: {
            src: "/assets/imgs/pages/case-studies/porsche-912/hero.webp",
            alt: "Einstieg's restored car, go-to-market feasibility study",
            width: 1200,
            height: 896,
        },
    },
    {
        href: "/case-studies/plant-based-verdant-foods-launch",
        label: "Plant-Based · CPG Feasibility",
        tag: "Feasibility Study: Launch Decision",
        title: "“The category is flat. The opportunity is real. The taste risk is existential.”",
        meta: "Fieldstone Foods needed a go/no-go on refrigerated plant-based. Fisga found the right segment and price.",
        image: {
            src: "/assets/imgs/pages/case-studies/plant-based-verdant-foods/hero.webp",
            alt: "Fieldstone Foods plant-based product, refrigerated launch study",
            width: 1200,
            height: 896,
        },
    },
    {
        href: "/case-studies/concept-testing-nhmu-traveling-exhibition",
        label: "Cultural Institution",
        tag: "Concept Testing: Cultural Institution",
        title: "“The right exhibit grows attendance. The wrong one earns polite interest.”",
        meta: "Meridian Science Center had to pick one marquee traveling exhibition for its local families.",
        image: {
            src: "/assets/imgs/pages/case-studies/nhmu-traveling-exhibition/hero.jpg",
            alt: "Meridian Science Center traveling exhibition concept study",
            width: 1200,
            height: 896,
        },
    },
    {
        href: "/case-studies/cpg-segmentation-electrodog-usa",
        label: "Pet CPG · SoCal Beachhead",
        tag: "Consumer Segmentation: CPG Launch",
        title: "“92% appeal. 10% believability. That was the only problem.”",
        meta: "Vedra Animal Health, the brand behind ElectroDog®, needed to know which buyer, channel and price before a U.S. rollout.",
        image: {
            src: "/assets/imgs/pages/case-studies/electrodog-usa/hero.webp",
            alt: "ElectroDog hydration brand consumer segmentation study",
            width: 780,
            height: 896,
        },
    },
    {
        href: "/case-studies/concept-testing-card-dial-rewards",
        label: "Fintech · Rewards",
        tag: "Concept Testing: Fintech",
        title: "“They loved the idea. Only four in ten believed it.”",
        meta: "Card Dial was ready to launch on manual setup. Fisga's panel showed 9 in 10 liked it, but trust lagged far behind.",
        image: {
            src: "/assets/imgs/pages/case-studies/card-dial-rewards/hero.jpg",
            alt: "Card Dial rewards-optimizer concept study",
            width: 1200,
            height: 896,
        },
    },
];

// Spanish counterparts; kept alongside CASE_STUDIES so the homepage and the
// case studies index (EN and ES) stay in sync from one source per locale.
export const CASE_STUDIES_ES: CaseStudySummary[] = [
    {
        href: "/es/case-studies/concept-testing-cookie-launch-denver-boise",
        label: "Alimentos Empacados · Denver + Boise",
        tag: "Prueba de Concepto · Alimentos Empacados",
        title: "A la gente le encantó la idea de entrega de galletas. Eligieron el paquete de supermercado.",
        meta: "El 72% eligió el paquete de supermercado en lugar de galletas calientes entregadas a domicilio.",
        image: {
            src: "/assets/imgs/pages/case-studies/cookie-launch-denver-boise/hero.jpg",
            alt: "Un paquete de galletas de supermercado y una caja de entrega de galletas sobre una encimera de cocina",
            width: 1344,
            height: 768,
        },
    },
    {
        href: "/es/case-studies/concept-testing-telehealth-membership-houston-nashville",
        label: "Membresía de Salud · Houston + Nashville",
        tag: "Prueba de Concepto · Membresía de Salud",
        title: "A los padres les gustaron ambos planes de telesalud. La mayoría solo pagaría por uno.",
        meta: "Al 90% le gustó el plan para una persona. Solo el 13% pagaría por él.",
        image: {
            src: "/assets/imgs/pages/case-studies/telehealth-membership-houston-nashville/hero.jpg",
            alt: "Un padre de noche sosteniendo un teléfono con un niño dormido a su lado",
            width: 1344,
            height: 768,
        },
    },
    {
        href: "/es/case-studies/go-to-market-pricing-porsche-912",
        label: "Automotriz Premium",
        tag: "Estudio de Viabilidad: Automotriz",
        title: "“El canal correcto. El precio correcto. Solo minutos.”",
        meta: "Einstieg llegó a Fisga con un producto perfecto y una decisión de salida al mercado que no podían darse el lujo de equivocar.",
        image: {
            src: "/assets/imgs/pages/case-studies/porsche-912/hero.webp",
            alt: "El auto restaurado de Einstieg, estudio de viabilidad de salida al mercado",
            width: 1200,
            height: 896,
        },
    },
    {
        href: "/es/case-studies/plant-based-verdant-foods-launch",
        label: "A Base de Plantas · Viabilidad de Consumo Masivo",
        tag: "Estudio de Viabilidad: Decisión de Lanzamiento",
        title: "“La categoría está estancada. La oportunidad es real. El riesgo de sabor es existencial.”",
        meta: "Fieldstone Foods necesitaba un go/no-go sobre un producto refrigerado a base de plantas. Fisga encontró el segmento y el precio correctos.",
        image: {
            src: "/assets/imgs/pages/case-studies/plant-based-verdant-foods/hero.webp",
            alt: "Producto a base de plantas de Fieldstone Foods, estudio de lanzamiento refrigerado",
            width: 1200,
            height: 896,
        },
    },
    {
        href: "/es/case-studies/concept-testing-nhmu-traveling-exhibition",
        label: "Institución Cultural",
        tag: "Prueba de Concepto: Institución Cultural",
        title: "“La exhibición correcta hace crecer la asistencia. La incorrecta solo despierta interés cortés.”",
        meta: "Meridian Science Center tenía que elegir una exhibición itinerante destacada para las familias de su comunidad.",
        image: {
            src: "/assets/imgs/pages/case-studies/nhmu-traveling-exhibition/hero.jpg",
            alt: "Estudio de concepto de exhibición itinerante de Meridian Science Center",
            width: 1200,
            height: 896,
        },
    },
    {
        href: "/es/case-studies/cpg-segmentation-electrodog-usa",
        label: "Consumo Masivo para Mascotas · Entrada al Sur de California",
        tag: "Segmentación de Consumidores: Lanzamiento de Consumo Masivo",
        title: "“92% de atractivo. 10% de credibilidad. Ese era el único problema.”",
        meta: "Vedra Animal Health, la marca detrás de ElectroDog®, necesitaba saber qué comprador, canal y precio usar antes de su lanzamiento en EE. UU.",
        image: {
            src: "/assets/imgs/pages/case-studies/electrodog-usa/hero.webp",
            alt: "Estudio de segmentación de consumidores de la marca de hidratación ElectroDog",
            width: 780,
            height: 896,
        },
    },
    {
        href: "/es/case-studies/concept-testing-card-dial-rewards",
        label: "Fintech · Recompensas",
        tag: "Prueba de Concepto: Fintech",
        title: "“Les encantó la idea. Solo cuatro de cada diez la creyeron.”",
        meta: "Card Dial estaba listo para lanzar con configuración manual. El panel de Fisga mostró que 9 de cada 10 lo recibieron bien, pero la confianza quedó muy por detrás.",
        image: {
            src: "/assets/imgs/pages/case-studies/card-dial-rewards/hero.jpg",
            alt: "Estudio de concepto del optimizador de recompensas de Card Dial",
            width: 1200,
            height: 896,
        },
    },
];
