import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const BASE_URL = "https://www.fisga.co";

// Ed's bio is still placeholder copy (robots: noindex on the page itself)
// so it's left out of the sitemap until approved. Early Access is being
// redesigned and currently just redirects to /contact, so it's left out too.
const ROUTES = [
    "",
    "/contact",
    "/learn",
    "/learn/pricing-a-new-product-without-guessing",
    "/learn/when-to-launch",
    "/learn/choosing-a-market-to-enter-first",
    "/learn/will-your-positioning-land",
    "/learn/what-a-go-no-go-call-should-be-based-on",
    "/faq",
    "/methodology",
    "/case-studies",
    "/case-studies/plant-based-verdant-foods-launch",
    "/case-studies/concept-testing-card-dial-rewards",
    "/case-studies/concept-testing-telehealth-membership-houston-nashville",
    "/case-studies/go-to-market-pricing-porsche-912",
    "/case-studies/concept-testing-cookie-launch-denver-boise",
    "/case-studies/cpg-segmentation-electrodog-usa",
    "/case-studies/concept-testing-nhmu-traveling-exhibition",
    "/privacy-policy",
    "/terms-of-service",
    "/data-use",
];

// Spanish counterpart of every indexable route above, under /es. Same
// exclusions apply: Ed's bio (noindex placeholder) and Early Access
// (redirects to /es/contact) are left out of both language sitemaps.
const ROUTES_ES = ROUTES.map((route) => `/es${route}`);

export default function sitemap(): MetadataRoute.Sitemap {
    return [...ROUTES, ...ROUTES_ES].map((route) => ({
        url: `${BASE_URL}${route}`,
        lastModified: new Date(),
    }));
}
