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
        canonical: "https://www.fisga.co/case-studies/plant-based-verdant-foods-launch",
        languages: {
            en: "https://www.fisga.co/case-studies/plant-based-verdant-foods-launch",
            es: "https://www.fisga.co/es/case-studies/plant-based-verdant-foods-launch",
        },
    },
};

export default function FieldstoneFoodsCaseStudy() {
    return (
        <Layout headerStyle={7} footerStyle={7} headerProps={{ forceLogo: "white" }} locale="en" altHref="/es/case-studies/plant-based-verdant-foods-launch" breadcrumbs={caseStudyBreadcrumbs("en", "/case-studies/plant-based-verdant-foods-launch")}>
            <CaseStudyHero
                category="Feasibility Study &middot; Plant-Based Launch"
                date="June 6, 2026"
                headline={
                    <>
                        The decision isn&apos;t whether <br />
                        plant-based is growing. It&apos;s whether <br />
                        you can win the first bite.
                    </>
                }
                dek="Fieldstone Foods needed a go/no-go on a refrigerated plant-based launch. Fisga's study of 1,000 consumer profiles found a clear answer, and the risk that could still kill it."
                image={{
                    src: "/assets/imgs/pages/case-studies/plant-based-verdant-foods/hero.webp",
                    alt: "Fieldstone Foods plant-based product, refrigerated launch study",
                    width: 1200,
                    height: 896,
                }}
            />

            <SummaryBar
                date="June 6, 2026"
                category="Feasibility Study &middot; Plant-Based Launch"
                text="Fieldstone Foods, a refrigerated protein brand sold in more than 4,000 retail doors, needed a go/no-go on a plant-based launch in a flat category. Fisga's study of 1,000 consumer profiles found 68.8%-74.8% high purchase intent, but a realistic trial rate of 20%-35% of target households. The launch case rests on meat-reducers, a $6.99 price point, and taste parity, which the study flagged as the risk that could sink it."
            />

            <TwoColSection
                eyebrow="The Brand"
                bg="alt"
                heading={
                    <>
                        Not a startup bet. <br />
                        A legacy brand&apos;s move into a contested category.
                    </>
                }
                paragraphs={[
                    "Fieldstone Foods has built its reputation in refrigerated protein, turkey, chicken, and family-format proteins, sold in more than 4,000 retail doors. The brand is trusted, mainstream, and shelf-proven. Plant-based is a natural adjacency, but not a natural advantage.",
                    "The question was not whether Fieldstone could make a plant-based product. The question was whether a conventional protein brand could enter a flat, scrutiny-heavy category and actually win. And if so, how, and for whom.",
                ]}
                aside={
                    <>
                        <InfoBoxes
                            boxes={[
                                {
                                    label: "The Decision",
                                    title: "Refrigerated plant-based launch in the next 6-12 months, or wait.",
                                    body: "Go/no-go with projected pricing, segment targeting, and a market sequence. A real capital commitment decision with a live category clock.",
                                },
                                {
                                    label: "What Was at Stake",
                                    title: "A flat category, entrenched incumbents, and one brand's bet that trust lowers the barrier to trial.",
                                    body: "National plant-based category leaders define the space. Fieldstone's only edge is trust, and trust only converts if taste and price hold.",
                                },
                            ]}
                        />
                        <div className="mt-4">
                            <VerbatimQuote quote="The brand that mastered the meat section now wants to own the meat-alternative one. The question is whether those are the same buyer." source="Fisga study analysis" />
                        </div>
                    </>
                }
            />

            <div className="bg-neutral-0 pt-120 pb-100">
                <div className="container-2200 px-lg-5 px-3">
                    <p className="cs-eyebrow text-uppercase mb-4">How Fisga Worked</p>
                    <ProcessSteps
                        steps={[
                            { num: "01", name: "Brief onboarding", detail: "Fisga captured the launch decision, target pricing, segment hypotheses, and priority markets through a structured conversation. No surveys. No back-and-forth." },
                            { num: "02", name: "Federal panel generation", detail: "1,000 consumer profiles across 13 buyer segments, from plant-based loyalists to meat-reducers to skeptical conventional buyers, grounded in federal data." },
                            { num: "03", name: "Confidence-based modeling", detail: "Statistical ranges across 3 primary segments, 4 launch markets, and 6 pricing scenarios ($5.99-$9.99). Every finding expressed as a range with a stated confidence level." },
                            { num: "04", name: "Content Studio activation", detail: "Outputs converted into a retailer sell-in brief, a segment messaging framework, and a pricing rationale deck, all grounded in the same federal data." },
                        ]}
                    />
                </div>
            </div>

            <TwoColSection
                eyebrow="Fifteen Minutes"
                bg="light"
                heading="Fifteen minutes. A go/no-go for a nine-figure market."
                paragraphs={[
                    "The study ran in fifteen minutes. Not because Fisga cut corners, but because the infrastructure already existed: the consumer panel, the data grounding, the pricing model, the segment taxonomy. It was built before Fieldstone walked in.",
                    "What took traditional research firms six to eight weeks (panel recruitment, questionnaire design, fielding, cross-tab analysis), Fisga compressed into a single structured run. The insight quality is the same. The wait is not.",
                ]}
                aside={
                    <div className="cs-box">
                        <div className="cs-box__label text-uppercase">Every insight has a source</div>
                        <h3 className="cs-box__title">Real data. Not guessing.</h3>
                        <p className="cs-box__body mb-3">
                            Fisga&apos;s consumer intelligence is grounded in federal data, not guesswork. Every consumer profile traces to a dataset. Every price range is calibrated against real household economics. Every segment reflects observed purchasing behavior.
                        </p>
                        <div className="d-flex flex-wrap gap-2">
                            {["Household Data", "Labor Data", "Economic Data", "Search Signals", "Health Data", "Social Survey Data"].map((tag) => (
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
                        68% said yes. <br />
                        But the category is flat. <br />
                        And taste could kill it.
                    </>
                }
                paragraphs={[
                    "National stated purchase intent landed at 3.67-3.76 out of 5, with 68.8%-74.8% of the panel at high intent. That is a strong concept signal. But Fisga's finding was more nuanced: the enthusiasm was conditional. Not \"I want this,\" but \"I want this, if it actually tastes good, if the price is fair, and if I can trust the label.\"",
                    "Meat-reducers and current plant-based buyers were the strongest respondents. Skeptical conventional buyers were largely unmovable. The realistic conversion rate from stated intent to actual trial: 20%-35% of target households, not 68%. The difference is exactly what a Fisga study is designed to surface.",
                ]}
                aside={
                    <>
                        <InfoBoxes
                            layout="row"
                            boxes={[
                                { label: "High-Intent Share", title: "68.8%-74.8%", body: "Share of the panel at high purchase intent, 3.67-3.76 out of 5 average score." },
                                { label: "Top Barrier: Price", title: "~21%", body: "Share citing price as the single largest obstacle to conversion." },
                                { label: "Need Proof", title: "~37%", body: "Share requiring proof on ingredients, health, or nutrition before trial." },
                            ]}
                        />
                        <div className="mt-4">
                            <VerbatimQuote quote="I would try it. But I need it to actually taste like meat, not a science project. That's the whole game." source="Meat-reducer, Texas" />
                            <VerbatimQuote quote="I already buy plant-based occasionally. If Fieldstone is cleaner, priced right, and on my regular shelf, I'd switch." source="Occasional plant-based buyer, Houston" />
                        </div>
                    </>
                }
            />

            <div className="bg-neutral-50 pt-120 pb-120">
                <div className="container-2200 px-lg-5 px-3">
                    <p className="cs-eyebrow text-uppercase mb-4">The Three Segments</p>
                    <h2 className="cs-section__heading mb-32" style={{ maxWidth: 760 }}>
                        Fisga found thirteen segments. Three determine the launch.
                    </h2>
                    <p className="cs-body-text" style={{ maxWidth: 700 }}>
                        The panel produced 13 distinct buyer profiles. But for Fieldstone&apos;s launch decision, three segments define the entire strategy, because they have fundamentally different purchase conditions, conversion economics, and strategic value.
                    </p>
                    <div className="mt-4">
                        <InfoBoxes
                            layout="row"
                            boxes={[
                                { label: "Segment 01 · Primary Target", title: "Meat-Reducers", body: "Health-motivated, family-feeding households already rotating between lean proteins. Trial propensity 25%-40%, repeat potential 15%-25%. Converts on taste parity, fair price, and familiar meal usage." },
                                { label: "Segment 02 · Credibility", title: "Current Plant-Based Buyers", body: "Weekly or regular plant-based buyers who set category standards. Trial propensity 55%-75%, repeat potential 25%-45%. Highest trial odds, but hardest to retain without a clear edge over category leaders." },
                                { label: "Segment 03 · Defer", title: "Skeptical Conventional Buyers", body: "Meat-first households open to plant-based only under heavy incentive. Trial propensity 5%-15%, repeat potential 3%-8%. The largest theoretical pool with the worst near-term economics." },
                            ]}
                        />
                    </div>
                    <p className="cs-body-text mt-4 mb-0" style={{ maxWidth: 720 }}>
                        Two risks can kill this launch: taste failure and weak repeat. Fieldstone should gate expansion on both, and treat everything else as execution risk.
                    </p>
                </div>
            </div>

            <TwoColSection
                eyebrow="The Pricing Reality"
                bg="light"
                heading={
                    <>
                        The panel said $6.99. <br />
                        The cliff lives at $8.99.
                    </>
                }
                paragraphs={[
                    "Price is the single largest barrier, cited by about one in five respondents as the top obstacle. The panel anchors willingness to pay around $6-$10, with the credible launch band centered at $6.99-$7.49 for patties and $5.99-$6.49 for 1 lb ground.",
                    "National plant-based category leaders define the reference set for most price-anchored respondents. Above $8.99 for patties, mainstream trial drops sharply, not because consumers can't pay, but because the product crosses from \"worth trying\" to \"worth proving first.\"",
                    "The recommendation: enter at a slight value edge to incumbents, then earn pricing power through repeat. Promotional depth should be planned but time-limited: the economics break under permanent promo dependency.",
                ]}
                aside={
                    <BarList
                        title="Launch price architecture: national panel"
                        rows={[
                            { label: "1 lb ground: recommended launch price", value: "$5.99-$6.49", pct: 62, tone: "accent" },
                            { label: "Patties: optimal for mainstream grocery", value: "$6.99-$7.49", pct: 75, tone: "accent" },
                            { label: "Premium channel ceiling", value: "$7.99", pct: 82, tone: "neutral" },
                            { label: "Price cliff: trial drops sharply above here", value: "$8.99+", pct: 90, tone: "muted" },
                        ]}
                    />
                }
            />

            <TwoColSection
                eyebrow="Launch Sequence"
                bg="alt"
                heading={
                    <>
                        Four markets scored. <br />
                        One must come first. One must wait.
                    </>
                }
                paragraphs={[
                    "Fisga scored each launch market across segment fit, retail infrastructure, competitive intensity, and Fieldstone's existing distribution footprint. The scoring produced a clear launch sequence, not a portfolio recommendation.",
                    "Texas returned the highest score at 7.6 out of 10, driven by strong meat-reducer density, established retail infrastructure, existing Fieldstone distribution, and a meat-adjacent food culture that lowers product skepticism. California and the Pacific Northwest follow, with stronger plant-based credibility but higher incumbent entrenchment.",
                ]}
                aside={
                    <BarList
                        title="Market scores"
                        rows={[
                            { label: "Texas", value: "7.6/10", pct: 76, tone: "accent" },
                            { label: "California / Washington", value: "6.6/10", pct: 66, tone: "neutral" },
                            { label: "NY / IL / CO urban", value: "6.4/10", pct: 64, tone: "neutral" },
                            { label: "National rollout (after pilot proof)", value: "6.5/10", pct: 65, tone: "muted" },
                        ]}
                    />
                }
            />

            <div className="bg-neutral-0 pt-100 pb-120">
                <div className="container-2200 px-lg-5 px-3">
                    <InfoBoxes
                        layout="row"
                        boxes={[
                            { label: "Year 1 Projection: Texas First", title: "$4M-$17M SOM revenue.", body: "60K-180K serviceable households at most-likely conversion. Repeat rate is the financial gate: 30%-40% of triers must repurchase to make the economics work at scale." },
                            { label: "CAC Estimate", title: "$12-$25 per acquired household.", body: "In a disciplined regional launch; rises to $25-$40 in a broad national push. In-store sampling is the most efficient acquisition channel in this category." },
                            { label: "The Repeat Threshold", title: "Halt expansion below one-third repeat.", body: "Fieldstone should gate expansion if repeat falls below roughly one-third of triers at the 90-day mark." },
                        ]}
                    />
                </div>
            </div>

            <TwoColSection
                eyebrow="Content Studio"
                bg="dark"
                heading="Study findings. Converted into the documents you actually need."
                paragraphs={[
                    "The same federal data that produced the segment findings and pricing architecture also powers Content Studio. Outputs are converted into retailer sell-in briefs, segment messaging frameworks, and pricing rationale documents, deliverable-ready, not directional summaries.",
                    "Every document traces to the same grounded sources as the study itself. There is no gap between the research and the document; they are the same argument, in two different formats.",
                ]}
                aside={
                    <ContentStudioPreview
                        title="Fisga Content Studio: Fieldstone Foods - Retailer Brief"
                        docType="Retailer sell-in brief"
                        docTitle="Why the refrigerated meat set needs a trusted protein brand in plant-based, and what Fieldstone brings to the conversation."
                        docBody={"The shopper we are both after is already in your refrigerated protein section. They buy your turkey. They buy your chicken. Ninety days from now, they will be looking at plant-based alternatives, because a doctor recommended it, a family member asked, or they simply want a familiar meal with less meat. Right now, that shelf moment belongs to the category leaders. Fieldstone changes that, not by out-innovating the specialists, but by being the brand these shoppers already trust, in a format they already know."}
                        tags={["Grounded in federal data", "n=1,000 profiles", "13 segments", "Fisga Feasibility - May 2026"]}
                    />
                }
            />

            <div className="bg-neutral-50 pt-120 pb-120">
                <div className="container-2200 px-lg-5 px-3">
                    <p className="cs-eyebrow text-uppercase mb-4">Independent Validation</p>
                    <h2 className="cs-section__heading mb-32" style={{ maxWidth: 760 }}>
                        We ran this study. Then we checked it against the public record.
                    </h2>
                    <p className="cs-body-text" style={{ maxWidth: 760 }}>
                        One of the most important questions a consumer panel study can answer is not just what the data says. It is whether the data can be trusted. After completing the Fieldstone feasibility study, Fisga cross-referenced its core findings against independently published industry datasets covering plant-based category purchasing, retail scanner performance, and protein buying behavior.
                    </p>
                    <div className="mt-4">
                        <InfoBoxes
                            layout="row"
                            boxes={[
                                { label: "Finding 01 · Purchase Intent", title: "Fisga: 68.8%-74.8% high intent", body: "Published industry data shows roughly a third of U.S. households purchased plant-based meat in the past year, with intent concentrated in already-engaged households, consistent with Fisga's segment-filtered range." },
                                { label: "Finding 02 · Price Sensitivity", title: "Fisga: cliff near $8.99", body: "Published retail scanner data shows category velocity declining above a similar price point, closely aligned with Fisga's observed cliff and recommended launch band." },
                                { label: "Finding 03 · Segment Behavior", title: "Fisga: meat-reducers lead", body: "Published industry data attributes the largest share of category volume to households already trying to eat less meat, mirroring Fisga's segment hierarchy." },
                            ]}
                        />
                    </div>
                    <p className="cs-body-text mt-4 mb-0" style={{ maxWidth: 760 }}>
                        The alignment between Fisga&apos;s consumer panel and published industry data validates the study&apos;s core conclusions, while offering segment-level precision that aggregate data alone cannot.
                    </p>
                </div>
            </div>

            <AnswerBand
                heading={
                    <>
                        GO: medium confidence. Texas first, meat-reducers first. <br />
                        Prove repeat before you scale, or don&apos;t scale at all.
                    </>
                }
                paragraphs={[
                    "The Fisga study found enough signal to launch. Not enough to bet the company on, but enough to build a focused regional test with clear expansion gates. The category is flat, the incumbents are entrenched, and the risk of a bad first bite is existential. But the opportunity for a trusted mainstream protein brand to convert health-motivated meat-reducers is real.",
                ]}
                verdicts={[
                    { label: "Channel Decision", title: "Texas mainstream grocery first, plus one additional regional banner.", body: "Purpose: prove mainstream meat-reducer conversion before investing in premium channel credibility. Refrigerated placement is non-negotiable; this is not a freezer SKU." },
                    { label: "Segment Decision", title: "Meat-reducers as primary. Current plant-based buyers as secondary.", body: "Do not target skeptical conventional buyers in the first 12 months. Messaging should speak to familiar meals and trusted protein, not environmental positioning." },
                    { label: "Pricing Decision", title: "$5.99-$6.49 ground. $6.99-$7.49 patties. Below the price cliff.", body: "Aggressive sampling and coupons for price-gated buyers, with a defined promo exit timeline; promo dependency at month six is a failure signal, not a channel strategy." },
                    { label: "The Gate", title: "30/60/90/180-day checkpoints before any expansion decision.", body: "30-day: distribution lands. 60-day: 25%-35% repeat from triers. 90-day: ground outperforms patties in velocity. 180-day: repeat stabilizes above one-third of triers." },
                ]}
            />

            <MoreStudies
                prev={{ href: "/case-studies/go-to-market-pricing-porsche-912", tag: "Feasibility · Premium Automotive", title: "Einstieg's go-to-market pricing call" }}
                next={{ href: "/case-studies/concept-testing-nhmu-traveling-exhibition", tag: "Concept Testing · Cultural Institution", title: "Meridian Science Center's marquee exhibition pick" }}
            />
        </Layout>
    );
}
