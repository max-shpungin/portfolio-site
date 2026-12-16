import './SocialIcons.css';

function SocialIcons() {
    return (
        <div className="SocialIcons container d-flex justify-content-center mt-3">
            <a
                href="https://www.linkedin.com/in/maxshpungin/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Max Shpungin on LinkedIn"
            >
                <img
                    className="icon mx-2"
                    src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linkedin/linkedin-plain.svg"
                    alt="LinkedIn"
                />
            </a>
            <a
                href="https://github.com/max-shpungin"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Max Shpungin on GitHub"
            >
                <img
                    className="icon mx-2"
                    src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg"
                    alt="GitHub"
                />
            </a>
        </div>
    );
}

export default SocialIcons;