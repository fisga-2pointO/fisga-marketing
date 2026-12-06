import type { Metadata } from "next";
import Layout from "@/components/layout/Layout";

import About4Effect from "@/components/effects/About4Effect";
import Section1 from "@/components/sections/about-4/Section1";
import Section2 from "@/components/sections/about-4/Section2";
import Section3 from "@/components/sections/about-4/Section3";
import Section4 from "@/components/sections/about-4/Section4";
import Section5 from "@/components/sections/about-4/Section5";
import Section6 from "@/components/sections/about-4/Section6";

export const metadata: Metadata = {
    title: "About 04 - Orisa Creative Agency & Portfolio Next.js Template",
};

export default function About_4() {
    return (
        <>
            <Layout headerStyle={2} footerStyle={2}>
                <Section1 />
                <Section2 />
                <Section3 />
                <Section4 />
                <Section5 />
                <Section6 />
                <About4Effect />
            </Layout>
        </>
    );
}
