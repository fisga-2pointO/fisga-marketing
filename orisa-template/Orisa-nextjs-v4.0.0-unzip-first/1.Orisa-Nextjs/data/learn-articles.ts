export interface LearnArticleSummary {
    href: string;
    category: string;
    title: string;
    dek: string;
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
