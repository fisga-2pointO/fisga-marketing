import Image from "next/image";
import Link from "next/link";
import MainMenu from "@/components/layout/MainMenuServer";
import SideBar from "@/components/layout/SideBarServer";
import HeaderInteractive from "./HeaderInteractive";

export default function Header7({
  forceLogo,
  locale,
  altHref,
}: {
  forceLogo?: "white" | "dark";
  locale?: "en" | "es";
  altHref?: string;
}) {
  return (
    <>
      <header className="header-7">
        <div className="at-header-area at-header-spacing header-transparent">
          <div className="container">
            <div className="row align-items-center" style={{ paddingTop: "44px" }}>
              <div className="col-xl-2 col-6">
                <div className="at-header-logo">
                  <Link href="/" className="d-inline-flex align-items-center gap-2 text-decoration-none">
                    {/* Pages with a solid dark cs-hero band force the white logo;
                        the homepage's product photo overlaps the header (light corner)
                        only at desktop widths, where below 992px it stacks under the
                        header and the header sits on the fixed-dark bg-left panel
                        instead, so that range needs the white logo back.
                        Anything else falls back to swapping with the page theme. */}
                    {forceLogo === "white" && (
                      <Image
                        width={1384}
                        height={471}
                        src="/assets/imgs/template/logo/fisga-logo-white-dot.png"
                        alt="Fisga"
                        className="fisga-logo-dot"
                        priority
                        style={{ width: "148px", height: "auto" }}
                      />
                    )}
                    {forceLogo === "dark" && (
                      <>
                        <Image
                          width={2506}
                          height={852}
                          src="/assets/imgs/template/logo/fisga-logo-dark-dot.png"
                          alt="Fisga"
                          className="fisga-logo-dot fisga-logo-dot--desktop-bp"
                          priority
                          style={{ width: "148px", height: "auto" }}
                        />
                        <Image
                          width={1384}
                          height={471}
                          src="/assets/imgs/template/logo/fisga-logo-white-dot.png"
                          alt="Fisga"
                          className="fisga-logo-dot fisga-logo-dot--mobile-bp"
                          priority
                          style={{ width: "148px", height: "auto" }}
                        />
                      </>
                    )}
                    {!forceLogo && (
                      <>
                        <Image
                          width={2506}
                          height={852}
                          src="/assets/imgs/template/logo/fisga-logo-dark-dot.png"
                          alt="Fisga"
                          className="fisga-logo-dot fisga-logo-dot--light-bg"
                          priority
                          style={{ width: "148px", height: "auto" }}
                        />
                        <Image
                          width={1384}
                          height={471}
                          src="/assets/imgs/template/logo/fisga-logo-white-dot.png"
                          alt="Fisga"
                          className="fisga-logo-dot fisga-logo-dot--dark-bg"
                          priority
                          style={{ width: "148px", height: "auto" }}
                        />
                      </>
                    )}
                  </Link>
                </div>
              </div>
              <div className="col-xl-10 col-6">
                <div className="at-header-right gap-3 d-flex justify-content-end align-items-center">
                  {/* Hidden: stays mounted only as MenuClone's clone source for the
                      offcanvas nav; the sticky MENU pill below is the one visible
                      menu control, so this never gets its own toggle button. */}
                  <div id="header7Nav" className="at-main-menu menu-light d-inline-flex justify-content-center style-1">
                    <nav className="at-mobile-menu-active">
                      <MainMenu locale={locale} altHref={altHref} />
                    </nav>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <button id="header-sticky" className="at-menu-bar hamburger-sticky-menu hamburger-sticky-menu--always" type="button" aria-label={locale === "es" ? "Abrir panel de menú" : "Open menu panel"}>
          <span>{locale === "es" ? "MENÚ" : "MENU"}</span>
          <span className="icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M4 5C4 4.73478 4.10536 4.48043 4.29289 4.29289C4.48043 4.10536 4.73478 4 5 4H9C9.26522 4 9.51957 4.10536 9.70711 4.29289C9.89464 4.48043 10 4.73478 10 5V9C10 9.26522 9.89464 9.51957 9.70711 9.70711C9.51957 9.89464 9.26522 10 9 10H5C4.73478 10 4.48043 9.89464 4.29289 9.70711C4.10536 9.51957 4 9.26522 4 9V5ZM14 5C14 4.73478 14.1054 4.48043 14.2929 4.29289C14.4804 4.10536 14.7348 4 15 4H19C19.2652 4 19.5196 4.10536 19.7071 4.29289C19.8946 4.48043 20 4.73478 20 5V9C20 9.26522 19.8946 9.51957 19.7071 9.70711C19.5196 9.89464 19.2652 10 19 10H15C14.7348 10 14.4804 9.89464 14.2929 9.70711C14.1054 9.51957 14 9.26522 14 9V5ZM4 15C4 14.7348 4.10536 14.4804 4.29289 14.2929C4.48043 14.1054 4.73478 14 5 14H9C9.26522 14 9.51957 14.1054 9.70711 14.2929C9.89464 14.4804 10 14.7348 10 15V19C10 19.2652 9.89464 19.5196 9.70711 19.7071C9.51957 19.8946 9.26522 20 9 20H5C4.73478 20 4.48043 19.8946 4.29289 19.7071C4.10536 19.5196 4 19.2652 4 19V15ZM14 15C14 14.7348 14.1054 14.4804 14.2929 14.2929C14.4804 14.1054 14.7348 14 15 14H19C19.2652 14 19.5196 14.1054 19.7071 14.2929C19.8946 14.4804 20 14.7348 20 15V19C20 19.2652 19.8946 19.5196 19.7071 19.7071C19.5196 19.8946 19.2652 20 19 20H15C14.7348 20 14.4804 19.8946 14.2929 19.7071C14.1054 19.5196 14 19.2652 14 19V15Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </button>
      </header>
      <SideBar locale={locale} />
      <HeaderInteractive />
    </>
  );
}
