"use client";

/* STATUS: mirrors app/early-access/page.tsx. The real early-access page
   (hero, knowledge-graph sections, form) is being redesigned and is not
   ready to go live. This route redirects to /es/contact in the meantime so
   a direct visit doesn't land on unfinished work. */

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function EarlyAccessPage() {
    const router = useRouter();

    useEffect(() => {
        router.replace("/es/contact");
    }, [router]);

    return (
        <>
            <link rel="canonical" href="https://www.fisga.co/es/contact" />
            <p style={{ padding: 60, textAlign: "center" }}>
                Redirigiendo a <Link href="/es/contact">Contacto</Link>&hellip;
            </p>
        </>
    );
}
