import type { Metadata } from "next";
import Layout from "@/components/layout/Layout";

import Section1 from "@/components/sections/about-5/Section1";
import Section2 from "@/components/sections/about-5/Section2";
import Section4 from "@/components/sections/about-5/Section4";
import Section5 from "@/components/sections/about-5/Section5";
import Section6 from "@/components/sections/about-5/Section6";

export const metadata: Metadata = {
    title: "About 05 - Orisa Creative Agency & Portfolio Next.js Template",
};

export default function About_5() {
    return (
        <>
            <Layout headerStyle={1} footerStyle={2}>
                <Section1 />
                <Section2 />
                <Section4 />
                <Section5 />
                <Section6 />
            </Layout>
        </>
    );
}
