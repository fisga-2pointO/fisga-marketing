import type { Metadata } from "next";
import Layout from "@/components/layout/Layout";

import ServicesDetails3Effect from "@/components/effects/ServicesDetails3Effect";
import Section1 from "@/components/sections/services-details-3/Section1";
import Section2 from "@/components/sections/services-details-3/Section2";
import Section3 from "@/components/sections/services-details-3/Section3";
import Section4 from "@/components/sections/services-details-3/Section4";
import Section5 from "@/components/sections/services-details-3/Section5";

export const metadata: Metadata = {
    title: "Services Details 03 - Orisa Creative Agency & Portfolio Next.js Template",
};

export default function Services_Details_3() {
    return (
        <>
            <Layout headerStyle={1} footerStyle={2} mainClass="bg-neutral-0 sd3-page">
                <Section1 />
                <Section2 />
                <Section3 />
                <Section4 />
                <Section5 />
                <ServicesDetails3Effect />
            </Layout>
        </>
    );
}
