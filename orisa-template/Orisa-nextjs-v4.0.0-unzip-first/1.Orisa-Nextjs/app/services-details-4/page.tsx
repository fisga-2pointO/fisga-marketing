import type { Metadata } from "next";
import Layout from "@/components/layout/Layout";

import ServicesDetails4Effect from "@/components/effects/ServicesDetails4Effect";
import Section1 from "@/components/sections/services-details-4/Section1";
import Section2 from "@/components/sections/services-details-4/Section2";
import Section3 from "@/components/sections/services-details-4/Section3";
import Section4 from "@/components/sections/services-details-4/Section4";
import Section5 from "@/components/sections/services-details-4/Section5";

export const metadata: Metadata = {
    title: "Services Details 04 - Orisa Creative Agency & Portfolio Next.js Template",
};

export default function ServicesDetails_4() {
    return (
        <>
            <Layout headerStyle={2} footerStyle={2} mainClass="bg-neutral-0 sd4-page">
                <Section1 />
                <Section2 />
                <Section3 />
                <Section4 />
                <Section5 />
                <ServicesDetails4Effect />
            </Layout>
        </>
    );
}
