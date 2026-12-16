import "./Hero.css";

const SCOPE_TAGS = [
    "Measurement Plan",
    "Google Tag Manager",
    "Data Layer Architecture",
    "GA4 & Audience Activation",
    "Cookiebot (CCPA / GDPR)",
];

function Hero() {
    return (
        <div className="Hero">
            <div className="hero-wrapper">
                <span className="hero-eyebrow">
                    Featured Digital Marketing Analytics Case Study
                </span>
                <h1>Envoy&apos;s Analytics Evolution</h1>
                <p>
                    How I helped Envoy take control of their digital analytics
                    stack — aligning measurement strategy, GTM data layer
                    implementation, GA4 reporting, and CCPA/GDPR consent
                    compliance.
                </p>
                <div className="hero-scope-tags">
                    {SCOPE_TAGS.map((tag) => (
                        <span key={tag} className="hero-scope-tag">
                            {tag}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Hero;