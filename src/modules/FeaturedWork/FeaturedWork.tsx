import lmp from "../../assets/LMP.png";
import envoy from "../../assets/envoy.png";
import { Link } from "react-router-dom";

import "./FeaturedWork.css";

const ENVOY_HIGHLIGHTS = [
    "Measurement Plan",
    "Google Tag Manager",
    "Data Layer Architecture",
    "GA4 & Audience Activation",
    "Cookiebot (CCPA / GDPR)",
];

function FeaturedWork() {
    return (
        <section className="Featured mt-5 pb-5" id="featured-work">
            <div className="container projects-wrapper">
                <div className="text-center pt-5 pb-4">
                    <h2 className="fw-bold display-4 mb-2">Featured Work</h2>
                    <p className="featured-subtitle mx-auto mb-0">
                        Hands-on digital marketing analytics, martech
                        architecture, and privacy-compliant measurement in
                        action.
                    </p>
                </div>

                {/* Primary Spotlight: Envoy Case Study */}
                <div className="row justify-content-center mb-4">
                    <div className="col-12 col-xl-10">
                        <div className="card project-card envoy-spotlight-card shadow rounded-5 border-2 overflow-hidden">
                            <div className="row g-0 align-items-stretch">
                                <div className="col-lg-6 envoy-image-col d-flex align-items-center justify-content-center">
                                    <Link
                                        to="/case-study-envoy"
                                        className="envoy-image-link"
                                        aria-label="Read the Envoy analytics case study"
                                    >
                                        <img
                                            src={envoy}
                                            className="envoy-spotlight-img"
                                            alt="Envoy website with privacy consent banner"
                                        />
                                    </Link>
                                </div>
                                <div className="col-lg-6 d-flex flex-column justify-content-center text-start">
                                    <div className="card-body p-4 p-lg-5">
                                        <span className="spotlight-eyebrow">
                                            <i
                                                className="bi bi-star-fill me-2"
                                                aria-hidden="true"
                                            />
                                            Featured Analytics Case Study
                                        </span>
                                        <h3 className="card-title fw-bold mt-3 mb-3 fs-2 text-dark">
                                            Envoy: Analytics, Tagging &amp;
                                            Privacy Evolution
                                        </h3>
                                        <p className="card-text text-secondary mb-3">
                                            Partnered with Envoy&apos;s
                                            marketing leadership, engineering
                                            team, and Data Protection Officer to
                                            rebuild their digital analytics
                                            stack from the ground up — aligning
                                            KPI definitions, shipping custom{" "}
                                            <strong>GTM dataLayer</strong>{" "}
                                            event tracking, activating{" "}
                                            <strong>GA4</strong> audiences,
                                            and implementing{" "}
                                            <strong>CCPA/GDPR</strong> consent
                                            compliance with Cookiebot.
                                        </p>
                                        <div className="d-flex flex-wrap gap-2 mb-4">
                                            {ENVOY_HIGHLIGHTS.map((item) => (
                                                <span
                                                    key={item}
                                                    className="envoy-pill"
                                                >
                                                    {item}
                                                </span>
                                            ))}
                                        </div>
                                        <Link
                                            className="btn envoy-cta-btn fw-semibold px-4 py-2"
                                            to="/case-study-envoy"
                                        >
                                            Read the Full Case Study{" "}
                                            <i
                                                className="bi bi-arrow-right ms-1"
                                                aria-hidden="true"
                                            />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Secondary Feature: Live Music Project */}
                <div className="row justify-content-center">
                    <div className="col-12 col-xl-10">
                        <div className="card project-card lmp-secondary-card shadow-sm rounded-5 border-2 overflow-hidden">
                            <div className="row g-0 align-items-center">
                                <div className="col-md-4 lmp-image-col">
                                    <img
                                        src={lmp}
                                        className="lmp-secondary-img"
                                        alt="Live Music Project home page"
                                    />
                                </div>
                                <div className="col-md-8 text-start">
                                    <div className="card-body p-4">
                                        <span className="secondary-eyebrow">
                                            Community &amp; Technical
                                            Contribution
                                        </span>
                                        <h4 className="card-title fw-bold mt-2 mb-2 text-dark">
                                            Live Music Project
                                        </h4>
                                        <p className="card-text text-secondary mb-3">
                                            Making live classical music more
                                            accessible for artists, fans, and
                                            communities — contributing
                                            full-stack product improvements,
                                            email notification workflows, and QA
                                            across React, Django, and
                                            PostgreSQL.
                                        </p>
                                        <a
                                            className="btn btn-outline-primary"
                                            href="https://www.livemusicproject.org/"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            Check it out!{" "}
                                            <i
                                                className="bi bi-box-arrow-up-right ms-1"
                                                aria-hidden="true"
                                            />
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default FeaturedWork;
