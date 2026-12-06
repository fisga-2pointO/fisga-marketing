import type { Metadata } from "next";
import Layout from "@/components/layout/Layout";

import PricePlanProvider from "@/components/sections/pricing-2/PricePlanContext";
import Section1 from "@/components/sections/pricing-2/Section1";
import Section2 from "@/components/sections/pricing-2/Section2";
import Section3 from "@/components/sections/pricing-2/Section3";
import Section4 from "@/components/sections/pricing-2/Section4";

export const metadata: Metadata = {
    title: "Pricing 02 - Orisa Creative Agency & Portfolio Next.js Template",
};

export default function Pricing_2() {
    return (
        <>
            <Layout headerStyle={2} footerStyle={2}>
                <PricePlanProvider>
                    <Section1 />
                    <Section2 />
                </PricePlanProvider>
                <Section3 />
                <Section4 />
            </Layout>
        </>
    );
}
