import Layout from "@/components/layout/Layout";

import Section1 from "@/components/sections/index-7/es/Section1";
import Section2 from "@/components/sections/index-7/es/Section2";
import Section3 from "@/components/sections/index-7/es/Section3";
import Section4 from "@/components/sections/index-7/es/Section4";
import Section5 from "@/components/sections/index-7/es/Section5";
import Section6 from "@/components/sections/index-7/es/Section6";
import DecisionOutlook from "@/components/sections/index-7/es/DecisionOutlook";
import Section7 from "@/components/sections/index-7/es/Section7";
import Section8 from "@/components/sections/index-7/es/Section8";
import Section9 from "@/components/sections/index-7/es/Section9";
import Section10 from "@/components/sections/index-7/es/Section10";
import Section11 from "@/components/sections/index-7/es/Section11";

export const metadata = {
    title: "Fisga: Precio, Posicionamiento e Investigación de Mercado en Minutos",
    description: "Inteligencia de decisión para marcas de consumo masivo, basada en datos federales.",
    alternates: {
        canonical: "https://www.fisga.co/es",
        languages: {
            en: "https://www.fisga.co/",
            es: "https://www.fisga.co/es",
        },
    },
};

export default function Home() {
    return (
        <>
            <Layout headerStyle={7} footerStyle={7} headerProps={{ forceLogo: "dark" }} locale="es" altHref="/">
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
