import Layout from "@/components/layout/Layout";
import { caseStudyBreadcrumbs } from "@/data/case-studies";
import CaseStudyHero from "@/components/sections/case-study/CaseStudyHero";
import SummaryBar from "@/components/sections/case-study/SummaryBar";
import TwoColSection from "@/components/sections/case-study/TwoColSection";
import ProcessSteps from "@/components/sections/case-study/ProcessSteps";
import InfoBoxes from "@/components/sections/case-study/InfoBoxes";
import VerbatimQuote from "@/components/sections/case-study/VerbatimQuote";
import BarList from "@/components/sections/case-study/BarList";
import ContentStudioPreview from "@/components/sections/case-study/ContentStudioPreview";
import AnswerBand from "@/components/sections/case-study/AnswerBand";
import MoreStudies from "@/components/sections/case-study/MoreStudies";

export const metadata = {
    alternates: {
        canonical: "https://www.fisga.co/case-studies/concept-testing-nhmu-traveling-exhibition",
        languages: {
            en: "https://www.fisga.co/case-studies/concept-testing-nhmu-traveling-exhibition",
            es: "https://www.fisga.co/es/case-studies/concept-testing-nhmu-traveling-exhibition",
        },
    },
};

export default function MeridianScienceCenterCaseStudy() {
    return (
        <Layout headerStyle={7} footerStyle={7} headerProps={{ forceLogo: "white" }} locale="en" altHref="/es/case-studies/concept-testing-nhmu-traveling-exhibition" breadcrumbs={caseStudyBreadcrumbs("en", "/case-studies/concept-testing-nhmu-traveling-exhibition")}>
            <CaseStudyHero
                category="Concept Testing &middot; Cultural Institution"
                date="June 6, 2026"
                headline={
                    <>
                        Not the biggest brand name. <br />
                        The one families show up for.
                    </>
                }
                dek="Meridian Science Center had one marquee traveling exhibition slot to fill for its 2030 spring and summer season. The booking sets family attendance for half a year."
                image={{
                    src: "/assets/imgs/pages/case-studies/nhmu-traveling-exhibition/hero.jpg",
                    alt: "Meridian Science Center traveling exhibition concept study",
                    width: 1200,
                    height: 896,
                }}
            />

            <SummaryBar
                date="June 6, 2026"
                category="Concept Testing &middot; Cultural Institution"
                text="Meridian Science Center had one marquee traveling exhibition slot to fill for its 2030 spring and summer season. Fisga's study of 1,000 local family profiles found strong demand for the category, but only about half of broad appeal turned into willingness to pay. The booking had to clear a visible, hands-on bar before families would buy a ticket."
            />

            <TwoColSection
                eyebrow="The Client"
                bg="alt"
                heading={
                    <>
                        Not the biggest brand name. <br />
                        The one families show up for. <br />
                        That was the entire question.
                    </>
                }
                paragraphs={[
                    "Meridian Science Center must choose one marquee traveling exhibition to book for its 2030 spring and summer season. One slot. One headline show. The decision sets the museum's family attendance for half a year.",
                    "Its audience is the local family. Parents want one day-trip outing that keeps kids aged 5 to 12 actively engaged, teaches real science, and justifies the drive plus the total family cost. That outing competes with the regional zoo, nearby family attractions, and free parks and trails.",
                    "So the booking is not a branding exercise. It is a conversion decision. Meridian brought it to Fisga to learn which exhibit actually moves local families from interest to a paid family ticket, and why.",
                ]}
                aside={
                    <>
                        <InfoBoxes
                            boxes={[
                                {
                                    label: "The Decision",
                                    title: "Which traveling exhibition should Meridian book for its 2030 spring and summer marquee slot?",
                                    body: "The winner is not the biggest brand name. It is the one combining active participation, visible STEM, multi-age family fit, and enough spectacle to beat a park or a zoo on a planned day-trip.",
                                },
                                {
                                    label: "What Was at Stake",
                                    title: "Premium family admission, plus the drive, parking, and food.",
                                    body: "The full family outing carries real cost beyond the ticket. The wrong booking earns polite interest and weak ticket sales; the right one materially grows paid attendance across the spring-summer run.",
                                },
                            ]}
                        />
                        <div className="mt-4">
                            <VerbatimQuote quote="If it's just a big display with a few touch screens, I'll pass." source="Local parent, concept test panel" />
                        </div>
                    </>
                }
            />

            <div className="bg-neutral-0 pt-120 pb-100">
                <div className="container-2200 px-lg-5 px-3">
                    <p className="cs-eyebrow text-uppercase mb-4">How Fisga Worked</p>
                    <ProcessSteps
                        steps={[
                            { num: "01", name: "Brief onboarding", detail: "Fisga captured the decision question and the local family context through a structured conversation. No survey design. No research team. One brief." },
                            { num: "02", name: "Federal panel generation", detail: "1,000 local family respondents, built from and grounded in federal demographic, spending, and behavioral data." },
                            { num: "03", name: "Confidence-based modeling", detail: "Seven family segments scored with ranges, not point estimates: every finding carries a confidence interval, so you know how much to trust it." },
                            { num: "04", name: "Content Studio activation", detail: "Study outputs converted into deployment-ready documents: a booking-screen rubric, a family-value pricing and timed-entry plan, and a bilingual launch messaging framework." },
                        ]}
                    />
                </div>
            </div>

            <TwoColSection
                eyebrow="Simply Minutes"
                bg="light"
                heading="Simply minutes. Federal data. No guessing."
                paragraphs={[
                    "The study ran in minutes. Not because Fisga cut corners, but because the infrastructure is already built. The federal data is pre-loaded. The modeling runs the moment the brief is confirmed.",
                    "What took traditional research firms six to eight weeks (panel recruitment, questionnaire design, fieldwork, analysis, reporting) Fisga produces from a structured brief and a connected dataset. The difference is not speed for its own sake. It is speed that preserves decision windows for a booking that has to be locked months out.",
                ]}
                aside={
                    <div className="cs-box">
                        <div className="cs-box__label text-uppercase">Every insight has a source</div>
                        <h3 className="cs-box__title">Real data. Not guessing.</h3>
                        <p className="cs-box__body mb-3">
                            Fisga&apos;s consumer intelligence is grounded in federal data, not guessing. Every insight traces to a dataset. Every number has a source. Every claim is auditable.
                        </p>
                        <div className="d-flex flex-wrap gap-2">
                            {["Household Data", "Spending Data", "Labor Data", "Health Data", "Search Signals"].map((tag) => (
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
                        The category is wanted. <br />
                        The conversion is conditional. <br />
                        And the barrier is value risk.
                    </>
                }
                paragraphs={[
                    "The verdict is a conditional go. The market says yes to the category, a marquee Meridian family exhibition, but not yet yes to every exhibit on the table. Demand is real; the question is which booking earns the ticket.",
                    "The barrier is value risk. Families fear paying premium family admission for an exhibit that turns out overhyped, passive, or crowded. That fear is not skepticism; it is the rational math of a parent weighing a paid day-trip against a free park or a zoo membership already on hand.",
                    "And the appeal-versus-intent gap is steep. Broad concept appeal is wide, but only about half of it converts to willingness to pay. The families who say \"that sounds great\" are not the same families who will buy a full-price ticket.",
                    "The implication is direct: the booking must visibly clear the value-risk bar before purchase. The exhibit has to look, from the outside, like genuine hands-on science worth the drive. If it does not, outdoor substitutes win the day-trip.",
                ]}
                aside={
                    <>
                        <InfoBoxes
                            layout="row"
                            boxes={[
                                { label: "#1 Must-Have", title: "Hands-on, not token touch screens", body: "The single biggest must-have across the family panel." },
                                { label: "Dominant Risk", title: "Value risk", body: "The dominant barrier across the value-seeker and budget segments." },
                                { label: "Appeal to Intent", title: "~50%", body: "Share of broad concept appeal that converts to willingness to pay." },
                            ]}
                        />
                        <div className="mt-4">
                            <VerbatimQuote quote="At full price with extra fees, I'd probably pass." source="Budget-conscious family, local region" />
                            <VerbatimQuote quote="If it's just a big display with a few touch screens, I'll pass." source="Value-seeking family, north side of the metro area" />
                        </div>
                    </>
                }
            />

            <TwoColSection
                eyebrow="The Volume Math"
                bg="light"
                heading="Get the booking right, and the attendance follows."
                paragraphs={[
                    "For a spring-summer run, the most-likely incremental paid visits land at 8,000-18,000, with a planning range of 4,000-25,000 depending on booking quality and execution. A weak or purely branded exhibit clusters at the low end.",
                    "The single biggest assumption behind those numbers is visible, high-throughput hands-on engagement that parents can understand before they buy. The forecast lives and dies on whether families can see, from the outside, that the exhibit is genuinely interactive.",
                    "If the exhibit feels passive, expensive, or crowded, the math collapses fast. Outdoor and lower-cost substitutes (parks, trails, the zoo) win the day-trip, and attendance falls to the low end of the range.",
                    "Repeat is modest. This is a special outing, not a weekly habit. The volume story is about converting first-time planned trips, not building a recurring visit pattern.",
                ]}
                aside={
                    <BarList
                        title="Mar-Aug run: paid attendance forecast"
                        rows={[
                            { label: "Most-likely incremental paid visits", value: "8K-18K", pct: 72, tone: "accent" },
                            { label: "Planning range (booking & execution dependent)", value: "4K-25K", pct: 90, tone: "neutral" },
                            { label: "Weak or branded exhibit: low end only", value: "~4K", pct: 22, tone: "muted" },
                        ]}
                    />
                }
            />

            <TwoColSection
                eyebrow="Appeal Drivers"
                bg="alt"
                heading={
                    <>
                        Five drivers decide the booking. <br />
                        Only one is brand name, and it&apos;s the weakest.
                    </>
                }
                paragraphs={[
                    "Fisga scored what actually drives a family to buy a ticket. Immersive hands-on learning tops the chart at 9.1, followed by STEM and science-mission fit at 8.3, worth-the-drive distinctiveness at 7.6, multi-age family usability at 7.1, and planning ease at 6.4.",
                    "Big-name IP, on its own, scores just 3.8, the weakest driver in the set, and one that actively triggers skepticism when it arrives without active learning attached. A famous wrapper does not move families; visible participation does.",
                    "The winning exhibit best combines active participation, visible STEM, multi-age fit, and enough spectacle to beat a park or a zoo on a planned day-trip. The drivers are not a wish list; they are a booking screen.",
                ]}
                aside={
                    <BarList
                        title="Appeal driver scores"
                        rows={[
                            { label: "Immersive hands-on learning", value: "9.1", pct: 92, tone: "accent" },
                            { label: "STEM / science mission fit", value: "8.3", pct: 83, tone: "neutral" },
                            { label: "Worth-the-drive distinctiveness", value: "7.6", pct: 76, tone: "neutral" },
                            { label: "Multi-age family usability", value: "7.1", pct: 71, tone: "neutral" },
                            { label: "Planning ease (timed entry, duration)", value: "6.4", pct: 64, tone: "neutral" },
                            { label: "Big-name IP alone", value: "3.8", pct: 38, tone: "muted" },
                        ]}
                    />
                }
            />

            <div className="bg-neutral-0 pt-100 pb-120">
                <div className="container-2200 px-lg-5 px-3">
                    <InfoBoxes
                        layout="row"
                        boxes={[
                            { label: "Must-Haves", title: "The non-negotiables that earn the ticket.", body: "Genuine hands-on participation, real science, 5-12 multi-age fit, simple family pricing, timed entry." },
                            { label: "Does Not Matter", title: "What families will not pay a premium for.", body: "Big-name IP, a pop-culture wrapper, or an ancient-world theme without active learning attached." },
                            { label: "Delighters", title: "The extras that tip interest into a visit.", body: "Build/test/experiment stations, curriculum tie-ins, bilingual resources, and shareable family moments." },
                        ]}
                    />
                </div>
            </div>

            <TwoColSection
                eyebrow="Content Studio"
                bg="dark"
                heading="The study answered the question. Content Studio wrote what came next."
                paragraphs={[
                    "A concept-test report that lives in a PDF is a paperweight. Fisga's Content Studio takes study outputs and converts them into deployment-ready documents, generated from the same federal dataset, written for the people who have to act on the booking.",
                    "For Meridian, Content Studio produced three documents directly from the panel: a booking screening rubric that disqualifies passive or purely branded candidates before they reach a contract, a family-value pricing and timed-entry plan, and a bilingual launch messaging framework.",
                    "The segments spoke through the data. Content Studio translated what each one said into the language and the operations that move them. Meridian did not just leave with an answer. They left with the documents to act on it.",
                ]}
                aside={
                    <ContentStudioPreview
                        title="Fisga Content Studio: Meridian - Booking Rubric"
                        docType="Exhibition booking screening rubric"
                        docTitle="The non-negotiable: abundant, high-throughput hands-on STEM for ages 5-12."
                        docBody={"Disqualify any candidate that is mainly a visual display, a projection spectacle, or a light touchscreen experience. Those exhibits read as passive to local parents, and passive does not clear the value-risk bar.\n\nRequire count, variety, and throughput of genuine hands-on stations, enough that a family of four is never waiting. No booking is signed until a candidate clears this screen. The brand on the banner is not the gate; the hands-on count is."}
                        tags={["Grounded in federal data", "n=1,000 respondents", "Local region", "Fisga Concept Test - May 2026"]}
                    />
                }
            />

            <AnswerBand
                heading={
                    <>
                        Book the most hands-on STEM exhibit. <br />
                        Price for family conversion. <br />
                        Sell the proof, not the brand name.
                    </>
                }
                paragraphs={[
                    "The market wants a marquee Meridian family exhibition, but only the truly hands-on STEM version converts at scale. A famous name on the banner does not move local families; visible, high-throughput participation does.",
                    "Launch first to nearby families and Meridian-adjacent school and parent networks, the segments with the highest intent and the lowest price resistance. In minutes, grounded in federal data, the study set the demand pattern Meridian should book against.",
                ]}
                verdicts={[
                    { label: "Booking Decision", title: "Pick the most hands-on, STEM-led candidate, not the biggest brand.", body: "Disqualify observational, screen-based, or IP-led candidates. Choose the clearest build-test-experiment model." },
                    { label: "Value & Pricing", title: "Simple family bundles. No surprise fees. Make the day worth it.", body: "The dominant barrier is value risk. Bundle the family ticket and keep the total day cost legible." },
                    { label: "Launch Trigger", title: "Hard hands-on screen before any booking is signed.", body: "The number, variety, and throughput of hands-on stations is the gate. Broaden the welcome with bilingual core materials." },
                    { label: "90-Day Gate", title: "Re-run against the actual shortlist, then book.", body: "This study sets the demand pattern. Validate the named candidates with a follow-on test before committing the slot." },
                ]}
            />

            <MoreStudies
                prev={{ href: "/case-studies/plant-based-verdant-foods-launch", tag: "Feasibility · Plant-Based Launch", title: "Fieldstone Foods' launch go/no-go" }}
                next={{ href: "/case-studies/cpg-segmentation-electrodog-usa", tag: "Consumer Segmentation · Pet CPG", title: "ElectroDog's U.S. market beachhead" }}
            />
        </Layout>
    );
}
