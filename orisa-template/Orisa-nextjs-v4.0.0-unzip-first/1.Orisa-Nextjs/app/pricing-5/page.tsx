import type { Metadata } from "next";
import Layout from "@/components/layout/Layout";

import Section1 from "@/components/sections/pricing-5/Section1";
import Section2 from "@/components/sections/pricing-5/Section2";

export const metadata: Metadata = {
    title: "Pricing 05 - Orisa Creative Agency & Portfolio Next.js Template",
};

export default function Pricing_5() {
    return (
        <>
            <Layout headerStyle={1} footerStyle={2} mainClass="">
                <Section1 />
                <Section2 />
            </Layout>
        </>
    );
}
