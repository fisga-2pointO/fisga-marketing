import type { Metadata } from "next";
import Layout from "@/components/layout/Layout";

import Team2Effect from "@/components/effects/Team2Effect";
import Section1 from "@/components/sections/team-2/Section1";
import Section2 from "@/components/sections/team-2/Section2";
import Section3 from "@/components/sections/team-2/Section3";
import Section4 from "@/components/sections/team-2/Section4";

export const metadata: Metadata = {
    title: "Team 02 - Orisa Creative Agency & Portfolio Next.js Template",
};

export default function Team_2() {
    return (
        <>
            <Layout headerStyle={2} footerStyle={2} mainClass="bg-neutral-0 team2-page">
                <Section1 />
                <Section2 />
                <Section3 />
                <Section4 />
                <Team2Effect />
            </Layout>
        </>
    );
}
