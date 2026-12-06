import type { Metadata } from "next";
import Layout from "@/components/layout/Layout";

import ServicesDetails2Effect from "@/components/effects/ServicesDetails2Effect";
import Section1 from "@/components/sections/services-details-2/Section1";
import Section2 from "@/components/sections/services-details-2/Section2";
import Section3 from "@/components/sections/services-details-2/Section3";
import Section4 from "@/components/sections/services-details-2/Section4";
import Section5 from "@/components/sections/services-details-2/Section5";
import Section6 from "@/components/sections/services-details-2/Section6";

export const metadata: Metadata = {
    title: "Services Details 02 - Orisa Creative Agency & Portfolio Next.js Template",
};

export default function Services_Details_2() {
    return (
        <>
            <Layout headerStyle={1} footerStyle={2} mainClass="bg-neutral-0 sd2-page">
                <Section1 />
                <Section2 />
                <Section3 />
                <Section4 />
                <Section5 />
                <Section6 />
                <ServicesDetails2Effect />
            </Layout>
        </>
    );
}
