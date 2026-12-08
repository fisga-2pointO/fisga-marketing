import Layout from "@/components/layout/Layout";
import { caseStudyBreadcrumbs } from "@/data/case-studies";
import CaseStudyHero from "@/components/sections/case-study/CaseStudyHero";
import SummaryBar from "@/components/sections/case-study/SummaryBar";
import TwoColSection from "@/components/sections/case-study/TwoColSection";
import ProcessSteps from "@/components/sections/case-study/ProcessSteps";
import InfoBoxes from "@/components/sections/case-study/InfoBoxes";
import BarList from "@/components/sections/case-study/BarList";
import AnswerBand from "@/components/sections/case-study/AnswerBand";
import MoreStudies from "@/components/sections/case-study/MoreStudies";
import ConceptPhotos from "@/components/sections/case-study/ConceptPhotos";

export const metadata = {
    alternates: {
        canonical: "https://www.fisga.co/case-studies/concept-testing-telehealth-membership-houston-nashville",
        languages: {
            en: "https://www.fisga.co/case-studies/concept-testing-telehealth-membership-houston-nashville",
            es: "https://www.fisga.co/es/case-studies/concept-testing-telehealth-membership-houston-nashville",
        },
    },
};

export default function TelehealthMembershipCaseStudy() {
    return (
        <Layout headerStyle={7} footerStyle={7} headerProps={{ forceLogo: "white" }} locale="en" altHref="/es/case-studies/concept-testing-telehealth-membership-houston-nashville" breadcrumbs={caseStudyBreadcrumbs("en", "/case-studies/concept-testing-telehealth-membership-houston-nashville")}>
            <CaseStudyHero
                category="Concept Testing &middot; Health Membership"
                date="October 19, 2026"
                headline={
                    <>
                        Parents liked both plans. <br />
                        Most would only pay for one.
                    </>
                }
                dek="Two monthly telehealth plans, tested with parents in two cities. Both plans got good reactions. But when we asked who would actually pay, the answer was clear."
                image={{
                    src: "/assets/imgs/pages/case-studies/telehealth-membership-houston-nashville/hero.jpg",
                    alt: "A parent at night holding a phone with a child asleep beside them",
                    width: 1344,
                    height: 768,
                }}
            />

            <SummaryBar
                date="October 19, 2026"
                category="Concept Testing &middot; Health Membership"
                text="Fisga tested two telehealth memberships with parents in Houston and Nashville. A plan for one person with in-person clinic visits was liked by 90% of profiles (likely range 84%-94%), but only 13% (8%-18%) said they would pay for it. A family plan won 91% to 8%, with a likely range of 86%-94%, and 82% (76%-88%) said they would buy it. Houston came out as the better city to start in. Our recommendation: launch Family Unlimited in Houston first, in English and Spanish, and make it very clear what the plan includes."
            />

            <TwoColSection
                eyebrow="The Two Ideas"
                bg="alt"
                heading="Two plans, tested with the same parents."
                paragraphs={[
                    "A telehealth membership depends on one moment: when a parent decides whether the monthly fee is worth it. Liking a plan is easy. Paying for it every month is harder. So Fisga showed both plans to the same group of parent profiles in Houston and Nashville, and asked which plan they would pick, whether they would pay for it, and whether it was worth the money.",
                ]}
                aside={
                    <>
                        <InfoBoxes
                            boxes={[
                                {
                                    label: "The Decision",
                                    title: "Which plan should launch, and in which city first?",
                                    body: "This decides the product, the pricing, and the first city, before any money goes into clinics, doctors, or ads.",
                                },
                                {
                                    label: "What Was at Stake",
                                    title: "Launching a plan people like but won't pay for every month.",
                                    body: "A monthly payment is a real commitment. A plan people like but won't pay for stalls soon after launch.",
                                },
                            ]}
                        />
                        <div className="mt-4">
                            <ConceptPhotos
                                items={[
                                    { src: "/assets/imgs/pages/case-studies/telehealth-membership-houston-nashville/family-unlimited.jpg", alt: "Family Unlimited: a parent using a telehealth app with children nearby", width: 1184, height: 864, label: "Idea A · Family Unlimited" },
                                    { src: "/assets/imgs/pages/case-studies/telehealth-membership-houston-nashville/solo-clinic.jpg", alt: "Solo + Clinic: an in-person clinic visit", width: 1184, height: 864, label: "Idea B · Solo + Clinic" },
                                ]}
                            />
                            <InfoBoxes
                                layout="row"
                                boxes={[
                                    { label: "Idea A", title: "Family Unlimited", body: "One monthly membership that covers the whole family." },
                                    { label: "Idea B", title: "Solo + Clinic", body: "A plan for one person that also includes in-person clinic visits." },
                                ]}
                            />
                        </div>
                    </>
                }
            />

            <div className="bg-neutral-0 pt-120 pb-100">
                <div className="container-2200 px-lg-5 px-3">
                    <p className="cs-eyebrow text-uppercase mb-4">How Fisga Worked</p>
                    <ProcessSteps
                        steps={[
                            { num: "01", name: "The brief", detail: "Figgy asked about the decision, the two ideas, and who they were for in a short chat. That became the study brief." },
                            { num: "02", name: "Building the profiles", detail: "Fisga built 173 profiles from federal data about Houston and Nashville: who lives there, what they earn, and how they spend." },
                            { num: "03", name: "Scoring both ideas", detail: "Each profile saw both ideas. Every result is calculated and shown with a range, so you can see how sure it is." },
                            { num: "04", name: "The results", detail: "The results came back in minutes: a one-page summary and a full report." },
                        ]}
                    />
                </div>
            </div>

            <TwoColSection
                eyebrow="Under An Hour"
                bg="light"
                heading="Under an hour, built on federal data."
                paragraphs={[
                    "The study took under an hour because the data is already loaded, and the study starts as soon as the brief is confirmed. Two cities, two plans, and a clear answer, without weeks of surveys.",
                ]}
                aside={
                    <div className="cs-box">
                        <div className="cs-box__label text-uppercase">Where the numbers come from</div>
                        <h3 className="cs-box__title">Built on federal data.</h3>
                        <p className="cs-box__body mb-3">
                            Each city in this study was built from federal data about who lives there, what they earn, and how they spend. Every number on this page was calculated, and each one comes with a likely range.
                        </p>
                        <div className="d-flex flex-wrap gap-2">
                            {["Population Data", "Income & Spending Data", "Economic Data", "Health & Behavior Data", "Social Survey Data"].map((tag) => (
                                <span key={tag} className="cs-studio__tag">{tag}</span>
                            ))}
                        </div>
                    </div>
                }
            />

            <TwoColSection
                eyebrow="What the Panel Found"
                bg="alt"
                heading={
                    <>
                        Parents liked the solo plan. <br />
                        Few would pay for it.
                    </>
                }
                paragraphs={[
                    "The result was clear. 91% chose Family Unlimited, with a likely range of 86% to 94%. 90% liked Solo + Clinic (84%-94%), but only 13% (8%-18%) said they would pay for it. Parents wanted a plan that covers the whole family, and this one doesn't.",
                    "Family Unlimited has one weak spot: trust. 98% liked it (96%-100%), but only 79% fully believed it (73%-85%). The launch needs to show exactly what's included, with no surprises.",
                ]}
                aside={
                    <InfoBoxes
                        layout="row"
                        boxes={[
                            { label: "Chose Family Unlimited", title: "91% (86-94%)", body: "It won by 83 points, with a likely range of 74 to 91 points." },
                            { label: "Would Pay", title: "82% (76-88%)", body: "Only 13% (8-18%) would pay for Solo + Clinic, even though 90% liked it." },
                            { label: "Liked vs. Believed", title: "98% vs 79%", body: "This gap is what the launch has to fix." },
                        ]}
                    />
                }
            />

            <TwoColSection
                eyebrow="How They Scored"
                bg="light"
                heading={
                    <>
                        Both plans got good reactions. <br />
                        Only one was worth paying for.
                    </>
                }
                paragraphs={[
                    "Each profile rated both plans. Both scored high on appeal. The big difference was whether parents would buy it and whether it was worth the money. Believability and relevance were only measured for Family Unlimited; both scored well, but believability is the one to watch.",
                ]}
                aside={
                    <BarList
                        title="How each idea scored"
                        rows={[
                            { label: "Would buy: Family Unlimited", value: "82% (76-88)", pct: 82, tone: "accent" },
                            { label: "Would buy: Solo + Clinic", value: "13% (8-18)", pct: 13, tone: "muted" },
                            { label: "Appeal: Family Unlimited", value: "98% (96-100)", pct: 98, tone: "accent" },
                            { label: "Worth the money: Family Unlimited", value: "91% (87-95)", pct: 91, tone: "accent" },
                            { label: "Feels different: Family Unlimited", value: "79% (73-85)", pct: 79, tone: "neutral" },
                            { label: "Believable: Family Unlimited", value: "79% (73-85)", pct: 79, tone: "neutral" },
                        ]}
                    />
                }
            />

            <TwoColSection
                eyebrow="Where to Launch"
                bg="alt"
                heading="Start in Houston, in English and Spanish."
                paragraphs={[
                    "Family Unlimited won in both cities. Houston is the bigger market, with about 3.4 times as many adults as Nashville.",
                    "About 29% of people in Houston speak Spanish at home, compared with about 7% in Nashville. A Houston launch should be in English and Spanish from day one.",
                    "These are facts about each city from federal data, not answers from the profiles.",
                ]}
                aside={
                    <BarList
                        title="Houston vs. Nashville"
                        rows={[
                            { label: "Adults, in millions: Houston", value: "5.4M", pct: 100, tone: "accent" },
                            { label: "Adults, in millions: Nashville", value: "1.6M", pct: 30, tone: "neutral" },
                            { label: "Speak Spanish at home: Houston", value: "~29%", pct: 29, tone: "accent" },
                            { label: "Speak Spanish at home: Nashville", value: "~7%", pct: 7, tone: "muted" },
                        ]}
                    />
                }
            />

            <AnswerBand
                heading={
                    <>
                        Launch Family Unlimited in Houston first. <br />
                        Fix trust before the price test.
                    </>
                }
                paragraphs={[
                    "Parents liked both plans, but only one is worth a monthly payment to them. Launch Family Unlimited, and don't lead with Solo + Clinic.",
                    "The next question is the monthly price. That needs its own pricing study, grounded in the same federal data and the same confidence ranges.",
                ]}
                verdicts={[
                    { label: "Launch", title: "Family Unlimited.", body: "91% chose it (86-94%) and 82% would pay for it (76-88%)." },
                    { label: "First City", title: "Houston.", body: "About 3.4 times as many adults as Nashville, and many Spanish speakers." },
                    { label: "Fix Trust", title: "Show what's included.", body: "98% liked it, but only 79% believed it (73-85%). Clear terms close that gap." },
                    { label: "Next Study", title: "Test the price.", body: "Find the monthly price parents will keep paying." },
                ]}
            />

            <MoreStudies
                prev={{ href: "/case-studies/concept-testing-cookie-launch-denver-boise", tag: "Concept Testing · Packaged Food", title: "Denver and Boise's grocery-pack verdict" }}
                next={{ href: "/case-studies/go-to-market-pricing-porsche-912", tag: "Feasibility · Premium Automotive", title: "Einstieg's go-to-market pricing call" }}
            />
        </Layout>
    );
}
