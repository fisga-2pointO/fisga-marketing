"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

// This site is a static export (no server to render per request), so the
// random pick happens client-side on mount instead: a different category
// image per page load, with no further cycling while the page stays open.
// objectPosition is tuned per photo so the product stays visible with the
// hero's tall crop (each source photo frames its product differently).
const HERO_IMAGES = [
    { src: "/assets/imgs/pages/home-7/hero-variants/charge-cans.webp", alt: "Floating energy drink cans", width: 1376, height: 768, objectPosition: "25% center" },
    { src: "/assets/imgs/pages/home-7/hero-variants/snowboard.webp", alt: "Floating snowboard", width: 1376, height: 768, objectPosition: "15% center" },
    { src: "/assets/imgs/pages/home-7/hero-variants/suitcase.webp", alt: "Floating color-blocked suitcase", width: 1376, height: 768, objectPosition: "40% center" },
];

export default function HeroImageRotator() {
    const [image, setImage] = useState(HERO_IMAGES[0]);

    useEffect(() => {
        setImage(HERO_IMAGES[Math.floor(Math.random() * HERO_IMAGES.length)]);
    }, []);

    return (
        <Image
            className="sec-1-home-7__img"
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            style={{ objectPosition: image.objectPosition }}
            priority
            fetchPriority="high"
        />
    );
}
