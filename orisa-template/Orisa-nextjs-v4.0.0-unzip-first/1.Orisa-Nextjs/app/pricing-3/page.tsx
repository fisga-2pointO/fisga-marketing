import type { Metadata } from "next";
import Layout from "@/components/layout/Layout";

import Section1 from "@/components/sections/pricing-3/Section1";
import Section2 from "@/components/sections/pricing-3/Section2";

export const metadata: Metadata = {
    title: "Pricing 03 - Orisa Creative Agency & Portfolio Next.js Template",
};

export default function Pricing_3() {
    return (
        <>
            <Layout headerStyle={2} footerStyle={2}>
                <Section1 />
                <Section2 />
            </Layout>
        </>
    );
}
