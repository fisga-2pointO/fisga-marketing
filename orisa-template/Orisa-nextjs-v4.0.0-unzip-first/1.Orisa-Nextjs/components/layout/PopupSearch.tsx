import Link from "next/link";

const QUICK_LINKS = [
    { label: "Case Studies", href: "/case-studies" },
    { label: "Learn", href: "/learn" },
    { label: "Methodology", href: "/methodology" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" },
];

interface PopupSearchProps {
    open: boolean;
    onClose: () => void;
}

export default function PopupSearch({ open, onClose }: PopupSearchProps) {
    return (
        <>
            {/* at-search-body-overlay */}
            <div
                className={`at-search-body-overlay ${open ? "active" : ""}`}
                onClick={onClose}
                onKeyDown={(e) => e.key === "Escape" && onClose()}
                role="button"
                tabIndex={0}
                aria-label="Close search"
            />
            {/* at-search-form-toggle */}
            <div className={`at-search-form-toggle ${open ? "active" : ""}`}>
                <div className="container">
                    <div className="row mb-60">
                        <div className="col-lg-12">
                            <div className="at-search-top d-flex justify-content-between align-items-center">
                                <div className="at-header-logo at-search-logo">
                                    <Link href="/">
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img
                                            data-width="30"
                                            src="/assets/imgs/template/logo/fisga-logo-dark-dot.png"
                                            alt="Fisga"
                                            width={2506}
                                            height={852}
                                            loading="lazy"
                                        />
                                    </Link>
                                </div>
                                <button
                                    type="button"
                                    className="at-search-close"
                                    onClick={onClose}
                                    aria-label="Close search"
                                >
                                    <i className="fa-light fa-xmark" />
                                </button>
                            </div>
                        </div>
                    </div>
                    <div className="row justify-content-center">
                        <div className="col-12">
                            <div className="at-categories">
                                <h3 className="at-categories-title">Where would you like to go?</h3>
                                <ul className="at-categories-list">
                                    {QUICK_LINKS.map((link) => (
                                        <li key={link.label}>
                                            <Link href={link.href} className="at-categories-item" onClick={onClose}>
                                                {link.label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
