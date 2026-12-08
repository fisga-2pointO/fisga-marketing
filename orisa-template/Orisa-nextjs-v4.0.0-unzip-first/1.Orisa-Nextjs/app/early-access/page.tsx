"use client";

/* STATUS: the real early-access page (hero, knowledge-graph sections, form)
   is being redesigned and is not ready to go live. This route redirects to
   /contact in the meantime so a direct visit doesn't land on unfinished
   work. The previous page content is recoverable from git history. */

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function EarlyAccessPage() {
    const router = useRouter();

    useEffect(() => {
        router.replace("/contact");
    }, [router]);

    return (
        <>
            <link rel="canonical" href="https://www.fisga.co/contact" />
            <p style={{ padding: 60, textAlign: "center" }}>
                Redirecting to <Link href="/contact">Contact</Link>&hellip;
            </p>
        </>
    );
}
