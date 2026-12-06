import type { Metadata } from "next";
import Layout from "@/components/layout/Layout";

import Services5Effect from "@/components/effects/Services5Effect";
import Section1 from "@/components/sections/services-5/Section1";
import Section2 from "@/components/sections/services-5/Section2";
import Section3 from "@/components/sections/services-5/Section3";
import Section4 from "@/components/sections/services-5/Section4";
import Section5 from "@/components/sections/index-2/Section9";
import Section6 from "@/components/sections/about-3/Section7";

export const metadata: Metadata = {
    title: "Services 05 - Orisa Creative Agency & Portfolio Next.js Template",
};

export default function Services_5() {
    return (
        <>
            <Layout headerStyle={2} footerStyle={2}>
                <Section1 />
                <Section2 />
                <Section3 />
                <Section4 />
                <Section5 />
                <Section6 />
                <Services5Effect />
            </Layout>
        </>
    );
}
