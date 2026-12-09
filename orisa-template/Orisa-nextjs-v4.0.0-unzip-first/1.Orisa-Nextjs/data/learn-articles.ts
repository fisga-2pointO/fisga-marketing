export interface LearnArticleSummary {
    href: string;
    category: string;
    title: string;
    dek: string;
}

export function learnArticleBreadcrumbs(locale: "en" | "es", href: string) {
    const list = locale === "es" ? LEARN_ARTICLES_ES : LEARN_ARTICLES;
    const entry = list.find((item) => item.href === href);
    const base = locale === "es" ? "https://www.fisga.co/es" : "https://www.fisga.co";
    return [
        { name: locale === "es" ? "Inicio" : "Home", url: locale === "es" ? "https://www.fisga.co/es" : "https://www.fisga.co/" },
        { name: locale === "es" ? "Aprende" : "Learn", url: `${base}/learn` },
        { name: entry?.title ?? "", url: `https://www.fisga.co${href}` },
    ];
}

export const LEARN_ARTICLES: LearnArticleSummary[] = [
    {
        href: "/learn/pricing-a-new-product-without-guessing",
        category: "Pricing",
        title: "How to price a new product without guessing",
        dek: "Why “cost plus a margin” and “match the category leader” both skip the one variable that actually sets your price: what this buyer will pay for this product.",
    },
    {
        href: "/learn/when-to-launch",
        category: "Launch Timing",
        title: "When to launch, and how to tell you're not early or late",
        dek: "A launch window is a question about demand and readiness, not a date on a calendar. Here's what to check before you commit to one.",
    },
    {
        href: "/learn/choosing-a-market-to-enter-first",
        category: "Market Entry",
        title: "How to choose which market to enter first",
        dek: "Expanding into the biggest market isn't the same as expanding into the market most ready for you. What to weigh before you pick.",
    },
    {
        href: "/learn/will-your-positioning-land",
        category: "Positioning",
        title: "How to know if your positioning will land, before you spend on creative",
        dek: "A tagline the team loves and a tagline the buyer responds to are two different things. How to find out which one you have.",
    },
    {
        href: "/learn/what-a-go-no-go-call-should-be-based-on",
        category: "Feasibility",
        title: "What a go/no-go call should actually be based on",
        dek: "Most go/no-go calls get made on conviction and a deadline. What the decision looks like when it's made on evidence instead.",
    },
];

// Spanish counterparts; kept alongside LEARN_ARTICLES so the Learn index
// (EN and ES) stays in sync from one source per locale.
export const LEARN_ARTICLES_ES: LearnArticleSummary[] = [
    {
        href: "/es/learn/pricing-a-new-product-without-guessing",
        category: "Precio",
        title: "Cómo fijar el precio de un producto nuevo sin adivinar",
        dek: "Por qué tanto “costo más margen” como “igualar al líder de la categoría” se saltan la única variable que realmente determina tu precio: cuánto pagará este comprador por este producto.",
    },
    {
        href: "/es/learn/when-to-launch",
        category: "Momento de Lanzamiento",
        title: "Cuándo lanzar, y cómo saber que no es ni muy pronto ni muy tarde",
        dek: "Una ventana de lanzamiento es una pregunta sobre demanda y preparación, no una fecha en el calendario. Esto es lo que hay que revisar antes de comprometerte con una.",
    },
    {
        href: "/es/learn/choosing-a-market-to-enter-first",
        category: "Entrada a Mercado",
        title: "Cómo elegir qué mercado abordar primero",
        dek: "Expandirte al mercado más grande no es lo mismo que expandirte al mercado más listo para ti. Qué considerar antes de elegir.",
    },
    {
        href: "/es/learn/will-your-positioning-land",
        category: "Posicionamiento",
        title: "Cómo saber si tu posicionamiento va a funcionar, antes de invertir en creatividad",
        dek: "Un eslogán que el equipo ama y un eslogán al que el comprador responde son dos cosas distintas. Cómo averiguar cuál tienes.",
    },
    {
        href: "/es/learn/what-a-go-no-go-call-should-be-based-on",
        category: "Viabilidad",
        title: "En qué debería basarse realmente una decisión go/no-go",
        dek: "La mayoría de las decisiones go/no-go se toman por convicción y una fecha límite. Así se ve la decisión cuando se basa en evidencia en su lugar.",
    },
];
