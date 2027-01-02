
import { useMemo, useState } from "react";
import portfolioProjects, {
  portfolioCategories,
} from "./portfolioProjects";

import "./SuccessStories.css";

const WHATSAPP_NUMBER = "918114180041";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1600&q=90";

// Individual project descriptions
const projectDescriptions = {
  all4youworkforce:
    "A recruitment and workforce website focused on connecting businesses with skilled talent.",

  "berry-group-sia":
    "A professional business website presenting the company's services and digital identity.",

  "best-wild-africa":
    "A travel and tourism website created for African travel experiences and safari discovery.",

  emruka:
    "An industrial services website for engineering, fabrication and technical solutions.",

  "hidaya-africa-tours":
    "A tourism website showcasing African destinations, tours and travel experiences.",

  "latasia-international":
    "A recruitment and workforce services website for international employment solutions.",

  "photography-tours":
    "A travel-focused website presenting photography tours and destination experiences.",

  "reach-europe":
    "A professional consultancy website presenting European immigration and related services.",

  safaritide:
    "A travel website focused on safari experiences and African tourism destinations.",

  "synergy-engineering":
    "An engineering website presenting industrial expertise and technical workforce services.",

  take2tours:
    "A travel website designed to present tour experiences and destination information.",

  "urban-carrental":
    "A car rental website focused on vehicle hire and travel convenience.",

  "vatsalya-construction":
    "A construction business website presenting building projects and construction services.",
};

const categoryDescriptions = {
  "Travel & Tourism":
    "Websites for travel agencies, tour operators, safari businesses and tourism brands.",

  "Workforce & Recruitment":
    "Digital platforms for recruitment, staffing and workforce service businesses.",

  "Professional Services":
    "Professional online identities for consultancy and service-based businesses.",

  "Industrial & Engineering":
    "Websites for engineering, construction and industrial service businesses.",

  "Other Services":
    "Digital experiences created for businesses across different service sectors.",
};

const categoryIcons = {
  "All Projects": "▦",
  "Travel & Tourism": "✈",
  "Workforce & Recruitment": "♟",
  "Professional Services": "▣",
  "Industrial & Engineering": "⚙",
  "Other Services": "◈",
};

function SuccessStories() {
  const [activeCategory, setActiveCategory] = useState("All Projects");

  // Automatically filter projects from portfolioProjects.js
  const filteredProjects = useMemo(() => {
    if (activeCategory === "All Projects") {
      return portfolioProjects;
    }

    return portfolioProjects.filter(
      (project) => project.category === activeCategory
    );
  }, [activeCategory]);

  // Count projects category-wise
  const categoryCounts = useMemo(() => {
    return portfolioCategories
      .filter((category) => category !== "All Projects")
      .map((category) => ({
        name: category,
        count: portfolioProjects.filter(
          (project) => project.category === category
        ).length,
      }))
      .filter((category) => category.count > 0);
  }, []);

  // Change active category
  const handleCategoryChange = (category) => {
    setActiveCategory(category);
  };

  // Project-specific WhatsApp inquiry
  const handleProjectInquiry = (project) => {
    const message = encodeURIComponent(
      `Hello ClickIconic, I saw your ${project.title} project in the portfolio. I would like to discuss a similar website for my business.`
    );

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  // General WhatsApp inquiry
  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      "Hello ClickIconic, I would like to discuss a website project for my business."
    );

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  // Get individual project description
  const getProjectDescription = (project) => {
    return (
      projectDescriptions[project.id] ||
      `A ${project.category.toLowerCase()} website project from the ClickIconic portfolio.`
    );
  };

  // Get category description
  const getCategoryDescription = (category) => {
    return (
      categoryDescriptions[category] ||
      "Digital experiences created around business requirements."
    );
  };

  return (
    <main className="success-stories-page">

      {/* =====================================
          HERO SECTION
      ===================================== */}

      <section className="success-hero">

        <div className="success-hero-content">

          <span className="success-eyebrow">
            SUCCESS STORIES
          </span>

          <h1>
            Real Projects.
            <br />
            Real Impact.
          </h1>

          <p>
            Explore how ClickIconic helps businesses build
            powerful websites, create better digital experiences
            and strengthen their online presence.
          </p>

          <button
            type="button"
            className="success-primary-btn"
            onClick={() =>
              document
                .getElementById("success-projects")
                ?.scrollIntoView({
                  behavior: "smooth",
                  block: "start",
                })
            }
          >
            View Our Work <span>→</span>
          </button>

        </div>

        <div className="success-hero-image">

          <img
            src={HERO_IMAGE}
            alt="Professional workspace showing website development"
            fetchPriority="high"
          />

          <div className="success-hero-image-overlay">
            <span>Your Success</span>
            <span>Our Goal</span>
          </div>

        </div>

      </section>


      {/* =====================================
          PROJECT FILTERS AND PROJECT CARDS
      ===================================== */}

      <section
        className="success-projects-section"
        id="success-projects"
      >

        <div className="success-category-filters">

          {portfolioCategories.map((category) => (

            <button
              type="button"
              key={category}
              className={`success-filter-btn ${
                activeCategory === category ? "active" : ""
              }`}
              onClick={() => handleCategoryChange(category)}
            >

              <span className="success-filter-icon">
                {categoryIcons[category] || "◈"}
              </span>

              {category}

            </button>

          ))}

        </div>


        {/* PROJECT CARDS */}

        {filteredProjects.length > 0 ? (

          <div className="success-project-grid">

            {filteredProjects.map((project) => (

              <article
                className="success-project-card"
                key={project.id}
              >

                <div className="success-project-image">

                  <img
                    src={project.image}
                    alt={`${project.title} website`}
                    loading="lazy"
                  />

                  <span className="success-project-category">

                    <span>
                      {categoryIcons[project.category] || "◈"}
                    </span>

                    {project.category}

                  </span>

                </div>


                <div className="success-project-info">

                  <h3>{project.title}</h3>

                  <p>
                    {getProjectDescription(project)}
                  </p>

                  <button
                    type="button"
                    className="success-project-link"
                    onClick={() => handleProjectInquiry(project)}
                  >
                    Discuss Project <span>→</span>
                  </button>

                </div>

              </article>

            ))}

          </div>

        ) : (

          <div className="success-empty-state">

            <h3>No Projects Available</h3>

            <p>
              Projects in this category will appear here
              as they are added to our portfolio.
            </p>

          </div>

        )}

      </section>


      {/* =====================================
          PORTFOLIO STATISTICS
      ===================================== */}

      <section className="success-stats-section">

        <div className="success-stat">

          <span className="success-stat-icon">▣</span>

          <div>
            <strong>{portfolioProjects.length}</strong>
            <p>Portfolio Projects</p>
          </div>

        </div>


        <div className="success-stat">

          <span className="success-stat-icon">✈</span>

          <div>
            <strong>
              {portfolioProjects.filter(
                (project) => project.category === "Travel & Tourism"
              ).length}
            </strong>

            <p>Travel Projects</p>
          </div>

        </div>


        <div className="success-stat">

          <span className="success-stat-icon">♟</span>

          <div>
            <strong>
              {portfolioProjects.filter(
                (project) =>
                  project.category === "Workforce & Recruitment"
              ).length}
            </strong>

            <p>Workforce Projects</p>
          </div>

        </div>


        <div className="success-stat">

          <span className="success-stat-icon">⚙</span>

          <div>
            <strong>
              {portfolioProjects.filter(
                (project) =>
                  project.category === "Industrial & Engineering"
              ).length}
            </strong>

            <p>Engineering Projects</p>
          </div>

        </div>

      </section>


      {/* =====================================
          INDUSTRIES WE WORK WITH
      ===================================== */}

      <section className="success-testimonials-section">

        <div className="success-testimonials-content">

          <span className="success-eyebrow">
            OUR EXPERIENCE
          </span>

          <h2>
            Different Industries.
            <br />
            One Digital Focus.
          </h2>

          <p>
            Our portfolio brings together website projects
            across different industries. Each project reflects
            a different business, audience and set of requirements.
          </p>

          <button
            type="button"
            className="success-primary-btn"
            onClick={() =>
              document
                .getElementById("success-projects")
                ?.scrollIntoView({
                  behavior: "smooth",
                  block: "start",
                })
            }
          >
            Explore Our Projects <span>→</span>
          </button>

        </div>


        <div className="success-industry-list">

          {categoryCounts.map((category) => (

            <button
              type="button"
              className="success-industry-item"
              key={category.name}
              onClick={() => {
                handleCategoryChange(category.name);

                document
                  .getElementById("success-projects")
                  ?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                  });
              }}
            >

              <span className="success-industry-icon">
                {categoryIcons[category.name] || "◈"}
              </span>

              <span className="success-industry-name">
                {category.name}

                <small>
                  {getCategoryDescription(category.name)}
                </small>
              </span>

              <strong>
                {category.count}
              </strong>

              <span className="success-industry-arrow">
                →
              </span>

            </button>

          ))}

        </div>

      </section>


      {/* =====================================
          FINAL CTA
      ===================================== */}

      <section className="success-bottom-cta">

        <div className="success-bottom-cta-content">

          <h2>
            Let’s Build a Website
            <br />
            That Moves Your Business Forward
          </h2>

          <p>
            Ready to discuss your project? Get in touch
            with our team today.
          </p>

        </div>

        <button
          type="button"
          className="success-cta-btn"
          onClick={handleWhatsApp}
        >
          Start Your Project <span>→</span>
        </button>

      </section>

    </main>
  );
}

export default SuccessStories;
