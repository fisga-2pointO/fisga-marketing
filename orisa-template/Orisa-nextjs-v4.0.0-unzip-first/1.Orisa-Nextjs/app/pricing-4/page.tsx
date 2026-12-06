import type { Metadata } from "next";
import Layout from "@/components/layout/Layout";

import Section1 from "@/components/sections/pricing-4/Section1";
import Section2 from "@/components/sections/pricing-4/Section2";

export const metadata: Metadata = {
    title: "Pricing 04 - Orisa Creative Agency & Portfolio Next.js Template",
};

export default function Pricing_4() {
    return (
        <>
            <Layout headerStyle={2} footerStyle={2}>
                <Section1 />
                <Section2 />
            </Layout>
        </>
    );
}
