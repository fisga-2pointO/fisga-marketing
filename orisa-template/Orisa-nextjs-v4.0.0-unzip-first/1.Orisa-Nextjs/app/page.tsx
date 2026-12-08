import Layout from "@/components/layout/Layout";

import Section1 from "@/components/sections/index-7/Section1";
import Section2 from "@/components/sections/index-7/Section2";
import Section3 from "@/components/sections/index-7/Section3";
import Section4 from "@/components/sections/index-7/Section4";
import Section5 from "@/components/sections/index-7/Section5";
import Section6 from "@/components/sections/index-7/Section6";
import DecisionOutlook from "@/components/sections/index-7/DecisionOutlook";
import Section7 from "@/components/sections/index-7/Section7";
import Section8 from "@/components/sections/index-7/Section8";
import Section9 from "@/components/sections/index-7/Section9";
import Section10 from "@/components/sections/index-7/Section10";
import Section11 from "@/components/sections/index-7/Section11";

export const metadata = {
    alternates: {
        canonical: "https://www.fisga.co/",
        languages: {
            en: "https://www.fisga.co/",
            es: "https://www.fisga.co/es",
        },
    },
};

export default function Home() {
    return (
        <>
            <Layout headerStyle={7} footerStyle={7} headerProps={{ forceLogo: "dark" }} locale="en" altHref="/es">
                <Section1 />
                <Section2 />
                <Section6 />
                <DecisionOutlook />
                <Section4 />
                <Section10 />
                <Section5 />
                <Section3 />
                <Section7 />
                <Section8 />
                <Section9 />
                <Section11 />
            </Layout>
        </>
    );
}
