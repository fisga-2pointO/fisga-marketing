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
        canonical: "https://www.fisga.co/case-studies/concept-testing-card-dial-rewards",
        languages: {
            en: "https://www.fisga.co/case-studies/concept-testing-card-dial-rewards",
            es: "https://www.fisga.co/es/case-studies/concept-testing-card-dial-rewards",
        },
    },
};

export default function CardDialCaseStudy() {
    return (
        <Layout headerStyle={7} footerStyle={7} headerProps={{ forceLogo: "white" }} locale="en" altHref="/es/case-studies/concept-testing-card-dial-rewards" breadcrumbs={caseStudyBreadcrumbs("en", "/case-studies/concept-testing-card-dial-rewards")}>
            <CaseStudyHero
                category="Concept Testing &middot; Fintech"
                date="June 6, 2026"
                headline={
                    <>
                        Every hard decision <br />
                        puts you in the same place. <br />
                        Card Dial found theirs.
                    </>
                }
                dek="A fintech founder came to Fisga ready to ship a rewards-optimizer app on the promise that manual setup was enough. Minutes later, the panel showed exactly where that breaks."
                image={{
                    src: "/assets/imgs/pages/case-studies/card-dial-rewards/hero.jpg",
                    alt: "Card Dial rewards-optimizer concept study",
                    width: 1200,
                    height: 896,
                }}
            />

            <SummaryBar
                date="June 6, 2026"
                category="Concept Testing &middot; Fintech"
                text="Card Dial, a privacy-first app that tells shoppers which credit card to use at checkout, planned a broad first release built on manual card setup. Fisga's study of 1,000 U.S. consumer profiles found that about 9 in 10 liked the concept but only 4 in 10 fully believed its recommendations. The verdict was a conditional go: the barrier was trust in manually entered data, not privacy, so the launch should prove accuracy before asking anyone to switch cards."
            />

            <TwoColSection
                eyebrow="The Client"
                bg="alt"
                heading={
                    <>
                        The product wins or loses at the register. <br />
                        That was the entire idea.
                    </>
                }
                paragraphs={[
                    "Card Dial is a privacy-first app that tells you which credit card to use right now, and why. No bank-account linking. No data brokers. Setup is manual and user-maintained: you tell it which cards you carry, and it does the math at checkout.",
                    "The product wins or loses at the register. A weak recommendation gets ignored. A wrong one kills trust fast, and a rewards app that loses trust loses the user for good. The moment of truth is the few seconds when someone has a card in their hand and decides whether to swap it.",
                    "The founder arrived convinced the lightweight, manual approach was a feature, not a gap. That conviction set up the decision that brought them to Fisga.",
                ]}
                aside={
                    <>
                        <InfoBoxes
                            boxes={[
                                {
                                    label: "The Decision",
                                    title: "Should Card Dial launch a broad v1 built on the claim that lightweight manual setup is sufficient for most users?",
                                    body: "The answer would determine whether to ship wide or scope down, and whether the brand's core promise, a trustworthy recommendation without account linking, could survive contact with real buying behavior.",
                                },
                                {
                                    label: "What Was at Stake",
                                    title: "The whole concept hinges on whether people believe a manual-data recommendation.",
                                    body: "The entire model depends on whether users will trust an output built from data they entered themselves, enough to change the card already in their hand. If they won't, the manual-first launch fails quietly at checkout.",
                                },
                            ]}
                        />
                        <div className="mt-4">
                            <VerbatimQuote quote="Manual setup feels incomplete, error-prone, stale: half-baked." source="Concept test panel, US rewards optimizers" />
                        </div>
                    </>
                }
            />

            <div className="bg-neutral-0 pt-120 pb-100">
                <div className="container-2200 px-lg-5 px-3">
                    <p className="cs-eyebrow text-uppercase mb-4">How Fisga Worked</p>
                    <ProcessSteps
                        steps={[
                            { num: "01", name: "Brief onboarding", detail: "Figgy captured the launch decision and the target, US rewards optimizers, through a structured conversation. No survey design. No research team. One brief." },
                            { num: "02", name: "Federal panel generation", detail: "1,000 US respondent profiles modeled from federal demographic, spending, and economic data: a representative population of real American card-carriers." },
                            { num: "03", name: "Confidence-based modeling", detail: "Statistical ranges across 13 buyer segments. Every finding expressed as a range with confidence intervals, not a single number, so you know how much to trust it." },
                            { num: "04", name: "Content Studio activation", detail: "Study outputs converted into deployment-ready documents: a scoped v1 beta spec, an onboarding and proof-layer design brief, and a beachhead messaging framework, generated from the same grounded dataset." },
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
                    "What took traditional research firms six to eight weeks (panel recruitment, questionnaire design, fieldwork, analysis, reporting) Fisga produces from a structured brief and a connected dataset. The difference is not speed for its own sake. It is speed that preserves decision windows. Card Dial did not burn a launch on an untested assumption before they knew which direction to move.",
                ]}
                aside={
                    <div className="cs-box">
                        <div className="cs-box__label text-uppercase">Every insight has a source</div>
                        <h3 className="cs-box__title">Real data. Not guessing.</h3>
                        <p className="cs-box__body mb-3">
                            Fisga&apos;s consumer intelligence is grounded in federal data, not guessing. Every insight traces to a real data source. Every number has a source. Every claim is auditable.
                        </p>
                        <div className="d-flex flex-wrap gap-2">
                            {["Demographic Data", "Spending Data", "Economic Data", "Health Data", "Social Attitudes Data"].map((tag) => (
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
                        They loved the idea. <br />
                        Most would try it. <br />
                        Fewer than half believed it.
                    </>
                }
                paragraphs={[
                    "The verdict was a conditional go. The panel consistently separated liking the idea from trusting the output. Roughly 9 in 10 found the concept appealing, about 2 in 3 were willing to try it, but only 4 in 10 fully believed it.",
                    "That gap is the whole story. Appeal is abundant; belief is scarce. People want the job done, they just are not yet convinced that a manual, user-maintained app can do it accurately enough to act on at the register.",
                    "And the barrier was not privacy. The privacy-first, no-account-linking stance played well. The friction was confidence in recommendation accuracy when the underlying data is manual and user-maintained: the fear of acting on something incomplete.",
                    "That single insight reframes the launch. The fix is not more reach or a stronger privacy pitch. It is closing the trust gap: proving every recommendation before asking anyone to change the card in their hand.",
                ]}
                aside={
                    <>
                        <InfoBoxes
                            layout="row"
                            boxes={[
                                { label: "Found It Appealing", title: "~90%", body: "Liking the idea is not the problem. The appeal is broad and immediate." },
                                { label: "Fully Believed It", title: "~40%", body: "The trust gap. Far fewer believe the output than like the idea." },
                                { label: "The Real Barrier", title: "Manual data", body: "Confidence in accuracy, not privacy, is what holds buyers back." },
                            ]}
                        />
                        <div className="mt-4">
                            <VerbatimQuote quote="I like the idea. I just don't trust that what I typed in is complete enough to act on at the register." source="Value Maximizer, US" />
                            <VerbatimQuote quote="Will I look foolish or lose rewards if I follow this?" source="Premium Buyer, US" />
                        </div>
                    </>
                }
            />

            <TwoColSection
                eyebrow="The Conversion Gap"
                bg="light"
                heading="Liking isn't trusting. And only trust changes the card in your hand."
                paragraphs={[
                    "The funnel tells the whole story. About 90% found the concept appealing, roughly 66% would try it at a free or low-cost entry point, but only about 40% fully believe it as framed. Each step down is a slice of trust the manual-first model has not yet earned.",
                    "The single biggest assumption behind a broad launch is not awareness. It is whether users will trust the recommendations enough to change card choice in the first few sessions. If they do not, the product never gets the chance to prove itself: it gets uninstalled.",
                    "The fix is to stop selling \"manual is enough\" and build proof into every recommendation. A focused, scoped beta makes that realistic. The forecast below assumes a narrow US beta that minimizes data entry and shows its work, not a broad manual-first v1.",
                    "Without Fisga, Card Dial would have shipped wide on the manual-sufficiency claim. The panel told them exactly where that breaks, and exactly what a disciplined beta can hold.",
                ]}
                aside={
                    <BarList
                        title="Focused US beta: what's realistic"
                        rows={[
                            { label: "Most-likely trial", value: "6-10%", pct: 20, tone: "neutral" },
                            { label: "Year-one active users (likely)", value: "8K-20K", pct: 72, tone: "accent" },
                            { label: "Repeat use (likely)", value: "45-60%", pct: 55, tone: "neutral" },
                            { label: "Broad manual-first launch", value: "low end", pct: 15, tone: "muted" },
                        ]}
                    />
                }
            />

            <TwoColSection
                eyebrow="Appeal Drivers"
                bg="alt"
                heading={
                    <>
                        Six drivers decide adoption. <br />
                        The product already nails two, and buries the rest.
                    </>
                }
                paragraphs={[
                    "Fisga scored the concept across six adoption drivers, ranked by how much each one moves a buyer toward actually changing the card in their hand. The two highest, a real-time recommendation at checkout and a short, clear \"why,\" are exactly what Card Dial leads with today.",
                    "But the drivers that close the trust gap rank just below and get buried: a visible savings or points delta, and the privacy-first, no-account-linking promise. These are the proof points that convert appeal into belief, and the current pitch under-uses them.",
                    "The takeaway is a messaging fix as much as a product one. Card Dial communicates the first two drivers but buries the value-proof and confidence layer. Lead with certainty at checkout: what to use, why, and how much it saves, not with how the data gets entered.",
                ]}
                aside={
                    <BarList
                        title="Appeal driver scores"
                        rows={[
                            { label: "Real-time rec at checkout", value: "9.2", pct: 92, tone: "accent" },
                            { label: "A short, clear \"why\"", value: "8.6", pct: 86, tone: "neutral" },
                            { label: "Visible savings / points delta", value: "8.0", pct: 80, tone: "neutral" },
                            { label: "Privacy-first: no account linking", value: "7.2", pct: 72, tone: "neutral" },
                            { label: "Simplicity: one tap, one line", value: "6.7", pct: 67, tone: "neutral" },
                            { label: "Merchant awareness", value: "6.1", pct: 61, tone: "muted" },
                        ]}
                    />
                }
            />

            <div className="bg-neutral-0 pt-100 pb-120">
                <div className="container-2200 px-lg-5 px-3">
                    <InfoBoxes
                        layout="row"
                        boxes={[
                            { label: "Must-Haves", title: "What the product cannot ship without.", body: "Fast onboarding, no bank login, add cards by name, merchant-aware rec, one-line why, visible value delta." },
                            { label: "Does Not Matter", title: "What to stop saying.", body: "\"Better than every rewards app\" claims, generic optimization language, an all-in-one financial dashboard." },
                            { label: "Delighters", title: "What earns belief and advocacy.", body: "A short clear \"why\" at purchase, privacy-first setup, invite-only beta framing, a polished modern UI." },
                        ]}
                    />
                </div>
            </div>

            <TwoColSection
                eyebrow="Content Studio"
                bg="dark"
                heading="The study answered the question. Content Studio wrote what came next."
                paragraphs={[
                    "A concept report that lives in a PDF is a paperweight. Fisga's Content Studio takes study outputs and converts them into deployment-ready documents, generated from the same federal dataset, written for the people who have to build and ship the product.",
                    "For Card Dial, Content Studio produced three documents directly from the panel: a scoped v1 beta spec, narrowed to the high-frequency categories where the math is obvious (dining, groceries, gas, travel, and major retailers); an onboarding and proof-layer design brief, with preloaded card logic so users add cards by name, screenshot and guided offer capture, and a visible confidence module showing the why, the value delta, and any assumptions; and a beachhead messaging framework for the rewards communities where the first users live.",
                    "The segments spoke through the data. Content Studio translated what each one needed into the spec that builds it. Card Dial did not just leave with an answer. They left with the documents to act on it.",
                ]}
                aside={
                    <ContentStudioPreview
                        title="Fisga Content Studio: Card Dial - Beta Spec"
                        docType="v1 scope & proof-layer brief"
                        docTitle={'Stop selling "manual is enough." Make every recommendation prove itself.'}
                        docBody={"Narrow v1 to high-frequency categories (dining, groceries, gas, travel, major retailers) where the savings math is obvious and easy to verify. Win trust where the value is clearest first.\n\nPreload card category logic so users only pick card names, not enter point structures. Cut offer entry to screenshot parsing and a guided quick-add. Every step of manual work removed is a step of doubt removed.\n\nShow a confidence layer with every recommendation: the reason, the value delta, and any assumptions made. If the app cannot be confident, say so plainly rather than bluff: honesty about uncertainty is what earns the trust the manual model has been missing."}
                        tags={["Grounded in federal data", "n=1,000 respondents", "US · Rewards optimizers", "Fisga Concept Test - May 2026"]}
                    />
                }
            />

            <AnswerBand
                heading={
                    <>
                        Don&apos;t ship the broad v1. <br />
                        Ship a narrow, proof-first beta. <br />
                        Win trust before you scale.
                    </>
                }
                paragraphs={[
                    "The market wants the job done: a checkout decision engine that says which card to use and why. But it does not yet trust manual-only data to do it at scale. The appeal is real; the belief is not. A broad manual-first launch spends that appeal before the product has earned the trust to convert it.",
                    "The single highest-impact change is to replace the manual-sufficiency claim with a tightly scoped, invite-only beta that minimizes data entry and proves every recommendation with a clear value delta. Launch first into US rewards-optimizer and invite-based communities, where the early believers already are.",
                ]}
                verdicts={[
                    { label: "Launch Decision", title: "A narrow invite-only beta, not a broad manual-first v1.", body: "Scope down to the high-frequency categories where value is obvious, and earn belief in a controlled cohort before opening the doors. The appeal is already there; the proof is what's missing." },
                    { label: "Product Fix", title: "Kill \"manual is enough.\" Build proof into every recommendation.", body: "Preload card logic, assist setup, and show the why plus the value delta plus a confidence signal on every recommendation. Remove manual work, and remove the doubt that comes with it." },
                    { label: "Beachhead", title: "Privacy-conscious rewards optimizers with 3+ cards.", body: "Early Adopters, Value Maximizers, and Premium Buyers who already optimize and dislike account linking. They convert fastest and become the advocates who pull the next wave in." },
                    { label: "90-Day Gate", title: "Prove repeat habit and real savings before scaling.", body: "Demonstrate repeat use and verifiable savings in a narrow scope before widening. Monetize via premium automation, affiliate, and partnerships later, not subscription on day one." },
                ]}
            />

            <MoreStudies
                prev={{ href: "/case-studies/cpg-segmentation-electrodog-usa", tag: "Consumer Segmentation · Pet CPG", title: "ElectroDog's U.S. market beachhead" }}
                next={{ href: "/case-studies/concept-testing-cookie-launch-denver-boise", tag: "Concept Testing · Packaged Food", title: "Denver and Boise's grocery-pack verdict" }}
            />
        </Layout>
    );
}
