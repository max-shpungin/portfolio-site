import "./IconPanel.css";

type SkillCategory = {
    label: string;
    icon: string;
    skills: string[];
    primary?: boolean;
};

const SKILL_CATEGORIES: SkillCategory[] = [
    {
        label: "Analytics Platforms",
        icon: "bi-graph-up-arrow",
        skills: ["Adobe Analytics", "Google Analytics (GA4 / GA360)", "Firebase"],
        primary: true,
    },
    {
        label: "Tag Management & Privacy",
        icon: "bi-tags-fill",
        skills: ["Adobe Launch", "Google Tag Manager", "Ensighten", "Cookiebot"],
        primary: true,
    },
    {
        label: "Visualization & BI",
        icon: "bi-bar-chart-line-fill",
        skills: [
            "Adobe Analysis Workspace",
            "Google Looker Studio",
            "Domo",
            "Tableau",
        ],
        primary: true,
    },
    {
        label: "Optimization & Testing",
        icon: "bi-sliders",
        skills: ["Optimizely", "Adobe Target", "CRO & A/B Testing"],
        primary: true,
    },
    {
        label: "Data & Languages",
        icon: "bi-database-fill",
        skills: [
            "BigQuery",
            "SQL",
            "Postgres",
            "JavaScript",
            "TypeScript",
            "Python",
            "HTML5",
            "CSS3",
        ],
    },
    {
        label: "Supporting Frameworks & Tools",
        icon: "bi-code-slash",
        skills: [
            "React",
            "Node",
            "Express",
            "Flask",
            "Ember",
            "Django",
            "Bootstrap",
            "Git / GitHub",
            "Docker",
            "Jira",
        ],
    },
];

/** Technical skills & analytics stack panel
 * props:
 * state:
 */
function IconPanel() {
    return (
        <section className="IconPanel py-4" id="skills">
            <div className="container icon-panel-container">
                <div className="icon-wrapper bg-warning bg-opacity-10 mx-auto p-4 p-md-5 rounded-4">
                    <div className="text-center mb-4">
                        <h2 className="fw-bold display-6 mb-2">
                            <span className="skills-highlight">
                                Technical Skills &amp; Analytics Stack
                            </span>
                        </h2>
                        <p className="text-secondary mb-0">
                            Enterprise analytics, tag governance, data
                            modeling, and full-stack technical depth.
                        </p>
                    </div>

                    <div className="row g-3">
                        {SKILL_CATEGORIES.map((category) => (
                            <div
                                key={category.label}
                                className="col-12 col-md-6"
                            >
                                <div
                                    className={`skill-group-card h-100 p-3 p-md-4 rounded-3 ${
                                        category.primary
                                            ? "skill-group-primary"
                                            : "skill-group-secondary"
                                    }`}
                                >
                                    <h3 className="fs-6 fw-bold mb-3 d-flex align-items-center gap-2 text-dark">
                                        <i
                                            className={`bi ${category.icon} skill-category-icon`}
                                            aria-hidden="true"
                                        />
                                        <span>{category.label}</span>
                                    </h3>
                                    <div className="d-flex flex-wrap gap-2">
                                        {category.skills.map((skill) => (
                                            <span
                                                key={skill}
                                                className={`skill-badge ${
                                                    category.primary
                                                        ? "skill-badge-primary"
                                                        : "skill-badge-secondary"
                                                }`}
                                            >
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div
                        className="icons d-flex flex-wrap mx-auto justify-content-center align-items-center mt-4 pt-3 border-top border-warning border-opacity-25"
                        aria-label="Supporting engineering and cloud technologies"
                    >
                        <img
                            src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/googlecloud/googlecloud-original.svg"
                            alt="Google Cloud and BigQuery"
                            title="Google Cloud / BigQuery"
                        />
                        <img
                            src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-original.svg"
                            alt="Firebase"
                            title="Firebase"
                        />
                        <img
                            src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original-wordmark.svg"
                            alt="PostgreSQL"
                            title="PostgreSQL"
                        />
                        <img
                            src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original-wordmark.svg"
                            alt="Python"
                            title="Python"
                        />
                        <img
                            src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg"
                            alt="JavaScript"
                            title="JavaScript"
                        />
                        <img
                            src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg"
                            alt="TypeScript"
                            title="TypeScript"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}

export default IconPanel;
