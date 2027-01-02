
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";
import "./Showcase.css";

// FETCH DESIGNS FROM SUPABASE DATABASE
async function getShowcaseImages() {
  const { data, error } = await supabase
    .from("showcase_designs")
    .select("id, created_at, title, image_url, category, status")
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(
      `Unable to load showcase designs: ${error.message}`
    );
  }

  const projects = (data || []).map((design) => {
    const normalizedStatus = String(
      design.status || "New"
    ).trim().toLowerCase();

    return {
      id: design.id,
      title: design.title,
      category: design.category || "Others",
      image: design.image_url,
      status:
        normalizedStatus === "sold" ? "Sold" : "Available",
      createdAt: design.created_at,
    };
  });

  console.log("Showcase designs:", projects);

  return projects;
}

function Showcase() {
  const navigate = useNavigate();

  const [projects, setProjects] = useState([]);
  const [selectedCategory, setSelectedCategory] =
    useState("All Designs");
  const [searchTerm, setSearchTerm] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // LOAD PROJECTS FROM SUPABASE
  useEffect(() => {
    let isMounted = true;

    async function loadProjects() {
      try {
        setLoading(true);
        setError("");

        const images = await getShowcaseImages();

        if (isMounted) {
          setProjects(images);
        }
      } catch (err) {
        console.error("Showcase loading error:", err);

        if (isMounted) {
          setError(
            "Unable to load designs right now. Please try again."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadProjects();

    return () => {
      isMounted = false;
    };
  }, []);

  // DYNAMIC CATEGORIES FROM DATABASE
  const categories = useMemo(() => {
    const availableCategories = [
      ...new Set(
        projects
          .map((project) => project.category)
          .filter(
            (category) =>
              category && category !== "Others"
          )
      ),
    ].sort((a, b) => a.localeCompare(b));

    return ["All Designs", ...availableCategories];
  }, [projects]);

  // CATEGORY AND SEARCH FILTERING
  const filteredProjects = useMemo(() => {
    const categoryProjects =
      selectedCategory === "All Designs"
        ? projects.slice(0, 3)
        : projects.filter(
            (project) =>
              project.category === selectedCategory
          );

    return categoryProjects.filter((project) =>
      `${project.title} ${project.category}`
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
    );
  }, [projects, selectedCategory, searchTerm]);

  // RESET CAROUSEL WHEN FILTER CHANGES
  useEffect(() => {
    setActiveIndex(0);
  }, [selectedCategory, searchTerm]);

  // PREVIOUS PROJECT
  const goToPrevious = () => {
    setActiveIndex((current) =>
      current === 0
        ? filteredProjects.length - 1
        : current - 1
    );
  };

  // NEXT PROJECT
  const goToNext = () => {
    setActiveIndex((current) =>
      current === filteredProjects.length - 1
        ? 0
        : current + 1
    );
  };

  const activeProject = filteredProjects[activeIndex];

  const previousProject =
    filteredProjects.length > 1
      ? filteredProjects[
          (activeIndex - 1 + filteredProjects.length) %
            filteredProjects.length
        ]
      : null;

  const nextProject =
    filteredProjects.length > 1
      ? filteredProjects[
          (activeIndex + 1) % filteredProjects.length
        ]
      : null;

  // OPEN AVAILABLE OR SOLD DESIGN DETAILS PAGE
  const openProjectDetails = (project) => {
    if (!project) return;

    const pageType =
      project.status === "Sold" ? "sold" : "available";

    navigate(`/showcase/${pageType}/${project.id}`);
  };

  // SCROLL TO PROJECTS
  const scrollToProjects = () => {
    document
      .getElementById("discover-projects")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  const whatsappMessage = encodeURIComponent(
    "Hello ClickIconic, I would like to discuss a website design."
  );

  // WEBSITE HERO PREVIEW IMAGE STYLE
  const heroPreviewStyle = {
    width: "100%",
    height: "100%",
    display: "block",
    objectFit: "cover",
    objectPosition: "top center",
  };

  return (
    <main className="showcase-page">

      {/* HERO SECTION */}
      <section className="showcase-hero">
        <div className="showcase-hero-content">
          <span className="showcase-eyebrow">
            OUR PORTFOLIO
          </span>

          <h1>
            Explore Our
            <br />
            Website Showcase
          </h1>

          <p>
            Discover innovative, high-performance websites
            <br className="desktop-break" />
            we've designed for businesses worldwide.
          </p>

          <button
            className="showcase-black-btn"
            onClick={scrollToProjects}
          >
            View All Projects <span>→</span>
          </button>

          <div className="showcase-stats">

            <div className="showcase-stat">
              <span className="stat-icon">✧</span>
              <div>
                <strong>Creative</strong>
                <small>Modern Designs</small>
              </div>
            </div>

            <div className="showcase-stat">
              <span className="stat-icon">◇</span>
              <div>
                <strong>Business</strong>
                <small>Focused Solutions</small>
              </div>
            </div>

            <div className="showcase-stat">
              <span className="stat-icon">◎</span>
              <div>
                <strong>Responsive</strong>
                <small>Across All Devices</small>
              </div>
            </div>

          </div>
        </div>

        <div className="showcase-hero-visual">
          <div className="showcase-hero-badge">
            <span>☆</span>
            <div>
              <strong>Premium Design.</strong>
              <strong>Real Impact.</strong>
            </div>
          </div>

          <div className="showcase-hero-device">
            <div className="showcase-device-top">
              <strong>◉ ClickIconic</strong>
              <span>
                Home &nbsp; About &nbsp; Services &nbsp; Contact
              </span>
            </div>

            <div className="showcase-device-screen">
              <div className="showcase-device-copy">
                <h2>
                  Building
                  <br />
                  A Stronger
                  <br />
                  Tomorrow
                </h2>
                <span>Explore More →</span>
              </div>
            </div>
          </div>

          <div className="showcase-hero-plant">✳</div>
        </div>
      </section>

      {/* DYNAMIC PROJECT FILTERS */}
      <section className="showcase-filter-section">
        <div className="showcase-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={`showcase-filter ${
                selectedCategory === category ? "active" : ""
              }`}
              onClick={() => setSelectedCategory(category)}
            >
              <span>
                {category === "All Designs" ? "▦" : "✈"}
              </span>

              {category}
            </button>
          ))}
        </div>

        <div className="showcase-search">
          <span>⌕</span>

          <input
            type="search"
            placeholder="Search designs..."
            value={searchTerm}
            onChange={(event) =>
              setSearchTerm(event.target.value)
            }
          />
        </div>
      </section>

      {/* DISCOVER PROJECTS */}
      <section
        className="showcase-projects"
        id="discover-projects"
      >
        <div className="showcase-project-heading">
          <div>
            <span className="showcase-eyebrow">
              OUR PROJECTS
            </span>

            <h2>Discover Our Latest Creations</h2>
          </div>

          {!loading && filteredProjects.length > 0 && (
            <div className="showcase-carousel-controls">
              <button
                onClick={goToPrevious}
                aria-label="Previous project"
              >
                ←
              </button>

              <button
                onClick={goToNext}
                aria-label="Next project"
              >
                →
              </button>

              <span>
                {activeIndex + 1} / {filteredProjects.length}
              </span>
            </div>
          )}
        </div>

        {loading ? (
          <div className="showcase-message">
            <div className="showcase-loader" />
            <p>Discovering our latest designs...</p>
          </div>
        ) : error ? (
          <div className="showcase-message">
            <p>{error}</p>
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="showcase-message">
            <h3>No designs found</h3>
            <p>
              Try another category or search term.
            </p>
          </div>
        ) : (
          <>
            <div className="showcase-carousel">

              {/* PREVIOUS DESIGN */}
              {previousProject && (
                <button
                  className="showcase-side-project showcase-previous"
                  onClick={() =>
                    openProjectDetails(previousProject)
                  }
                  aria-label={`View ${previousProject.title} design details`}
                >
                  <img
                    src={previousProject.image}
                    alt={`${previousProject.title} hero preview`}
                    style={heroPreviewStyle}
                    loading="lazy"
                  />
                </button>
              )}

              {/* MAIN DESIGN */}
              <button
                className="showcase-main-project"
                onClick={() =>
                  openProjectDetails(activeProject)
                }
                aria-label={`View ${activeProject.title} design details`}
              >
                <img
                  src={activeProject.image}
                  alt={`${activeProject.title} hero section preview`}
                  style={heroPreviewStyle}
                  fetchPriority="high"
                />
              </button>

              {/* NEXT DESIGN */}
              {nextProject && (
                <button
                  className="showcase-side-project showcase-next"
                  onClick={() =>
                    openProjectDetails(nextProject)
                  }
                  aria-label={`View ${nextProject.title} design details`}
                >
                  <img
                    src={nextProject.image}
                    alt={`${nextProject.title} hero preview`}
                    style={heroPreviewStyle}
                    loading="lazy"
                  />
                </button>
              )}

              {/* PROJECT INFORMATION */}
              <div className="showcase-project-info">

                <span
                  className={`showcase-available ${
                    activeProject.status === "Sold"
                      ? "is-sold"
                      : ""
                  }`}
                >
                  <i />
                  {activeProject.status}
                </span>

                <h3>{activeProject.title}</h3>

                <p>
                  {activeProject.category} website design
                </p>

                <ul>
                  <li>Modern UI/UX</li>
                  <li>Fully Responsive</li>
                  <li>SEO Optimized</li>
                </ul>

                <button
                  className="showcase-black-btn"
                  onClick={() =>
                    openProjectDetails(activeProject)
                  }
                >
                  View Details <span>→</span>
                </button>

              </div>
            </div>

            {/* CAROUSEL DOTS */}
            <div className="showcase-carousel-dots">
              {filteredProjects.map((project, index) => (
                <button
                  key={project.id}
                  className={
                    activeIndex === index ? "active" : ""
                  }
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Go to project ${index + 1}`}
                />
              ))}
            </div>
          </>
        )}
      </section>

      {/* PROCESS SECTION */}
      <section className="showcase-process">
        <div className="showcase-process-intro">
          <span className="showcase-eyebrow">
            OUR PROJECTS
          </span>

          <h2>
            From Inspiration
            <br />
            to Impact
          </h2>

          <p>
            Turn your vision into a powerful online presence
            with our simple and seamless process.
          </p>

          <a
            href={`https://wa.me/918114180041?text=${whatsappMessage}`}
            target="_blank"
            rel="noreferrer"
          >
            Learn More →
          </a>
        </div>

        <div className="showcase-process-step">
          <span className="process-number">01</span>
          <span className="process-icon">⌕</span>
          <h3>Explore Designs</h3>
          <p>
            Browse our portfolio and find the perfect fit.
          </p>
        </div>

        <span className="process-arrow">›</span>

        <div className="showcase-process-step">
          <span className="process-number">02</span>
          <span className="process-icon">♧</span>
          <h3>Choose a Plan</h3>
          <p>
            Select a package that suits your needs.
          </p>
        </div>

        <span className="process-arrow">›</span>

        <div className="showcase-process-step">
          <span className="process-number">03</span>
          <span className="process-icon">➤</span>
          <h3>Send Your Inquiry</h3>
          <p>
            Get in touch and let's bring your vision to life.
          </p>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="showcase-bottom-cta">
        <div className="showcase-cta-image" />

        <div className="showcase-cta-content">
          <span>HAVE A PROJECT IN MIND?</span>

          <h2>
            Let's Create Something
            <br />
            That Sets You Apart.
          </h2>
        </div>

        <a
          href={`https://wa.me/918114180041?text=${whatsappMessage}`}
          target="_blank"
          rel="noreferrer"
          className="showcase-black-btn"
        >
          Discuss a Custom Project <span>→</span>
        </a>
      </section>

    </main>
  );
}

export default Showcase;
