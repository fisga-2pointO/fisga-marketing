import Image from "next/image";
import Link from "next/link";
import RevealText from "@/components/effects/RevealText";

{/* Home 7 Section 8 (Team — Dedicated Team + Staggered Portrait Grid) — Spanish */}

const EYEBROW_ARROW_SVG = (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="13" viewBox="0 0 14 13" fill="none">
        <path d="M11.0037 3.41421L2.39712 12.0208L0.98291 10.6066L9.5895 2H2.00373V0H13.0037V11H11.0037V3.41421Z" fill="currentColor" />
    </svg>
);

const BADGE_SVG = (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="15" viewBox="0 0 16 15" fill="none">
        <path d="M12.57 3.905L2.74 13.74 1.26 12.26 11.095 2.43 2.29 2.43V0.33L14.42 0.33V12.46H12.32L12.57 3.905Z" fill="currentColor" />
    </svg>
);

const COL1_MEMBERS = [
    {
        name: "Eduardo",
        surname: "Henriques",
        role: "Fundador y CEO",
        img: "/assets/imgs/pages/home-7/team/eduardo.png",
        alt: "Eduardo Henriques",
        badgeClass: "",
        link: "https://www.linkedin.com/in/henriqueseduardo/",
    },
];

const COL2_MEMBERS = [
    {
        name: "Luis",
        surname: "Farfan",
        role: "Director de Ingresos",
        img: "/assets/imgs/pages/home-7/team/luis.jpg",
        alt: "Luis Farfan",
        badgeClass: "",
        link: "https://www.linkedin.com/in/ljfarfan/",
    },
];

export default function Section8() {
    return (
        <div className="sec-8-home-7 p-relative bg-neutral-0">
            <div className="container-2200 px-lg-5 px-3">
                <div className="row g-0 align-items-start">
                    {/* LEFT: Eyebrow + huge heading + description + CTA */}
                    <div className="col-xl-5 col-lg-5 col-12 sec-8-home-7__lead">
                        <div className="sec-8-home-7__eyebrow d-inline-flex align-items-center gap-2 mb-4 text-uppercase">
                            <span className="text-scramble" data-scramble-text="Conoce al Equipo">Conoce al Equipo</span>
                            {EYEBROW_ARROW_SVG}
                        </div>

                        <h2 className="sec-8-home-7__heading mb-40 reveal-text">
                            <RevealText>Dos mercados, un equipo</RevealText>
                        </h2>

                        <p className="sec-8-home-7__desc mb-40 reveal-text">
                            <RevealText>
                                M&aacute;s de quince a&ntilde;os en estrategia e investigaci&oacute;n de mercados, combinados con la experiencia en mercados transfronterizos que los clientes de Fisga est&aacute;n tratando de entender. Con sede en Salt Lake City, Utah, y ra&iacute;ces en mercados internacionales integradas al equipo desde el primer d&iacute;a.
                            </RevealText>
                        </p>
                    </div>

                    {/* RIGHT: Staggered 2-column team grid */}
                    <div className="col-xl-7 col-lg-7 col-12 mt-5 mt-lg-0">
                        <div className="sec-8-home-7__grid">
                            {/* Column 1 */}
                            <div className="sec-8-home-7__col">
                                {COL1_MEMBERS.map((member, i) => (
                                    <Link
                                        key={i}
                                        href={member.link}
                                        target="_blank"
                                        rel="noopener"
                                        className="sec-8-home-7__card"
                                        aria-label={`${member.name} ${member.surname} — ${member.role}`}
                                    >
                                        <div className="sec-8-home-7__photo">
                                            <div className="fix anim-zoomin">
                                                <Image src={member.img} alt={member.alt} width={400} height={480} />
                                            </div>
                                        </div>
                                        <span className={`sec-8-home-7__badge${member.badgeClass ? ` ${member.badgeClass}` : ""}`}>
                                            {BADGE_SVG}
                                        </span>
                                        <div className="sec-8-home-7__info">
                                            <h3 className="sec-8-home-7__name mb-0 at_fade_anim">
                                                {member.name} <br />{member.surname}
                                            </h3>
                                            <p className="sec-8-home-7__role mb-0 at_fade_anim" data-delay="0.1">{member.role}</p>
                                        </div>
                                    </Link>
                                ))}
                            </div>

                            {/* Column 2 (offset down for staircase effect on desktop) */}
                            <div className="sec-8-home-7__col sec-8-home-7__col--offset">
                                {COL2_MEMBERS.map((member, i) => (
                                    <Link
                                        key={i}
                                        href={member.link}
                                        target="_blank"
                                        rel="noopener"
                                        className="sec-8-home-7__card"
                                        aria-label={`${member.name} ${member.surname} — ${member.role}`}
                                    >
                                        <div className="sec-8-home-7__photo">
                                            <div className="fix anim-zoomin">
                                                <Image src={member.img} alt={member.alt} width={400} height={480} />
                                            </div>
                                        </div>
                                        <span className={`sec-8-home-7__badge${member.badgeClass ? ` ${member.badgeClass}` : ""}`}>
                                            {BADGE_SVG}
                                        </span>
                                        <div className="sec-8-home-7__info">
                                            <h3 className="sec-8-home-7__name mb-0 at_fade_anim">
                                                {member.name} <br />{member.surname}
                                            </h3>
                                            <p className="sec-8-home-7__role mb-0 at_fade_anim" data-delay="0.1">{member.role}</p>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
