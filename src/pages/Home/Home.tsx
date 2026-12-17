import { Link } from "react-router-dom";

import FeaturedWork from "../../modules/FeaturedWork/FeaturedWork";
import Experience from "../../modules/Experience/Experience";
import IconPanel from "../../modules/IconPanel/IconPanel";

import orangeCafe from "../../assets/orange_cafe.jpg";
import envoyLogo from "../../assets/logos/envoy.svg";
import airbnbLogo from "../../assets/logos/airbnb.svg";
import discoverLogo from "../../assets/logos/discover.svg";
import tableauLogo from "../../assets/logos/tableau.svg";
import lorealLogo from "../../assets/logos/loreal.svg";
import optimumLogo from "../../assets/logos/optimum.png";
import capitalOneLogo from "../../assets/logos/capital-one.svg";
import githubLogo from "../../assets/logos/github.svg";
import slackLogo from "../../assets/logos/slack.svg";
import "./Home.css";

type PartnerBrand = {
    name: string;
    logo: string;
    sizeClass?: string;
    to?: string;
};

const PARTNER_BRANDS: PartnerBrand[] = [
    { name: "Envoy", logo: envoyLogo, sizeClass: "brand-logo-md", to: "/case-study-envoy" },
    { name: "Airbnb", logo: airbnbLogo, sizeClass: "brand-logo-md" },
    { name: "Discover", logo: discoverLogo, sizeClass: "brand-logo-wide" },
    { name: "Tableau", logo: tableauLogo, sizeClass: "brand-logo-md" },
    { name: "L'Oréal", logo: lorealLogo, sizeClass: "brand-logo-wide" },
    { name: "Optimum", logo: optimumLogo, sizeClass: "brand-logo-optimum" },
    { name: "Capital One", logo: capitalOneLogo, sizeClass: "brand-logo-lg" },
    { name: "GitHub", logo: githubLogo, sizeClass: "brand-logo-sm" },
    { name: "Slack", logo: slackLogo, sizeClass: "brand-logo-md" },
];

/** Main body content for home page
 * props:
 * state:
 */
function Home() {
    return (
        <>
            <img
                className="rounded-circle mx-auto d-block w-50 border border-5 max-image-size profile-photo"
                src={orangeCafe}
                alt="Max Shpungin"
            />

            <div className="intro col-11 col-md-9 col-lg-7 mx-auto my-5">
                <h1 className="h1 fs-2 lh-base">
                    Hey! I&apos;m <span className="name">Max Shpungin</span>, a
                    digital marketing analytics leader helping brands turn
                    complex data into measurable growth.
                </h1>

                <p className="fs-5 text-secondary mt-3 mb-4 lh-base">
                    Currently <strong>Head of Analytics</strong> at Flywheel
                    Demand Generation and Principal Consultant at Working With
                    Max — bringing 15+ years across enterprise measurement
                    strategy, BigQuery data modeling, attribution, and martech
                    architecture, backed by hands-on engineering skills.
                </p>

                <p className="fw-semibold fs-4 mb-4">
                    I love{" "}
                    <span className="cool-things">
                        clean data, my cat, and my{" "}
                        <span className="wife">wife</span>
                    </span>
                    .
                    <span className="d-block fs-6 fw-normal text-secondary mt-1">
                        not necessarily in that order.
                    </span>
                </p>

                <div className="d-flex flex-wrap gap-3 align-items-center mb-4">
                    <Link
                        to="/case-study-envoy"
                        className="btn hero-primary-cta fw-semibold px-4 py-2"
                    >
                        Read the Envoy Case Study{" "}
                        <i
                            className="bi bi-arrow-right ms-1"
                            aria-hidden="true"
                        />
                    </Link>
                    <a
                        href="#experience"
                        className="btn btn-outline-dark fw-semibold px-4 py-2"
                    >
                        View Experience &amp; Skills
                    </a>
                </div>

                <div className="brands-strip pt-3 border-top">
                    <span className="brands-label d-block small text-uppercase fw-semibold text-secondary mb-3">
                        Selected brands I&apos;ve partnered with
                    </span>
                    <div className="brand-logos-grid">
                        {PARTNER_BRANDS.map((brand) =>
                            brand.to ? (
                                <Link
                                    key={brand.name}
                                    to={brand.to}
                                    className="brand-logo-tile brand-logo-tile-featured"
                                    title={`${brand.name} — Read Case Study`}
                                >
                                    <img
                                        src={brand.logo}
                                        alt={brand.name}
                                        className={`brand-logo-img ${brand.sizeClass ?? ""}`}
                                    />
                                </Link>
                            ) : (
                                <div
                                    key={brand.name}
                                    className="brand-logo-tile"
                                    title={brand.name}
                                >
                                    <img
                                        src={brand.logo}
                                        alt={brand.name}
                                        className={`brand-logo-img ${brand.sizeClass ?? ""}`}
                                    />
                                </div>
                            )
                        )}
                    </div>
                </div>
            </div>

            <FeaturedWork />
            <Experience />
            <IconPanel />
        </>
    );
}

export default Home;
