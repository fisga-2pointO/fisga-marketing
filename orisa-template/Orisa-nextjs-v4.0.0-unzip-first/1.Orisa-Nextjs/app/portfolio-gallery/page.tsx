import type { Metadata } from "next";
import Layout from "@/components/layout/Layout";

import Section1 from "@/components/sections/portfolio-gallery/Section1";
import Section2 from "@/components/sections/portfolio-gallery/Section2";
import HorizontalScrollGalleryEffect from "@/components/effects/HorizontalScrollGalleryEffect";

export const metadata: Metadata = {
    title: "Portfolio Gallery - Orisa Creative Agency & Portfolio Next.js Template",
};

export default function Portfolio_Gallery() {
    return (
        <>
            <Layout headerStyle={2} footerStyle={2} mainClass="">
                <Section1 />
                <Section2 />
                <HorizontalScrollGalleryEffect />
            </Layout>
        </>
    );
}
