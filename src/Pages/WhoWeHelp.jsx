
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import portfolioProjects, {
  portfolioCategories,
} from "./portfolioProjects";
import "./WhoWeHelp.css";

const WHATSAPP_NUMBER = "918114180041";

const industries = [
  {
    title: "Travel & Tourism",
    description: "Travel agencies, tour operators and safari businesses.",
    image:
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=800&q=85",
    icon: "✈",
  },
  {
    title: "Workforce & Recruitment",
    description: "Recruitment agencies, staffing and manpower services.",
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=800&q=85",
    icon: "♟",
  },
  {
    title: "Professional Services",
    description: "Consultants, advisory firms and corporate services.",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=85",
    icon: "▣",
  },
  {
    title: "Industrial & Engineering",
    description: "Engineering, construction and industrial businesses.",
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=800&q=85",
    icon: "⚙",
  },
  {
    title: "Other Services",
    description: "Other service-based businesses and organisations.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=800&q=85",
    icon: "◇",
  },
];

const categoryDescriptions = {
  "Travel & Tourism":
    "A professional digital experience designed for travel, tourism and hospitality businesses.",
  "Workforce & Recruitment":
    "A professional website experience for recruitment, staffing and workforce businesses.",
  "Professional Services":
    "A modern online presence designed for professional and corporate service providers.",
  "Industrial & Engineering":
    "A professional website experience for engineering, construction and industrial businesses.",
  "Other Services":
    "A tailored website design created to present the business and its services professionally.",
};

export default function WhoWeHelp() {
  const navigate = useNavigate();

  const [activeFilter, setActiveFilter] = useState("All Projects");

  const filteredProjects =
    activeFilter === "All Projects"
      ? portfolioProjects
      : portfolioProjects.filter(
          (project) => project.category === activeFilter
        );

  const featuredProject = filteredProjects[0] || null;

  // All remaining projects will appear in the scrollable list.
  const sideProjects = featuredProject
    ? filteredProjects.filter(
        (project) => project.id !== featuredProject.id
      )
    : [];

  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hello ClickIconic, I would like to discuss a website design for my business."
  )}`;

  function openShowcase() {
    navigate("/showcase");
  }

  function selectIndustry(category) {
    setActiveFilter(category);

    document
      .getElementById("who-portfolio")
      ?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="who-page">

      {/* HERO SECTION */}
      <section className="who-hero">
        <div className="who-hero-content">
          <span className="who-eyebrow">WHO WE HELP</span>

          <h1>
            Website Design for Businesses Where Trust Matters.
          </h1>

          <p>
            We build professional websites for businesses across
            key industries, helping you attract customers and grow
            with confidence.
          </p>

          <button
            className="who-primary-button"
            onClick={() =>
              document
                .getElementById("who-industries")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Explore Our Industries <span>→</span>
          </button>
        </div>

        <div className="who-hero-image">
          <img
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=90"
            alt="Professional website displayed on a laptop"
          />

          <div className="who-hero-image-overlay">
            <span>Grow Your Business Online</span>
            <strong>Trusted. Modern. Results-Driven.</strong>
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section
        className="who-industries-section"
        id="who-industries"
      >
        <div className="who-section-heading">
          <span className="who-eyebrow">OUR INDUSTRIES</span>

          <h2>Businesses We Work With</h2>

          <p>
            From travel to professional services, we design websites
            that help your business grow.
          </p>
        </div>

        <div className="who-industry-grid">
          {industries.map((industry) => (
            <article
              className="who-industry-card"
              key={industry.title}
              onClick={() => selectIndustry(industry.title)}
            >
              <div className="who-industry-image">
                <img
                  src={industry.image}
                  alt={industry.title}
                  loading="lazy"
                />
              </div>

              <div className="who-industry-content">
                <div className="who-industry-icon">
                  {industry.icon}
                </div>

                <h3>{industry.title}</h3>

                <p>{industry.description}</p>

                <button
                  onClick={(event) => {
                    event.stopPropagation();
                    selectIndustry(industry.title);
                  }}
                >
                  View Projects <span>→</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section
        className="who-portfolio-section"
        id="who-portfolio"
      >
        <div className="who-portfolio-heading">
          <div>
            <span className="who-eyebrow">FEATURED PROJECTS</span>

            <h2>Our Industry Portfolio</h2>

            <p>
              Explore completed website projects created for
              businesses across different industries.
            </p>
          </div>

          <div className="who-filter-list">
            {portfolioCategories.map((filter) => (
              <button
                key={filter}
                className={
                  activeFilter === filter ? "active" : ""
                }
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {featuredProject ? (
          <div className="who-portfolio-content">

            {/* MAIN FEATURED PROJECT IMAGE */}
            <article className="who-featured-project">
              <div className="who-featured-image">
                <img
                  src={featuredProject.image}
                  alt={featuredProject.title}
                />
              </div>
            </article>

            {/* FEATURED PROJECT INFORMATION */}
            <div className="who-featured-info">
              <span className="who-project-category">
                {featuredProject.category}
              </span>

              <h3>{featuredProject.title}</h3>

              <p>
                {categoryDescriptions[featuredProject.category] ||
                  "A professional website design created for this business."}
              </p>

              <ul>
                <li>
                  <span>✓</span>
                  Professional Website Design
                </li>

                <li>
                  <span>✓</span>
                  User-Friendly Experience
                </li>

                <li>
                  <span>✓</span>
                  Responsive Website Layout
                </li>
              </ul>

              <button
                className="who-primary-button"
                onClick={openShowcase}
              >
                View Case Study <span>→</span>
              </button>
            </div>

            {/* ALL REMAINING PROJECTS */}
            <div className="who-side-projects">
              {sideProjects.length > 0 ? (
                sideProjects.map((project) => (
                  <article
                    className="who-side-project"
                    key={project.id}
                    onClick={openShowcase}
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                    />

                    <div>
                      <h4>{project.title}</h4>
                      <p>{project.category}</p>
                    </div>

                    <span className="who-side-arrow">
                      →
                    </span>
                  </article>
                ))
              ) : (
                <div className="who-no-projects">
                  No additional projects available in this category.
                </div>
              )}
            </div>

          </div>
        ) : (
          <div className="who-no-projects">
            No portfolio images found for this category.
            Please check the portfolio folder and project filenames.
          </div>
        )}
      </section>

      {/* WHAT YOUR BUSINESS WEBSITE SHOULD COMMUNICATE */}

<section className="who-benefits-section">
  <div className="who-benefits-heading">
    <span className="who-eyebrow">
      WHAT YOUR BUSINESS WEBSITE SHOULD COMMUNICATE
    </span>

    <h2>Showcase Your Expertise. Build Trust. Drive Growth.</h2>

    <p>A great website helps you:</p>
  </div>

  <div className="who-benefits-grid">
    <div className="who-benefit">
      <div className="who-benefit-icon">🤝</div>
      <h3>Build Credibility</h3>
      <p>Showcase your experience and expertise.</p>
    </div>

    <div className="who-benefit">
      <div className="who-benefit-icon">👥</div>
      <h3>Attract the Right Audience</h3>
      <p>Reach more potential clients in your industry.</p>
    </div>

    <div className="who-benefit">
      <div className="who-benefit-icon">📈</div>
      <h3>Generate More Enquiries</h3>
      <p>Turn visitors into valuable leads.</p>
    </div>

    <div className="who-benefit">
      <div className="who-benefit-icon">🏆</div>
      <h3>Stand Out from Competitors</h3>
      <p>Highlight what makes you unique.</p>
    </div>
  </div>
</section>

      {/* FINAL CTA */}
      <section className="who-final-cta">
        <div className="who-final-cta-content">
          <span className="who-eyebrow">
            READY TO GET STARTED
          </span>

          <h2>
            Let’s Build a Website That Represents Your Business
          </h2>

          <p>
            Tell us about your industry and goals, and we'll create
            a tailored website solution for you.
          </p>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="who-primary-button"
          >
            Discuss Your Project <span>→</span>
          </a>
        </div>

        <div className="who-final-cta-image">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=90"
            alt="Modern business building"
            loading="lazy"
          />
        </div>
      </section>

    </div>
  );
}
