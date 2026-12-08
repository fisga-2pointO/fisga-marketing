import Image from "next/image";
import Link from "next/link";

const SOCIAL_ARROW = (
    <svg xmlns="http://www.w3.org/2000/svg" width="9" height="10" viewBox="0 0 9 10" fill="none">
        <path d="M5.62494 9.99994L0.562517 10L0.5625 8.75003L4.49994 8.74996L4.5 2.39273L2.27828 4.86124L1.48278 3.97739L5.0625 0L8.64225 3.97739L7.84676 4.86124L5.625 2.3927L5.62494 9.99994Z" fill="currentColor" />
    </svg>
);

export default function Footer2() {
    return (
        <footer className="footer-fixed-bottom bg-neutral-950 changeless">
            <div className="at-footer-area mp-footer-style mp-footer-style-2 pt-120 pb-0">
                <div className="container">
                    <div className="row g-5 pb-md-5 pb-2">
                        <div className="col-lg-4">
                            <div className="d-flex flex-wrap align-items-start gap-5">
                                <div className="at-header-logo">
                                    <Link href="/">
                                        <Image
                                            src="/assets/imgs/template/logo/fisga-logo-white-dot.png"
                                            alt="Fisga"
                                            width={1384}
                                            height={471}
                                            style={{ width: "120px", height: "auto" }}
                                        />
                                    </Link>
                                </div>
                                <div className="d-flex flex-column gap-3">
                                    <h6 className="text-white mb-2">
                                        <a href="mailto:hello@fisga.co" className="text-white text-decoration-none">hello@fisga.co</a>
                                    </h6>
                                    <h6 className="text-white mb-0">Salt Lake City, Utah</h6>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 mx-auto">
                            <div className="at-footer-widget alt-footer-link-item-wrap row">
                                <div className="alt-footer-link-item col-6">
                                    <ul>
                                        <li className="mb-15"><Link href="/">Home</Link></li>
                                        <li className="mb-15"><Link href="/learn">Learn</Link></li>
                                        <li className="mb-15"><Link href="/case-studies">Case Studies</Link></li>
                                        <li className="mb-15"><Link href="/faq">FAQ</Link></li>
                                        <li className="mb-15"><Link href="/contact">Contact</Link></li>
                                    </ul>
                                </div>
                                <div className="alt-footer-link-item col-6">
                                    <ul>
                                        <li className="mb-15"><Link href="/methodology">Methodology</Link></li>
                                        <li className="mb-15"><Link href="/privacy-policy">Privacy Policy</Link></li>
                                        <li className="mb-15"><Link href="/terms-of-service">Terms of Service</Link></li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 flex-column justify-content-lg-end d-none d-md-flex">
                            <p className="footer-2-follow-label text-white opacity-50 text-uppercase small mb-3">Follow Us</p>
                            <div className="at-footer-widget at-footer-link">
                                <div className="at-hero-social">
                                    <a href="https://www.linkedin.com/company/fisga-ai-insights/" target="_blank" rel="noopener">LinkedIn {SOCIAL_ARROW}</a>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="footer-2-border pt-40 pb-40">
                        <div className="row align-items-end g-4">
                            <div className="col-lg-10 col-md-8">
                                <span className="at-footer-copyright">Fisga &copy; 2026</span>
                                <div className="at-title-anim overflow-hidden">
                                    <h2 className="footer-2-connect-title text-white mb-0 at-title-text text-scale-anim">Let&apos;s Connect</h2>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
