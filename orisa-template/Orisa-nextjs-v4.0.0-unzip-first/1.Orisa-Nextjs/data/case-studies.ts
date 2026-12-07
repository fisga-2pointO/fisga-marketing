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
            src: "/assets/imgs/pages/case-studies/porsche-912/hero.png",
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
            src: "/assets/imgs/pages/case-studies/plant-based-verdant-foods/hero.png",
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
            src: "/assets/imgs/pages/case-studies/electrodog-usa/hero.png",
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
