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
        canonical: "https://www.fisga.co/case-studies/go-to-market-pricing-porsche-912",
        languages: {
            en: "https://www.fisga.co/case-studies/go-to-market-pricing-porsche-912",
            es: "https://www.fisga.co/es/case-studies/go-to-market-pricing-porsche-912",
        },
    },
};

export default function EinstiegCaseStudy() {
    return (
        <Layout headerStyle={7} footerStyle={7} headerProps={{ forceLogo: "white" }} locale="en" altHref="/es/case-studies/go-to-market-pricing-porsche-912" breadcrumbs={caseStudyBreadcrumbs("en", "/case-studies/go-to-market-pricing-porsche-912")}>
            <CaseStudyHero
                category="Decision Intelligence &middot; Feasibility Study &middot; Automotive"
                date="June 6, 2026"
                headline={
                    <>
                        Every hard decision puts you in the same place. <br />
                        Einstieg found theirs.
                    </>
                }
                dek="A founder came to Fisga with a perfect car and a go-to-market decision he could not afford to get wrong. Minutes later, Fisga had the answer."
                image={{
                    src: "/assets/imgs/pages/case-studies/porsche-912/hero.webp",
                    alt: "Einstieg's restored car, go-to-market feasibility study",
                    width: 1200,
                    height: 896,
                }}
            />

            <SummaryBar
                date="June 6, 2026"
                category="Feasibility Study &middot; Automotive"
                text="Einstieg restores Porsche 912s for first-time classic car buyers and had to choose between regional co-selling through specialist shops and a national direct campaign. Fisga built 4,000 consumer profiles across four markets and returned an answer in minutes. Regional co-selling won, because 85% of the panel treated an in-person test drive as a condition of purchase, and the comfortable price ceiling landed between $70,700 and $73,400 instead of the planned $85,000."
            />

            <TwoColSection
                eyebrow="The Client"
                bg="alt"
                heading={
                    <>
                        Not a collector&apos;s car. <br />
                        A first-timer&apos;s car. <br />
                        That was the entire idea.
                    </>
                }
                paragraphs={[
                    "Einstieg restores Porsche 912s, the air-cooled, flat-four entry point into the lineage. Simple enough to work on yourself. Honest enough to trust. The 912 is not the most powerful Porsche. It is the most approachable one, which is precisely why Einstieg chose it.",
                    "Their buyer is not a collector with a climate-controlled garage. Their buyer has wanted a Porsche for fifteen years, talked themselves out of it a dozen times, and needs one specific thing to finally cross the threshold: a car they can understand, a price that feels like permission, and someone standing behind both.",
                    "Einstieg means entry point in German. The name was not accidental. It was the entire brand strategy in one word, and it set up the decision that brought them to Fisga.",
                ]}
                aside={
                    <>
                        <InfoBoxes
                            boxes={[
                                {
                                    label: "The Decision",
                                    title: "Regional co-selling through specialist shops, or national direct marketing across the top 15 states?",
                                    body: "The answer would determine gross profit per car, customer acquisition cost, close rates, and whether the brand's core promise (hands-on, trusted, locally accessible) could survive the channel it was sold through.",
                                },
                                {
                                    label: "What Was at Stake",
                                    title: "An $85K implied price point the market had not confirmed.",
                                    body: "Einstieg's target price was $85,000. Their gut said go national. The question was whether the market agreed, and whether the buyer they were building for would actually close at that number through a direct digital channel.",
                                },
                            ]}
                        />
                        <div className="mt-4">
                            <VerbatimQuote quote="Before we could help someone take their first step into a Porsche, we had to figure out where to stand." source="Einstieg, founder" />
                        </div>
                    </>
                }
            />

            <div className="bg-neutral-0 pt-120 pb-100">
                <div className="container-2200 px-lg-5 px-3">
                    <p className="cs-eyebrow text-uppercase mb-4">How Fisga Worked</p>
                    <ProcessSteps
                        steps={[
                            { num: "01", name: "Brief onboarding", detail: "Figgy captured the decision question, target markets, and buyer context through a structured conversation. No survey design. No research team. One brief." },
                            { num: "02", name: "Federal panel generation", detail: "4,000 consumer profiles built from federal demographic, spending, and economic data, grounded across Houston, Dallas, Miami, and Salt Lake City." },
                            { num: "03", name: "Confidence-based modeling", detail: "Statistical ranges across 12 buyer segments, 4 markets, and 6 pricing scenarios. Every finding expressed as a range, not a single number, so you know how much to trust it." },
                            { num: "04", name: "Content Studio activation", detail: "Study outputs converted into deployment-ready documents: a specialist shop partner brief, a segment messaging framework, and a pricing rationale deck, generated from the same grounded dataset." },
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
                    "What took traditional research firms six to eight weeks (panel recruitment, questionnaire design, fieldwork, analysis, reporting) Fisga produces from a structured brief and a connected dataset. The difference is not speed for its own sake. It is speed that preserves decision windows. Einstieg did not wait for market conditions to shift before they knew which direction to move.",
                ]}
                aside={
                    <div className="cs-box">
                        <div className="cs-box__label text-uppercase">Every insight has a source</div>
                        <h3 className="cs-box__title">Real data. Not guessing.</h3>
                        <p className="cs-box__body mb-3">
                            Fisga&apos;s consumer intelligence is grounded in federal data. Every insight traces to a dataset. Every number has a source. Every claim is auditable.
                        </p>
                        <div className="d-flex flex-wrap gap-2">
                            {["Household Data", "Labor Data", "Economic Data", "Search Signals", "Health Data", "Spending Data"].map((tag) => (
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
                        The demand was real. <br />
                        The channel was wrong. <br />
                        And the price was above the cliff.
                    </>
                }
                paragraphs={[
                    "Purchase intent landed at 3.45-3.51 out of 5, with 56-59% of the panel in high intent. On the surface, encouraging. Beneath it, the study found something that changed the entire go-to-market logic.",
                    "Every point of high intent was conditional. Not “I want this.” But “I want this, if I can see it, drive it, have it inspected by someone I trust, and feel certain I am not making a $75,000 mistake.” That is not skepticism. That is the entirely rational psychology of a first-time buyer crossing a threshold.",
                    "A national direct campaign (social media, digital media, top-of-funnel reach) generates leads that arrive at that condition and find no one standing there to meet it. No test drive. No local mechanic. No specialist with a reputation on the line. The leads browse. They admire. They walk away.",
                    "The regional co-sell model (inventory hosted at trusted Porsche specialist shops, local test drives, third-party inspection) is not just a better channel. It is the only channel where the purchase actually closes for the buyer Einstieg is building for.",
                ]}
                aside={
                    <>
                        <InfoBoxes
                            layout="row"
                            boxes={[
                                { label: "Need Proof", title: "92%", body: "Full documentation and third-party inspection required. Non-negotiable for first-time buyers." },
                                { label: "Need Trial", title: "85%", body: "In-person test drive is a purchase condition, not a preference." },
                                { label: "Top Barrier", title: "18%", body: "No local access is the single largest reason qualified buyers do not close." },
                            ]}
                        />
                        <div className="mt-4">
                            <VerbatimQuote quote="I have wanted one for years. But I have never bought a classic car before. If I cannot drive it and have someone I trust look at it, I am not doing it." source="Heavy user, Houston, income $150K and up" />
                            <VerbatimQuote quote="The idea is perfect for me. There is no world where I wire $75K for something I have only seen online." source="Brand loyalist, Miami" />
                        </div>
                    </>
                }
            />

            <TwoColSection
                eyebrow="The Twelve Segments"
                bg="light"
                heading="Fisga does not just show you who is interested. It shows you who will actually buy."
                paragraphs={[
                    "The panel produced 12 distinct buyer segments across the four markets. For a brand positioned around the first-time buyer, the critical output was not raw intent scores: it was readiness to cross the threshold. Enthusiasm without means is noise. Means without trust is a dead lead. The study separated all three.",
                    "The four launch-target segments share one trait: they are already active in the category. They follow classic-car marketplaces. They know what a flat-four sounds like. They are not discovering the Porsche world through Einstieg: they are finally finding a door they can walk through. That is a fundamentally different buyer than an enthusiast who likes the aesthetic, and it demands a fundamentally different channel to reach them.",
                ]}
            />

            <TwoColSection
                eyebrow="The Pricing Reality"
                bg="alt"
                heading={
                    <>
                        The gut said $85K. <br />
                        The panel said $73K, <br />
                        and explained exactly why.
                    </>
                }
                paragraphs={[
                    "Einstieg's implied target price was $85,000. The panel's comfortable ceiling was $70,700-$73,400. Max willingness to pay reached $78,300-$81,300, but only under the right conditions: full documentation, in-person test drive, and a trusted partner standing behind the car.",
                    "This is not a story about a market that cannot afford the car. It is a story about a first-time buyer who needs the price to feel proportionate to the trust being asked of them. At $85K without proof and local access, they walk. At $71K with a certified dossier and a test drive in a specialist shop, they sign.",
                    "The study also surfaced a geographic split that changed the market sequencing entirely. Florida is the exception. Florida buyers showed a comfortable ceiling near $90,900 and max tolerance of $104,100, the only market in the panel where the $85K ask can work without repricing, for the right unit. Texas, by contrast, has a state-level comfortable ceiling of just $59,600. Same channel logic. Completely different price architecture.",
                    "Without Fisga, Einstieg would have launched at $85K nationally. The panel told them exactly where that breaks, and exactly where it holds.",
                ]}
                aside={
                    <>
                        <BarList
                            title="Broad market: price architecture"
                            rows={[
                                { label: "Comfortable ceiling: recommended launch price", value: "$70.7K-$73.4K", pct: 75, tone: "accent" },
                                { label: "Max willingness to pay (with full proof stack)", value: "$78.3K-$81.3K", pct: 83, tone: "neutral" },
                                { label: "Original target price: above the cliff", value: "$85K", pct: 90, tone: "muted" },
                            ]}
                        />
                        <div className="mt-4 cs-box">
                            <div className="cs-box__label text-uppercase">Florida: the exception</div>
                            <h3 className="cs-box__title">A different price ceiling entirely.</h3>
                            <p className="cs-box__body mb-0">
                                Comfortable ceiling $90.9K, max willingness to pay $104.1K, high-intent share 70.9%. Texas, by contrast, has a comfortable ceiling of just $59.6K.
                            </p>
                        </div>
                    </>
                }
            />

            <TwoColSection
                eyebrow="Market Scoring"
                bg="light"
                heading={
                    <>
                        Four markets scored. <br />
                        One clear sequence. <br />
                        One clear no-go.
                    </>
                }
                paragraphs={[
                    "Fisga scored each launch market across six dimensions: market size, growth rate, competitive intensity, margin potential, ease of entry, and strategic fit. The model weighted each dimension against the behavioral profile of the four launch-target buyer segments.",
                    "Miami returned the highest score at 7.7-8.2. Strongest intent. Highest price tolerance. Cleanest fit with specialist-shop, hands-on positioning. The only market in the study where an $85K ask holds on a premium unit without repricing the core offer.",
                    "National direct marketing across the top 15 states scored 4.6-5.2. The size looks large on paper. But the channel fights exactly the behavior the panel documented. Without local access, the first-time buyer does not close. They browse. They admire. They leave. National direct generates leads Einstieg cannot convert, at two to three times the acquisition cost of regional co-sell.",
                ]}
                aside={
                    <>
                        <BarList
                            title="Market scores"
                            rows={[
                                { label: "Miami, FL", value: "7.7-8.2", pct: 82, tone: "accent" },
                                { label: "Houston, TX", value: "6.7-7.1", pct: 69, tone: "neutral" },
                                { label: "Dallas, TX", value: "6.5-6.9", pct: 67, tone: "neutral" },
                                { label: "Salt Lake City", value: "5.8-6.3", pct: 61, tone: "neutral" },
                                { label: "National direct", value: "4.6-5.2", pct: 49, tone: "muted" },
                            ]}
                        />
                        <div className="mt-4">
                            <InfoBoxes
                                boxes={[
                                    { label: "Year 1 Projection: Regional Co-Sell", title: "18-40 cars. $1.3M-$3.0M revenue.", body: "Not a volume story. A proof-of-model story. Concentrated in Florida and selective Texas metros." },
                                    { label: "Cost: Channel Comparison", title: "Regional co-sell saves $3K-$5K per car.", body: "Regional estimated acquisition cost: $3,500-$7,000. National direct: $6,500-$12,000." },
                                    { label: "Referral Signal", title: "90-92% say they would recommend.", body: "First-time buyers who feel well held through the purchase become the most vocal advocates." },
                                ]}
                            />
                        </div>
                    </>
                }
            />

            <TwoColSection
                eyebrow="Content Studio"
                bg="dark"
                heading="The study answered the question. Content Studio wrote what came next."
                paragraphs={[
                    "A feasibility report that lives in a PDF is an expensive paperweight. Fisga's Content Studio takes study outputs and converts them into deployment-ready documents, generated from the same federal dataset, written for the audience that needs to receive them.",
                    "For Einstieg, Content Studio produced three documents directly from the panel: a specialist shop partner brief, because the first action was not an ad buy, it was a conversation with three Porsche shop owners in Miami and Houston; a segment messaging framework, because a loyal repeat buyer reads different copy than a first-timer; and a pricing rationale document to anchor the $69K-$73K core positioning internally before a single listing went live.",
                    "The segments spoke through the data. Content Studio translated what each one said into the language that moves them. Einstieg did not just leave with an answer. They left with the documents to act on it.",
                ]}
                aside={
                    <ContentStudioPreview
                        title="Fisga Content Studio: Einstieg - Partner Brief"
                        docType="Specialist shop outreach brief"
                        docTitle="Why the first-time Porsche buyer needs your shop, and what Einstieg brings to the partnership."
                        docBody={"The buyer we are both after has wanted this car for years. They know what a 912 is. They know why it matters. What they have never had is a reason to believe the purchase will go well.\n\n92% of qualified buyers in our Fisga study require third-party inspection and documentation before purchase. 85% require a test drive. This is not a digital conversion story. It is a trust story, and trust lives in your shop, in the mechanic who walks them around the engine, in the test drive that confirms what the documentation already showed.\n\nEinstieg provides the cars, the certification protocol, and the qualified lead pipeline. Your shop provides the moment that closes the deal."}
                        tags={["Grounded in federal data", "n=4,000 respondents", "Miami · Houston · Dallas", "Fisga Feasibility - May 2026"]}
                    />
                }
            />

            <AnswerBand
                heading={
                    <>
                        Regional co-sell. Miami first. <br />
                        Core price at $69K-$73K. <br />
                        The specialist shop is not the channel: it is the brand.
                    </>
                }
                paragraphs={[
                    "Fisga did not just answer which channel to prioritize. The study revealed why the regional co-sell model is the Einstieg brand made physical. The specialist shop, with its test drives, its mechanics, its local reputation, is the trust infrastructure a first-time buyer needs to cross the threshold. Without it, the door stays closed. With it, someone who has spent fifteen years watching from the outside finally steps through.",
                    "That is Einstieg. And in minutes, grounded in federal data, the study confirmed it.",
                ]}
                verdicts={[
                    { label: "Channel Decision", title: "Regional co-sell over national direct: high confidence.", body: "The channel that operationalizes trust produces lower acquisition cost, higher close rates, and better gross profit per car." },
                    { label: "Pricing Correction", title: "$69K-$73K core. $79K-$89K premium only.", body: "Reserve above-ceiling pricing for concours-level units in Florida. The first-time buyer needs the price to feel like permission." },
                    { label: "30-Day Trigger", title: "3 specialist partner agreements before any media spend.", body: "Without a trusted local partner in market, the model does not exist. Partner quality is the entire purchase experience." },
                    { label: "90-Day Gate", title: "8-12 completed test drives. Then decide what scales.", body: "Real demand shows in test drives and deposits, not impressions. Fisga recommended a follow-on conversion study at 90 days." },
                ]}
            />

            <MoreStudies
                prev={{ href: "/case-studies/concept-testing-telehealth-membership-houston-nashville", tag: "Concept Testing · Health Membership", title: "The single-pay telehealth plan" }}
                next={{ href: "/case-studies/plant-based-verdant-foods-launch", tag: "Feasibility · Plant-Based Launch", title: "Fieldstone Foods' launch go/no-go" }}
            />
        </Layout>
    );
}
