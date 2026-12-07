import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const BASE_URL = "https://fisga.co";

// Methodology and Ed's bio are still placeholder copy (robots: noindex on
// those pages themselves) so they're left out of the sitemap until approved.
const ROUTES = [
    "",
    "/contact",
    "/early-access",
    "/learn",
    "/faq",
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

export default function sitemap(): MetadataRoute.Sitemap {
    return ROUTES.map((route) => ({
        url: `${BASE_URL}${route}`,
        lastModified: new Date(),
    }));
}
