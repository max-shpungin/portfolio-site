import { Link } from "react-router-dom";
import "./Experience.css";

type RoleItem = {
    title: string;
    company: string;
    dates: string;
    location: string;
    leadIn?: string;
    bullets: (string | JSX.Element)[];
    caseStudyLink?: boolean;
};

const ROLES: RoleItem[] = [
    {
        title: "Head of Analytics",
        company: "Flywheel Demand Generation",
        dates: "May 2025 – Present",
        location: "Remote",
        bullets: [
            "Partner directly with client marketing leadership to define and measure marketing strategy, aligning metric definitions, attribution, and performance frameworks with business and pipeline goals.",
            <>
                Architect and maintain scalable marketing data foundations and{" "}
                <strong>BigQuery</strong> data models to power unified, reliable
                reporting across large-scale client datasets.
            </>,
            "Build self-serve executive and channel dashboards and automated reporting workflows, streamlining manual processes and improving data visibility across client accounts.",
            <>
                Develop <strong>AI-powered automated insights workflows</strong>{" "}
                that synthesize complex performance trends into clear,
                actionable recommendations for marketing stakeholders.
            </>,
        ],
    },
    {
        title: "Digital Analytics Consultant / Analytics Developer",
        company: "Working With Max",
        dates: "Aug 2023 – Present",
        location: "San Francisco, CA",
        leadIn: "Key marketing analytics challenges I help brands tackle:",
        bullets: [
            "Web & app analytics implementation, tag management, and data quality",
            "Digital advertising attribution, analysis, and modeling",
            "Marketing tech stack architecture, operations, and data integration",
            "Reporting automation, data visualization, and dashboarding",
            "Conversion rate optimization (CRO) and A/B testing",
        ],
        caseStudyLink: true,
    },
    {
        title: "Senior Data & Analytics Director",
        company: "Jellyfish",
        dates: "Aug 2020 – Aug 2023",
        location: "San Francisco, CA",
        bullets: [
            "Enabled brands to collect and measure clean, actionable data to optimize customer acquisition, engagement, and product performance.",
            <>
                Developed, documented, and validated <strong>JavaScript</strong>{" "}
                code implementation for key marketing platforms across native
                mobile and web applications.
            </>,
            <>
                Architected and implemented enterprise{" "}
                <strong>Google Analytics 360</strong> and{" "}
                <strong>Adobe Analytics</strong> solutions for top B2B and B2C
                brands, including{" "}
                <strong>
                    Airbnb, Discover Financial Services, Tableau, Optimum
                    (Altice USA), and L&apos;Oréal
                </strong>
                .
            </>,
        ],
    },
    {
        title: "EVP Digital Analytics",
        company: "ROI DNA",
        dates: "Oct 2014 – May 2020",
        location: "San Francisco, CA",
        bullets: [
            "Drove go-to-market strategy and operations for all analytics services.",
            "Developed technical solutions linking marketing investments to pipeline revenue.",
            "Led engineers and data scientists to automate reporting across all digital advertising clients.",
            <>
                <strong>Previous roles:</strong> Team Director (Digital
                Analytics), Sr. Manager (Digital Analytics), Senior Web Analyst,
                Web Analyst.
            </>,
        ],
    },
];

const EDUCATION = [
    {
        school: "Rithm School",
        dates: "2023 – 2024",
        program: "Full Stack Web Development Bootcamp",
    },
    {
        school: "Diablo Valley College",
        dates: "",
        program: "Associate of Arts, Intersegmental Transfer Curriculum",
    },
];

function Experience() {
    return (
        <section className="Experience py-5" id="experience">
            <div className="container experience-wrapper">
                <div className="text-center mb-5">
                    <h2 className="fw-bold display-5 mb-2">
                        <span className="section-highlight">Experience</span>
                    </h2>
                    <p className="text-secondary mx-auto experience-subtitle mb-0">
                        15+ years leading digital marketing analytics,
                        measurement strategy, and martech infrastructure for
                        high-growth B2B and B2C brands.
                    </p>
                </div>

                <div className="d-flex flex-column gap-4">
                    {ROLES.map((role) => (
                        <article
                            key={`${role.company}-${role.title}`}
                            className="experience-card bg-white rounded-4 shadow-sm p-4 p-md-5"
                        >
                            <div className="d-flex flex-column flex-md-row justify-content-between align-items-start gap-2 mb-3">
                                <div>
                                    <h3 className="fw-bold fs-4 mb-1 text-dark">
                                        {role.title}
                                    </h3>
                                    <p className="company-name fw-semibold mb-0">
                                        {role.company}
                                    </p>
                                </div>
                                <div className="role-meta text-md-end">
                                    <span className="role-dates d-inline-block">
                                        {role.dates}
                                    </span>
                                    <div className="text-secondary small mt-1">
                                        {role.location}
                                    </div>
                                </div>
                            </div>

                            {role.leadIn && (
                                <p className="text-secondary mb-2">
                                    {role.leadIn}
                                </p>
                            )}

                            <ul className="experience-bullets mb-0">
                                {role.bullets.map((bullet, idx) => (
                                    <li key={idx}>{bullet}</li>
                                ))}
                            </ul>

                            {role.caseStudyLink && (
                                <div className="mt-3 pt-2 border-top">
                                    <Link
                                        to="/case-study-envoy"
                                        className="inline-case-study-link fw-semibold"
                                    >
                                        See this work in action: Read the Envoy
                                        Case Study{" "}
                                        <i
                                            className="bi bi-arrow-right ms-1"
                                            aria-hidden="true"
                                        />
                                    </Link>
                                </div>
                            )}
                        </article>
                    ))}
                </div>

                {/* LinkedIn Endorsement Highlight */}
                <div className="endorsement-box bg-warning bg-opacity-10 rounded-4 p-4 p-md-5 mt-5">
                    <div className="d-flex align-items-start gap-3">
                        <i
                            className="bi bi-quote endorsement-quote-icon"
                            aria-hidden="true"
                        />
                        <div>
                            <blockquote className="mb-3 fs-5 text-dark fst-italic">
                                &ldquo;There is no hyperbole involved when I say
                                that Max is one of the best. He&apos;s got the
                                SME chops, is extremely client facing, and is a
                                genuine pleasure to work with. If you&apos;re
                                looking for someone that can lead a team and be
                                hands on with your strategic clients at the same
                                time, you&apos;re not going to do a lot better
                                than Max.&rdquo;
                            </blockquote>
                            <div className="d-flex flex-wrap justify-content-between align-items-center gap-2">
                                <span className="fw-semibold text-dark">
                                    Matt Austin, PMP{" "}
                                    <span className="fw-normal text-secondary">
                                        — VP, Project Management at Jellyfish
                                    </span>
                                </span>
                                <a
                                    href="https://www.linkedin.com/in/maxshpungin/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="linkedin-recs-link small fw-semibold"
                                >
                                    More recommendations on LinkedIn{" "}
                                    <i
                                        className="bi bi-box-arrow-up-right ms-1"
                                        aria-hidden="true"
                                    />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Education */}
                <div className="mt-5">
                    <h3 className="fw-bold fs-4 mb-3 text-center">Education</h3>
                    <div className="row g-3 justify-content-center">
                        {EDUCATION.map((edu) => (
                            <div key={edu.school} className="col-12 col-md-6">
                                <div className="education-card bg-white rounded-4 shadow-sm p-4 h-100">
                                    <div className="d-flex justify-content-between align-items-baseline gap-2">
                                        <h4 className="fw-bold fs-5 mb-1 text-dark">
                                            {edu.school}
                                        </h4>
                                        {edu.dates && (
                                            <span className="text-secondary small fw-medium">
                                                {edu.dates}
                                            </span>
                                        )}
                                    </div>
                                    <p className="text-secondary mb-0">
                                        {edu.program}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Experience;
