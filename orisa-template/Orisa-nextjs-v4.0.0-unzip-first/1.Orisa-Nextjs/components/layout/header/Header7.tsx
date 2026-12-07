import Image from "next/image";
import Link from "next/link";
import MainMenu from "@/components/layout/MainMenuServer";
import SideBar from "@/components/layout/SideBarServer";
import HeaderInteractive from "./HeaderInteractive";

export default function Header7({ forceLogo }: { forceLogo?: "white" | "dark" }) {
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
                  <div id="header7Nav" className="at-main-menu menu-light d-inline-flex justify-content-center style-1">
                    <nav className="at-mobile-menu-active">
                      <MainMenu />
                    </nav>
                  </div>
                  <div className="at-main-menu menu-light style-1 gap-3 d-flex justify-content-end align-items-center">
                    <button className="at-header-menu-btn at-hamburger size-40 text-white" type="button">
                      <span className="at-hamburger__box">
                        <span className="at-hamburger__bar"></span>
                        <span className="at-hamburger__bar"></span>
                        <span className="at-hamburger__bar"></span>
                      </span>
                    </button>
                  </div>
                  <div className="at-main-menu menu-light style-1 gap-3 d-flex justify-content-end align-items-center">
                    <button className="at-menu-bar at-header-sidebar-btn text-white" aria-label="Open menu panel">
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
                        <path d="M1 2C1 1.73478 1.10536 1.48043 1.29289 1.29289C1.48043 1.10536 1.73478 1 2 1H6C6.26522 1 6.51957 1.10536 6.70711 1.29289C6.89464 1.48043 7 1.73478 7 2V6C7 6.26522 6.89464 6.51957 6.70711 6.70711C6.51957 6.89464 6.26522 7 6 7H2C1.73478 7 1.48043 6.89464 1.29289 6.70711C1.10536 6.51957 1 6.26522 1 6V2ZM11 2C11 1.73478 11.1054 1.48043 11.2929 1.29289C11.4804 1.10536 11.7348 1 12 1H16C16.2652 1 16.5196 1.10536 16.7071 1.29289C16.8946 1.48043 17 1.73478 17 2V6C17 6.26522 16.8946 6.51957 16.7071 6.70711C16.5196 6.89464 16.2652 7 16 7H12C11.7348 7 11.4804 6.89464 11.2929 6.70711C11.1054 6.51957 11 6.26522 11 6V2ZM1 12C1 11.7348 1.10536 11.4804 1.29289 11.2929C1.48043 11.1054 1.73478 11 2 11H6C6.26522 11 6.51957 11.1054 6.70711 11.2929C6.89464 11.4804 7 11.7348 7 12V16C7 16.2652 6.89464 16.5196 6.70711 16.7071C6.51957 16.8946 6.26522 17 6 17H2C1.73478 17 1.48043 16.8946 1.29289 16.7071C1.10536 16.5196 1 16.2652 1 16V12ZM11 12C11 11.7348 11.1054 11.4804 11.2929 11.2929C11.4804 11.1054 11.7348 11 12 11H16C16.2652 11 16.5196 11.1054 16.7071 11.2929C16.8946 11.4804 17 11.7348 17 12V16C17 16.2652 16.8946 16.5196 16.7071 16.7071C16.5196 16.8946 16.2652 17 16 17H12C11.7348 17 11.4804 16.8946 11.2929 16.7071C11.1054 16.5196 11 16.2652 11 16V12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <button id="header-sticky" className="hamburger-open-btn hamburger-sticky-menu" type="button" aria-label="Menu">
          <span>MENU</span>
          <span className="icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M4 5C4 4.73478 4.10536 4.48043 4.29289 4.29289C4.48043 4.10536 4.73478 4 5 4H9C9.26522 4 9.51957 4.10536 9.70711 4.29289C9.89464 4.48043 10 4.73478 10 5V9C10 9.26522 9.89464 9.51957 9.70711 9.70711C9.51957 9.89464 9.26522 10 9 10H5C4.73478 10 4.48043 9.89464 4.29289 9.70711C4.10536 9.51957 4 9.26522 4 9V5ZM14 5C14 4.73478 14.1054 4.48043 14.2929 4.29289C14.4804 4.10536 14.7348 4 15 4H19C19.2652 4 19.5196 4.10536 19.7071 4.29289C19.8946 4.48043 20 4.73478 20 5V9C20 9.26522 19.8946 9.51957 19.7071 9.70711C19.5196 9.89464 19.2652 10 19 10H15C14.7348 10 14.4804 9.89464 14.2929 9.70711C14.1054 9.51957 14 9.26522 14 9V5ZM4 15C4 14.7348 4.10536 14.4804 4.29289 14.2929C4.48043 14.1054 4.73478 14 5 14H9C9.26522 14 9.51957 14.1054 9.70711 14.2929C9.89464 14.4804 10 14.7348 10 15V19C10 19.2652 9.89464 19.5196 9.70711 19.7071C9.51957 19.8946 9.26522 20 9 20H5C4.73478 20 4.48043 19.8946 4.29289 19.7071C4.10536 19.5196 4 19.2652 4 19V15ZM14 15C14 14.7348 14.1054 14.4804 14.2929 14.2929C14.4804 14.1054 14.7348 14 15 14H19C19.2652 14 19.5196 14.1054 19.7071 14.2929C19.8946 14.4804 20 14.7348 20 15V19C20 19.2652 19.8946 19.5196 19.7071 19.7071C19.5196 19.8946 19.2652 20 19 20H15C14.7348 20 14.4804 19.8946 14.2929 19.7071C14.1054 19.5196 14 19.2652 14 19V15Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </button>
      </header>
      <SideBar />
      <HeaderInteractive />
    </>
  );
}
