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
        canonical: "https://www.fisga.co/case-studies/cpg-segmentation-electrodog-usa",
        languages: {
            en: "https://www.fisga.co/case-studies/cpg-segmentation-electrodog-usa",
            es: "https://www.fisga.co/es/case-studies/cpg-segmentation-electrodog-usa",
        },
    },
};

export default function ElectroDogCaseStudy() {
    return (
        <Layout headerStyle={7} footerStyle={7} headerProps={{ forceLogo: "white" }} locale="en" altHref="/es/case-studies/cpg-segmentation-electrodog-usa" breadcrumbs={caseStudyBreadcrumbs("en", "/case-studies/cpg-segmentation-electrodog-usa")}>
            <CaseStudyHero
                category="Consumer Segmentation &middot; Pet CPG"
                date="June 6, 2026"
                headline={
                    <>
                        Every launch needs the right buyer <br />
                        before the first case ships.
                    </>
                }
                dek="A 70-year hydration brand asked Fisga one question before committing to a U.S. rollout. The answer changed who they were targeting, what to charge, and which shelf they needed to be on first."
                image={{
                    src: "/assets/imgs/pages/case-studies/electrodog-usa/hero.webp",
                    alt: "ElectroDog hydration brand consumer segmentation study",
                    width: 780,
                    height: 896,
                }}
            />

            <SummaryBar
                date="June 6, 2026"
                category="Consumer Segmentation &middot; Pet CPG"
                text="Vedra Animal Health asked Fisga which buyer, channel and price should lead the U.S. launch of ElectroDog&reg;, a ready-to-drink canine electrolyte beverage. Across 2,000 Southern California consumer profiles, 92.2% found ElectroDog&reg; appealing but only 10.4% found it believable. Fisga identified two launch segments, urban pet parents in specialty stores and working dog owners at farm and feed retailers, with an optimal launch price of $3.99."
            />

            <TwoColSection
                eyebrow="The Brand"
                bg="alt"
                heading={
                    <>
                        Not just a pet product. <br />
                        A proven hydration legacy entering a new category.
                    </>
                }
                paragraphs={[
                    "Vedra Animal Health is a division of Grupo Vedra, a Guadalajara-based company with over 70 years in hydration science. They are the parent company of Vedralit, a top-5 U.S. sports hydration brand with $400M+ in annual U.S. retail sales and a nationwide distribution partnership.",
                    "ElectroDog® is their move into pet CPG. A ready-to-drink canine electrolyte beverage. 500mL per bottle. Three servings. Four flavors. FDA-compliant. In its home market, the parent product has sold over 1.8 million units at a 36.8% CAGR from 2021 to 2024.",
                    "The question they brought to Fisga was not whether the product worked. The question was which buyer, which channel, and which price would make a U.S. CPG launch actually work, before a single case shipped.",
                ]}
                aside={
                    <>
                        <InfoBoxes
                            boxes={[
                                {
                                    label: "The Decision",
                                    title: "Regional pet specialty and farm/feed, or national mass retail through existing channels?",
                                    body: "Vedra Animal Health had two plausible paths. Go wide immediately through existing distribution infrastructure, or build credibility through curated specialty retail first. The data would decide which path had the better conversion economics.",
                                },
                                {
                                    label: "What Was at Stake",
                                    title: "A $75.55B U.S. pet care market where appeal was high, but believability was the gap.",
                                    body: "Category entry requires more than a good product. It requires the right proof stack, the right buyer, and the right shelf, before the first case ships. That is what this study was built to find.",
                                },
                            ]}
                        />
                        <div className="mt-4">
                            <VerbatimQuote quote="The brand that taught America to rehydrate after a night out wants to do the same for America's dogs after a hot day." source="Vedra Animal Health, launch brief" />
                        </div>
                    </>
                }
            />

            <div className="bg-neutral-0 pt-120 pb-100">
                <div className="container-2200 px-lg-5 px-3">
                    <p className="cs-eyebrow text-uppercase mb-4">How Fisga Worked</p>
                    <ProcessSteps
                        steps={[
                            { num: "01", name: "Brief onboarding", detail: "Fisga captured the segment question, target channels, SoCal beachhead geography, and pricing hypotheses through a structured conversation. No lengthy intake forms, just one brief, fully contextualized." },
                            { num: "02", name: "Federal panel generation", detail: "2,000 consumer profiles built across two distinct panels, Urban Pet Parent (SoCal coastal) and Working/Active Dog Owner (inland/rural SoCal), grounded in federal demographic, spending, and behavioral data." },
                            { num: "03", name: "Confidence-based modeling", detail: "Statistical ranges across buyer segments, 3 launch channels, and 5 price points ($2.49-$4.99). Every finding expressed as a range with a stated confidence level, not a single optimistic point estimate." },
                            { num: "04", name: "Content Studio activation", detail: "Study outputs converted into a retailer pitch brief, a segment messaging framework, and a 5-item proof stack, generated from the same federal dataset. Deliverable-ready, not just directional." },
                        ]}
                    />
                </div>
            </div>

            <TwoColSection
                eyebrow="Speed + Grounding"
                bg="light"
                heading="Four weeks of field research. In one structured brief."
                paragraphs={[
                    "Traditional CPG research firms take weeks to produce equivalent segment and pricing outputs. Fisga delivers the same depth in a single structured session, because the federal data infrastructure is already built. Household, spending, labor and health data signals are pre-integrated. The brief activates them.",
                    "Every insight in this study traces to federal data. When a U.S. retail buyer asks how the findings were produced, the answer is a source citation, not a methodology footnote.",
                ]}
                aside={
                    <div className="cs-box">
                        <div className="cs-box__label text-uppercase">Data Grounding</div>
                        <h3 className="cs-box__title">Real data. Not guessing.</h3>
                        <p className="cs-box__body mb-3">
                            Every consumer profile in this panel was calibrated against federal data before modeling began. The findings reflect how real Southern California buyers in these segments actually spend, shop, and make decisions, not a guess inferred from general internet text.
                        </p>
                        <div className="d-flex flex-wrap gap-2">
                            {["Household Data", "Labor Data", "Economic Data", "Search Signals", "Health & Behavior Data", "Social Survey Data"].map((tag) => (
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
                        92% loved it. <br />
                        10% believed it. That was the only problem.
                    </>
                }
                paragraphs={[
                    "The panel scored ElectroDog® exceptionally high on appeal, clarity, and uniqueness. 92.2% of profiles found the concept immediately appealing, a number that, in CPG concept testing, signals genuine category whitespace. 94.5% understood the product without explanation. 82.6% reported no direct competitor in their mental consideration set.",
                    "California Need Fit came in at 79.4%: SoCal buyers are three times more ready than comparison markets. The beachhead geography was confirmed before any channel decisions were made.",
                    "But believability landed at just 10.4%. The market is not rejecting the idea. It is rejecting vague proof. Buyers want the concept. They need a named veterinary credential, per-serving electrolyte numbers, and a use occasion trigger on the label before they will put it in their cart. Those are not marketing preferences: they are purchase conditions.",
                ]}
                aside={
                    <>
                        <InfoBoxes
                            layout="row"
                            boxes={[
                                { label: "Product Appeal", title: "92.2%", body: "Buyers love the concept immediately, no explanation required." },
                                { label: "Concept Clarity", title: "94.5%", body: "Understood without explanation across both segments." },
                                { label: "Uniqueness", title: "82.6%", body: "No direct competitor in their mental consideration set." },
                            ]}
                        />
                        <div className="mt-4">
                            <VerbatimQuote quote="I flip straight to the ingredient panel. If it's got a clear electrolyte profile I'm listening. I give it about 10 seconds." source="Urban pet parent, West LA" />
                            <VerbatimQuote quote="If I can grab it at the farm and feed store consistently and it feels like a fair working dog tool price, I'll stock it." source="Working dog owner, Riverside County" />
                        </div>
                    </>
                }
            />

            <div className="bg-neutral-0 pt-120 pb-60">
                <div className="container-2200 px-lg-5 px-3">
                    <p className="cs-eyebrow text-uppercase mb-4">The Two Segments</p>
                    <h2 className="cs-section__heading mb-32" style={{ maxWidth: 820 }}>
                        Fisga doesn&apos;t just find who&apos;s interested. It shows you who will actually buy, and why.
                    </h2>
                    <p className="cs-body-text" style={{ maxWidth: 780 }}>
                        Two consumer panels. Two different Californias. Two completely different purchase logics. The same product. The study separated them not by demographics alone, but by the condition under which each one actually converts.
                    </p>
                    <div className="row g-4 mt-2">
                        <div className="col-lg-6 col-12">
                            <div className="cs-box" style={{ height: "100%" }}>
                                <div className="cs-box__label text-uppercase">Segment 01 &middot; Urban Pet Parent</div>
                                <h3 className="cs-box__title">A buyer profile, 34, West LA / Santa Monica</h3>
                                <p className="cs-box__body">
                                    Shops at specialty pet retailers. Optimal price $3.99. Channel fit score 9/10. Already buys Vedralit for herself, so the brand story lands before the shelf tag; premium specialty placement provides the curation signal she uses to filter premium pet products.
                                </p>
                                <p className="cs-box__body">
                                    What converts her: label trust in 10 seconds and specialty placement, electrolyte numbers visible on the front of the pack, a named veterinary nutritionist credential, and a brand story she already trusts.
                                </p>
                                <VerbatimQuote quote="I flip straight to the ingredient panel. If it's got a clear electrolyte profile I'm listening." source="Urban pet parent, West LA" />
                            </div>
                        </div>
                        <div className="col-lg-6 col-12">
                            <div className="cs-box" style={{ height: "100%" }}>
                                <div className="cs-box__label text-uppercase">Segment 02 &middot; Working Dog Owner</div>
                                <h3 className="cs-box__title">A buyer profile, 43, Eastern LA / Riverside / North San Diego</h3>
                                <p className="cs-box__body">
                                    Shops at farm and feed retailers. Optimal price $3.49. Channel fit score 8/10. His dog is a working partner, not a family member, so proof must be practical, not emotional; repeat purchase is driven by consistent availability and functional results, not brand affinity.
                                </p>
                                <p className="cs-box__body">
                                    What converts him: a named veterinary nutritionist credential, prominent safety guardrails, plain-English dosing on the label, and consistent availability at his regular store.
                                </p>
                                <VerbatimQuote quote="If I can grab it consistently and it feels like a fair working dog tool price, I'll stock it." source="Working dog owner, Riverside County" />
                            </div>
                        </div>
                    </div>
                    <p className="cs-body-text mt-4" style={{ maxWidth: 820 }}>
                        This segmentation did more than describe two buyer types. It gave the client two distinct launch playbooks: different shelf placements, different label hierarchies, different pricing, and different proof requirements, from the same product. That is the strategic value of separating purchase logic, not just demographics.
                    </p>
                </div>
            </div>

            <TwoColSection
                eyebrow="The Pricing Reality"
                bg="alt"
                heading={
                    <>
                        The gut said $4.99. <br />
                        The panel said $3.99, and showed exactly where it breaks.
                    </>
                }
                paragraphs={[
                    "Before the study, the internal hypothesis was a premium $4.99 price, aligned with premium pet health products already on specialty shelves. The panel rejected it. Not because the product doesn't deserve the price, but because the believability gap is still open.",
                    "$3.99 is the optimal premium specialty price: $1.33 per serving across three servings. That is already a credible value story next to the parent brand's own human hydration product. $3.49 is the farm and feed entry price for the working-dog segment: practical, tool-like, consistent with how he shops, not a discount.",
                    "$4.49 is the upper limit at launch; reserve it for future SKUs. $4.99 is confirmed as a psychological ceiling that triggers reconsideration across both segments. Every dollar above $3.99 at launch requires more proof, not less, and that proof stack is not yet in place.",
                ]}
                aside={
                    <BarList
                        title="Price architecture: SoCal launch"
                        rows={[
                            { label: "$3.49: farm/feed intro price", value: "Recommended", pct: 70, tone: "accent" },
                            { label: "$3.99: base price, premium specialty", value: "Optimal launch price", pct: 80, tone: "accent" },
                            { label: "$4.49: upper limit at launch", value: "Do not use at launch", pct: 45, tone: "muted" },
                            { label: "$4.99: psychological ceiling confirmed", value: "Avoid", pct: 20, tone: "muted" },
                        ]}
                    />
                }
            />

            <div className="bg-neutral-0 pt-120 pb-120">
                <div className="container-2200 px-lg-5 px-3">
                    <p className="cs-eyebrow text-uppercase mb-4">The Proof Stack</p>
                    <h2 className="cs-section__heading mb-32" style={{ maxWidth: 760 }}>
                        Five things buyers called prerequisites. Not preferences.
                    </h2>
                    <p className="cs-body-text mb-5" style={{ maxWidth: 740 }}>
                        Both modeled buyer segments independently identified the same five proof requirements. Not nice-to-haves. Not differentiators. The things they needed before they would put ElectroDog&reg; in their cart.
                    </p>
                    <InfoBoxes
                        layout="row"
                        boxes={[
                            { label: "01", title: "Named veterinary nutritionist credential", body: "Buyers need a verifiable name, not a badge. A named credential on the label is the fastest single believability action available before launch." },
                            { label: "02", title: "Per-serving electrolyte amounts on label", body: "Currently listed per container only. Buyers need per-serving transparency; listing per container only creates the impression of obfuscation, not transparency." },
                            { label: "03", title: "A specific use occasion trigger on front of pack", body: "Buyers do not know when to use this product without guidance. A clear use occasion converts it from a general wellness item into a situational tool." },
                            { label: "04", title: "Safety guardrails in prominent placement", body: "Maximum servings per day, no caffeine, no added sugar. These are not liability footnotes: they are purchase enablers for the practical buyer." },
                            { label: "05", title: "Third-party testing and a verification code", body: "A code linking to third-party testing results converts skeptics who will not be moved by label claims alone, and turns a first purchase into a repeat one." },
                        ]}
                    />
                </div>
            </div>

            <TwoColSection
                eyebrow="Launch Sequence"
                bg="dark"
                heading={
                    <>
                        Three channels. One sequence. <br />
                        One that must come first.
                    </>
                }
                paragraphs={[
                    "Not all channels were created equal for this launch. The study scored three active channels and one hypothetical channel across segment fit, proof stack compatibility, SKU velocity expectations, and brand credibility risk. The sequence matters as much as the selection.",
                    "National mass retail via the parent brand's existing distribution is the wrong first move, not permanently, but for this moment. Credibility is built on curated shelves, not scaled ones.",
                ]}
                aside={
                    <>
                        <BarList
                            title="Launch channel fit scores"
                            rows={[
                                { label: "West LA / Santa Monica specialty", value: "9.2 / 10", pct: 92, tone: "accent" },
                                { label: "Regional pet specialty retail (SoCal)", value: "8.8 / 10", pct: 88, tone: "accent" },
                                { label: "Farm & feed retail", value: "7.9 / 10", pct: 79, tone: "neutral" },
                                { label: "National mass distribution", value: "Too early", pct: 42, tone: "muted" },
                            ]}
                        />
                        <div className="d-flex flex-column gap-3 mt-4">
                            <div className="cs-box">
                                <div className="cs-box__label text-uppercase">8-Week Pilot Budget</div>
                                <h3 className="cs-box__title">$120K-$180K for a meaningful SoCal pilot.</h3>
                                <p className="cs-box__body mb-0">Below this threshold is a packaging test, not a market test. Underfunded pilots produce inconclusive data.</p>
                            </div>
                            <div className="cs-box">
                                <div className="cs-box__label text-uppercase">The Beachhead Case</div>
                                <h3 className="cs-box__title">79.4% California Need Fit. SoCal buyers are 3x more ready.</h3>
                                <p className="cs-box__body mb-0">The beachhead is not a constraint; it is an advantage. Prove it here before scaling everywhere.</p>
                            </div>
                        </div>
                    </>
                }
            />

            <TwoColSection
                eyebrow="Content Studio"
                bg="dark"
                heading={
                    <>
                        Study findings. Converted into the documents <br />
                        you actually need.
                    </>
                }
                paragraphs={[
                    "The same federal dataset that produced the segment findings also powers the Content Studio. Study outputs are converted into retailer pitch briefs, segment messaging frameworks, and proof stack documents, deliverable-ready, not directional summaries.",
                    "Every document generated in Content Studio traces to the same federal data sources as the study itself. When a retail buyer asks where the numbers came from, the answer is a citation, not a methodology footnote.",
                ]}
                aside={
                    <ContentStudioPreview
                        title="Fisga Content Studio: Retailer Outreach Brief"
                        docType="Retailer outreach brief"
                        docTitle="Why the premium pet shelf needs a credential it can sell, and what ElectroDog&reg; brings to the conversation."
                        docBody={"The buyer we are both after already spends on premium pet health. They read labels. They research. What they don't have is a ready-to-drink rehydration option with transparent electrolyte numbers and a named credential behind it.\n\n92.2% of buyers in this study found the concept immediately appealing. 94.5% understood it without explanation. The gap is not demand: it is credibility at shelf. ElectroDog® provides the product. Your shelf provides the curation signal that closes the sale."}
                        tags={["Grounded in federal data", "n=2,000 profiles", "SoCal beachhead", "Fisga CPG Study - April 2026"]}
                    />
                }
            />

            <AnswerBand
                heading={
                    <>
                        Premium specialty first. SoCal beachhead. <br />
                        Core price at $3.99. <br />
                        The proof stack is not optional. It is the launch.
                    </>
                }
                paragraphs={[
                    "The study answered the question Vedra Animal Health came in with. But the most important finding was not a number: it was a condition. The believability gap is not a barrier to this product's success. It is a checklist. Close it before the first account conversation, and the launch has a real foundation.",
                    "National mass distribution via the parent brand is the wrong first move, not permanently, but for this moment. Credibility is built on curated shelves, not scaled ones. The scale opportunity is still there. It just needs to come second.",
                ]}
                verdicts={[
                    { label: "Channel Decision", title: "Specialty and farm/feed before mass: high confidence.", body: "West LA and Santa Monica specialty accounts first, farm and feed retail in parallel for the working-dog segment. National mass retail only after the proof stack is established and the first 90-day sell-through data is in hand." },
                    { label: "Pricing Decision", title: "$3.99 premium / $3.49 farm-feed. Reserve $4.49+ for future SKUs.", body: "The believability gap means every dollar above $3.99 at launch needs more proof, not less. $4.49 and above require a named vet credential to already be established before they can hold." },
                    { label: "The Proof Stack", title: "Five non-negotiables before any account outreach.", body: "Named vet. Per-serving label. Use occasion trigger. Safety guardrails. Verification code. These are purchase conditions identified by both modeled buyer segments independently." },
                    { label: "8-Week Pilot", title: "25 SoCal accounts. 500+ qualified samples. Dog parks and beaches.", body: "The first 500 samples are the campaign: a real recovery witnessed in public, and the owner who saw it becomes a word-of-mouth advocate. Expand only when the economics confirm the model." },
                ]}
            />

            <MoreStudies
                prev={{ href: "/case-studies/concept-testing-nhmu-traveling-exhibition", tag: "Concept Testing · Cultural Institution", title: "Meridian Science Center's marquee exhibition pick" }}
                next={{ href: "/case-studies/concept-testing-card-dial-rewards", tag: "Concept Testing · Fintech", title: "Card Dial's trust gap" }}
            />
        </Layout>
    );
}
