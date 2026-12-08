import Image from "next/image";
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
        canonical: "https://www.fisga.co/case-studies/concept-testing-cookie-launch-denver-boise",
        languages: {
            en: "https://www.fisga.co/case-studies/concept-testing-cookie-launch-denver-boise",
            es: "https://www.fisga.co/es/case-studies/concept-testing-cookie-launch-denver-boise",
        },
    },
};

export default function CookieLaunchCaseStudy() {
    return (
        <Layout headerStyle={7} footerStyle={7} headerProps={{ forceLogo: "white" }} locale="en" altHref="/es/case-studies/concept-testing-cookie-launch-denver-boise" breadcrumbs={caseStudyBreadcrumbs("en", "/case-studies/concept-testing-cookie-launch-denver-boise")}>
            <CaseStudyHero
                category="Concept Testing &middot; Packaged Food"
                date="October 19, 2026"
                headline={
                    <>
                        Two cookie ideas. <br />
                        One the room loved. One shoppers paid for.
                    </>
                }
                dek="Fisga tested two cookie concepts with the same shoppers in Denver and Boise to decide where the launch budget goes first: a 30-minute delivery box, or a grocery-shelf protein pack."
                image={{
                    src: "/assets/imgs/pages/case-studies/cookie-launch-denver-boise/hero.jpg",
                    alt: "A grocery pack of cookies and a cookie delivery box on a kitchen counter",
                    width: 1344,
                    height: 768,
                }}
            />

            <SummaryBar
                date="October 19, 2026"
                category="Concept Testing &middot; Packaged Food"
                text="Fisga tested two cookie ideas with the same shoppers in Denver and Boise. Warm cookies delivered in 30 minutes felt the most new, but only about 1 in 3 profiles said they would buy them. A grocery pack of protein cookies won 72% (likely range: 64% to 79%) to 28%, and roughly 9 in 10 said it was worth the price. The recommendation: launch the grocery pack first, and lead with taste before nutrition."
            />

            <TwoColSection
                eyebrow="The Two Ideas"
                bg="alt"
                heading="Two cookie ideas, tested with the same shoppers."
                paragraphs={[
                    "In most meetings, the exciting idea wins. It is easier to pitch and more fun to talk about. Fisga wanted to know which idea shoppers would actually pay for.",
                    "So the same group of profiles in Denver and Boise saw both ideas. The panel was asked which one they would pick, whether they would buy it, and whether it was worth the price.",
                ]}
                aside={
                    <InfoBoxes
                        boxes={[
                            {
                                label: "The Decision",
                                title: "Which cookie should launch first: the delivery box or the grocery pack?",
                                body: "This decides where the launch budget goes first: building a delivery business, or getting a product onto grocery shelves.",
                            },
                            {
                                label: "What Was at Stake",
                                title: "Spending the launch budget on an idea people like but won't pay for.",
                                body: "An idea can feel new and still not sell. Finding that out after launch is expensive.",
                            },
                        ]}
                    />
                }
            />

            <div className="bg-neutral-0 pt-120 pb-120">
                <div className="container-2200 px-lg-5 px-3">
                    <p className="cs-eyebrow text-uppercase mb-4">The Concepts</p>
                    <ConceptPhotos
                        items={[
                            { src: "/assets/imgs/pages/case-studies/cookie-launch-denver-boise/warm-box.jpg", alt: "Warm Box: cookies delivered in a box", width: 1184, height: 864, label: "Idea A · Warm Box" },
                            { src: "/assets/imgs/pages/case-studies/cookie-launch-denver-boise/better-batch.jpg", alt: "Better Batch: protein cookies in a grocery pack", width: 1184, height: 864, label: "Idea B · Better Batch" },
                        ]}
                    />
                    <InfoBoxes
                        layout="row"
                        boxes={[
                            { label: "Idea A · Warm Box", title: "Warm cookies delivered to your door in 30 minutes.", body: "Four cookies for $18." },
                            { label: "Idea B · Better Batch", title: "Soft baked protein cookies, sold at the grocery store.", body: "Six cookies with 10g of protein and 6g of sugar, for $7.99." },
                        ]}
                    />
                </div>
            </div>

            <div className="bg-neutral-50 pt-120 pb-100">
                <div className="container-2200 px-lg-5 px-3">
                    <p className="cs-eyebrow text-uppercase mb-4">How Fisga Worked</p>
                    <ProcessSteps
                        steps={[
                            { num: "01", name: "The brief", detail: "Figgy asked about the decision, the two concepts, and who they were for in a short conversation. That became the study brief." },
                            { num: "02", name: "Building the profiles", detail: "Fisga built 139 profiles from federal data about Denver and Boise: who lives there, what they earn, and how they spend." },
                            { num: "03", name: "Scoring both ideas", detail: "Each profile saw both concepts. Every result is calculated and shown with a range, so you can see how confident it is." },
                            { num: "04", name: "The results", detail: "Results came back in minutes: a one-page summary and a full report." },
                        ]}
                    />
                </div>
            </div>

            <TwoColSection
                eyebrow="Simply Minutes"
                bg="light"
                heading="Simply minutes, built on federal data."
                paragraphs={[
                    "The study took minutes because the data was already loaded, and the modeling starts the moment the brief is confirmed. Work that used to take weeks of surveys and analysis was ready before the meeting ended.",
                    "Each city in this study was built from federal data about who lives there, what they earn, and how they spend. Every number on this page was calculated, and each one comes with a likely range.",
                ]}
                aside={
                    <div className="cs-box">
                        <div className="cs-box__label text-uppercase">Where the numbers come from</div>
                        <h3 className="cs-box__title">Built on federal data.</h3>
                        <p className="cs-box__body mb-3">
                            Fisga&apos;s consumer intelligence is grounded in federal data, not guessing. Every insight traces to a dataset, and every number carries a likely range.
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
                        People liked the delivery box. <br />
                        They picked the grocery pack.
                    </>
                }
                paragraphs={[
                    "The result was clear: 72% chose Better Batch, the grocery pack, with a likely range of 64% to 79%. Nobody chose neither.",
                    "The delivery box felt the most new. Almost 9 in 10 said it was different from anything else out there. But only about 1 in 3 said they would buy it, and only about 1 in 3 thought $18 for four cookies was worth it.",
                    "The grocery pack did much better. About 62% said they would buy it, and roughly 9 in 10 said $7.99 for six was worth it.",
                ]}
                aside={
                    <InfoBoxes
                        layout="row"
                        boxes={[
                            { label: "Chose Better Batch", title: "72%", body: "The grocery pack won by 44 points. Likely range: 64% to 79%." },
                            { label: "Would Buy Better Batch", title: "62%", body: "Almost double the delivery box, which landed at 33%." },
                            { label: "Worth the Price", title: "90%", body: "For $7.99 and six cookies. The delivery box scored 33%." },
                        ]}
                    />
                }
            />

            <TwoColSection
                eyebrow="How They Scored"
                bg="light"
                heading="The delivery box only won on feeling new."
                paragraphs={[
                    "Each profile rated both ideas on the same questions. The delivery box only came out ahead on feeling different from what's already out there; Better Batch led on everything that actually drives a sale: would-buy intent, worth-the-price, appeal, and believability.",
                    "What sold Better Batch was its nutrition profile: 10g of protein and 6g of sugar. About 54% of profiles picked that as the best part of the idea; the least popular detail was the oat flour, at about 25%.",
                ]}
                aside={
                    <BarList
                        title="How each idea scored (buy intent &amp; price)"
                        rows={[
                            { label: "Better Batch · would buy", value: "62% (53-70)", pct: 62, tone: "accent" },
                            { label: "Warm Box · would buy", value: "33% (25-40)", pct: 33, tone: "muted" },
                            { label: "Better Batch · worth the price", value: "90% (85-94)", pct: 90, tone: "accent" },
                            { label: "Warm Box · worth the price", value: "33% (25-41)", pct: 33, tone: "muted" },
                        ]}
                    />
                }
            />

            <TwoColSection
                eyebrow="The Risk"
                bg="alt"
                heading="The biggest risk is taste."
                paragraphs={[
                    "Better Batch won on nutrition and price. But a lot of people expect protein cookies to taste worse. Profiles wanted proof that this one still tastes like a real cookie.",
                    "So the launch should lead with taste, then nutrition. Free samples and a clear taste promise on the pack will do more than another health claim.",
                ]}
                aside={
                    <>
                        <div className="cs-photo cs-photo--11">
                            <Image
                                className="cs-photo__img"
                                src="/assets/imgs/pages/case-studies/cookie-launch-denver-boise/taste.jpg"
                                alt="A soft baked cookie broken in half"
                                width={864}
                                height={864}
                            />
                        </div>
                        <div className="cs-box">
                            <div className="cs-box__label text-uppercase">Must Prove</div>
                            <h3 className="cs-box__title">Still tastes like a real cookie.</h3>
                            <p className="cs-box__body mb-0">
                                Free samples and a clear taste promise on the pack will do more to overcome the protein-cookie taste assumption than another health claim.
                            </p>
                        </div>
                    </>
                }
            />

            <AnswerBand
                heading={
                    <>
                        Launch the grocery pack first. <br />
                        Lead with taste, then nutrition.
                    </>
                }
                paragraphs={[
                    "The delivery box was the most exciting idea in the room. The grocery pack is the one shoppers actually chose. Launch Better Batch first; the delivery box can follow later, once the brand has an audience.",
                    "The next question is price. Roughly 9 in 10 profiles said $7.99 was worth it, which leaves room for a dedicated pricing study to test how much further that number can move before launch.",
                ]}
                verdicts={[
                    { label: "Launch", title: "Better Batch first.", body: "72% chose it (likely range: 64-79%), 62% would buy it, and roughly 9 in 10 said it was worth the price." },
                    { label: "Message", title: "Taste first, nutrition second.", body: "Protein and low sugar sold the idea. Taste is the claim that still needs proof." },
                    { label: "Wait", title: "Hold the delivery box.", body: "It felt the most new, but only about 1 in 3 would buy it at $18 for four cookies." },
                    { label: "Next Study", title: "Test the price.", body: "See how far above $7.99 the price can go before launch." },
                ]}
            />

            <MoreStudies
                prev={{ href: "/case-studies/concept-testing-card-dial-rewards", tag: "Concept Testing · Fintech", title: "Card Dial's trust gap" }}
                next={{ href: "/case-studies/concept-testing-telehealth-membership-houston-nashville", tag: "Concept Testing · Health Membership", title: "The single-pay telehealth plan" }}
            />
        </Layout>
    );
}
