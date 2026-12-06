import type { Metadata } from "next";
import Layout from "@/components/layout/Layout";

import ServicesDetails5Effect from "@/components/effects/ServicesDetails5Effect";
import Section1 from "@/components/sections/services-details-5/Section1";
import Section2 from "@/components/sections/services-details-5/Section2";
import Section3 from "@/components/sections/services-details-5/Section3";
import Section4 from "@/components/sections/services-details-5/Section4";
import Section5 from "@/components/sections/services-details-5/Section5";

export const metadata: Metadata = {
    title: "Services Details 05 - Orisa Creative Agency & Portfolio Next.js Template",
};

export default function Services_Details_5() {
    return (
        <>
            <Layout headerStyle={2} footerStyle={2} mainClass="bg-neutral-0 sd5-page">
                <Section1 />
                <Section2 />
                <Section3 />
                <Section4 />
                <Section5 />
                <ServicesDetails5Effect />
            </Layout>
        </>
    );
}
