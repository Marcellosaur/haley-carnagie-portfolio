import { student } from "../data/portfolio";
import "./Hero.css";

// Edit this URL to update both the hero CTA and the navbar LinkedIn button.
export const LINKEDIN_URL = "https://www.linkedin.com/in/haley-carnagie-189612225";

// Edit this paragraph to change the hero introduction.
const INTRO_TEXT =
  "Business student building a career on curiosity, leadership, and hard work. Explore my reflections, seminar work, and committee experience, or connect with me directly.";

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero__inner">
        <div className="hero__copy">
          <p className="hero__eyebrow">
            <span className="hero__eyebrow-line" aria-hidden="true" />
            Business Administration · University of Technology, Jamaica
          </p>

          <h1 id="hero-heading" className="hero__name">
            <span className="hero__name-line">Haley</span>{" "}
            <span className="hero__name-line">Carnagie</span>
          </h1>

          <h2 className="hero__tagline">
            Passion Builds Success
            <span className="hero__tagline-rule" aria-hidden="true" />
          </h2>

          <p className="hero__intro">{INTRO_TEXT}</p>

          <div className="hero__actions">
            <a
              className="hero__button hero__button--primary"
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <LinkedInIcon />
              Connect on LinkedIn
            </a>
            <a className="hero__button hero__button--secondary" href="#seminar-assignments">
              View my work
            </a>
          </div>
        </div>

        <div className="hero__visual">
          <span className="hero__dots" aria-hidden="true" />
          <span className="hero__arch" aria-hidden="true" />
          <div className="hero__photo">
            {/* The portrait has a white studio background. mix-blend-mode hides that white
                against the pale-blue page. A transparent PNG would be cleaner. */}
            <img
              src={student.photo.src}
              alt="Portrait of Haley Carnagie in a black blazer"
            />
          </div>
          <p className="hero__badge">
            <span className="hero__badge-icon" aria-hidden="true">
              in
            </span>
            Open to connect
          </p>
        </div>
      </div>
    </section>
  );
}
