import Image from "next/image";
import Link from "next/link";
import Layout from "@/components/layout/Layout";
import RevealText from "@/components/effects/RevealText";

/* STATUS: template, ported from the live site's placeholder copy.
   The approved bio replaces the "Bio pending approval" block below,
   then robots flips back to index. */

export const metadata = {
    title: "Eduardo Henriques, Founder and CEO of Fisga",
    description: "Eduardo Henriques is the founder and CEO of Fisga, a decision intelligence platform based in Salt Lake City, Utah. Before Fisga he ran Micstura, a strategy and market research practice, for more than fifteen years.",
    robots: { index: false, follow: true },
    alternates: {
        canonical: "https://www.fisga.co/about/ed-henriques",
        languages: { en: "https://www.fisga.co/about/ed-henriques", es: "https://www.fisga.co/es/about/ed-henriques" },
    },
};

const FACTS: Array<[string, string]> = [
    ["Role", "Founder and CEO, Fisga"],
    ["Based in", "Salt Lake City, Utah"],
    ["Before Fisga", "Fifteen-plus years running Micstura, a strategy and market research practice"],
    ["Education", "The University of Alabama"],
    ["Recognition", "2025 inductee, University of Alabama Advertising & Marketing Hall of Fame"],
    ["Community", "Member, AI Collective of Salt Lake City, and the LatinX in AI community"],
];

export default function EdHenriquesPage() {
    return (
        <Layout headerStyle={7} footerStyle={7} headerProps={{ forceLogo: "white" }} locale="en" altHref="/es/about/ed-henriques">
            <div className="cs-hero bg-neutral-950 pt-160 pb-100">
                <div className="container-2200 px-lg-5 px-3">
                    <p className="cs-eyebrow text-uppercase mb-4">About the Founder</p>
                    <h1 className="cs-hero__title mb-0 reveal-text">
                        <RevealText>Eduardo Henriques</RevealText>
                    </h1>
                    <p className="cs-hero__meta mt-30 mb-0">Founder &amp; CEO, Fisga</p>
                </div>
            </div>
            <div className="bg-neutral-0 pt-120 pb-120">
                <div className="container-2200 px-lg-5 px-3">
                    <div className="row g-5">
                        <div className="col-lg-5">
                            <div className="rounded-4 overflow-hidden">
                                <Image
                                    src="/assets/imgs/pages/about/eduardo-henriques.jpg"
                                    alt="Eduardo Henriques"
                                    width={1200}
                                    height={896}
                                    style={{ width: "100%", height: "auto", objectFit: "cover" }}
                                />
                            </div>
                        </div>
                        <div className="col-lg-6 ms-lg-auto">
                            <div className="p-30 mb-40" style={{ background: "var(--at-neutral-50)", borderLeft: "3px solid var(--at-theme-primary)" }}>
                                <p className="fz-font-lg neutral-900 mb-0">
                                    <strong>Bio pending approval:</strong> the approved bio goes here. Draft is with Eduardo for review.
                                </p>
                            </div>

                            <blockquote className="fz-font-2xl fw-400 neutral-900 mb-40" style={{ borderLeft: "3px solid var(--at-theme-primary)", paddingLeft: 24, fontStyle: "italic" }}>
                                &ldquo;The problem isn&rsquo;t the decision. It&rsquo;s not having enough clarity before the commit.&rdquo;
                            </blockquote>

                            <ul className="list-unstyled mb-40">
                                {FACTS.map(([label, value]) => (
                                    <li key={label} className="d-flex gap-3 py-2" style={{ borderBottom: "1px solid var(--at-neutral-100)" }}>
                                        <span className="neutral-500 fz-font-label text-uppercase" style={{ minWidth: 140, flexShrink: 0 }}>{label}</span>
                                        <span className="neutral-900 fz-font-md">{value}</span>
                                    </li>
                                ))}
                            </ul>

                            <Link
                                href="https://www.linkedin.com/in/henriqueseduardo/"
                                target="_blank"
                                rel="noopener noreferrer me"
                                className="at-btn common-black bg-transparent rounded-0 p-0"
                            >
                                <span className="text-uppercase">
                                    <span className="text-1">LinkedIn &nearr;</span>
                                    <span className="text-2">LinkedIn &nearr;</span>
                                </span>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
