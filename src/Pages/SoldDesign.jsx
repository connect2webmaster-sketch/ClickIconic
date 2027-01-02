
import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { supabase } from "../lib/supabase";
import "./SoldDesign.css";

const WHATSAPP_NUMBER = "918114180041";

const featureItems = [
  {
    title: "Visual Storytelling",
    description:
      "Captivating imagery that brings the brand experience to life.",
    icon: "▣",
    image:
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=700&q=85",
  },
  {
    title: "User Experience",
    description:
      "Intuitive navigation for a smooth browsing experience.",
    icon: "↗",
    image:
      "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=700&q=85",
  },
  {
    title: "Responsive Design",
    description:
      "A consistent experience across desktop, tablet and mobile.",
    icon: "▯",
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=700&q=85",
  },
];

function getCategoryAndCountry(category = "") {
  const parts = category.split("|").map((item) => item.trim());

  return {
    category: parts[0] || "Website Design",
    country: parts[1] || "",
  };
}

export default function SoldDesign() {
  const { id } = useParams();
  const navigate = useNavigate();
  const carouselRef = useRef(null);

  const [design, setDesign] = useState(null);
  const [availableDesigns, setAvailableDesigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [device, setDevice] = useState("desktop");

  // FETCH SELECTED SOLD DESIGN
  useEffect(() => {
    let isMounted = true;

    async function fetchDesign() {
      setLoading(true);
      setError("");

      const { data, error } = await supabase
        .from("showcase_designs")
        .select("id, title, image_url, category, status")
        .eq("id", id)
        .maybeSingle();

      if (!isMounted) return;

      if (error) {
        setError("Unable to load this design. Please try again.");
      } else if (!data) {
        setError("Design not found.");
      } else if (
        String(data.status || "").trim().toLowerCase() !== "sold"
      ) {
        navigate(`/showcase/available/${data.id}`, {
          replace: true,
        });
      } else {
        setDesign(data);
      }

      setLoading(false);
    }

    fetchDesign();

    return () => {
      isMounted = false;
    };
  }, [id, navigate]);

  // FETCH AVAILABLE DESIGNS FOR EXPLORE MORE DESIGNS
  useEffect(() => {
    let isMounted = true;

    async function fetchAvailableDesigns() {
      const { data, error } = await supabase
        .from("showcase_designs")
        .select("id, title, image_url, category, status, created_at")
        .order("created_at", { ascending: false });

      if (!isMounted || error || !data) return;

      const available = data.filter(
        (item) =>
          String(item.status || "").trim().toLowerCase() !== "sold"
      );

      setAvailableDesigns(available);
    }

    fetchAvailableDesigns();

    return () => {
      isMounted = false;
    };
  }, []);

  const { category, country } = getCategoryAndCountry(
    design?.category || ""
  );

  const whatsappMessage = encodeURIComponent(
    `Hello ClickIconic, I viewed your sold design "${design?.title || ""}" (Reference #${design?.id || ""}). I would like to discuss creating a similar website for my business.`
  );

  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`;

  function scrollCarousel(direction) {
    if (!carouselRef.current) return;

    const amount = carouselRef.current.clientWidth * 0.8;

    carouselRef.current.scrollBy({
      left: direction === "next" ? amount : -amount,
      behavior: "smooth",
    });
  }

  if (loading) {
    return (
      <div className="sold-message">
        <div className="sold-loader" />
        <p>Loading sold design...</p>
      </div>
    );
  }

  if (error || !design) {
    return (
      <div className="sold-message">
        <h2>{error || "Design not found."}</h2>

        <button onClick={() => navigate("/showcase")}>
          Back to Showcase
        </button>
      </div>
    );
  }

  const previewWidth = {
    desktop: "100%",
    tablet: "768px",
    mobile: "390px",
  };

  return (
    <div className="sold-page">

      {/* BREADCRUMB */}
      <div className="sold-breadcrumb">
        <button onClick={() => navigate("/")}>⌂ Home</button>
        <span>›</span>
        <button onClick={() => navigate("/showcase")}>
          Showcase
        </button>
        <span>›</span>
        <span>{design.title}</span>
      </div>

      {/* MAIN DESIGN PREVIEW AND INFORMATION */}
      <section className="sold-main-section">

        {/* WEBSITE PREVIEW */}
        <div className="sold-preview-column">
          <div
            className={`sold-preview-frame ${device}`}
            style={{
              width: previewWidth[device],
              maxWidth: "100%",
            }}
          >
            {design.image_url ? (
              <img
                src={design.image_url}
                alt={`${design.title} website design`}
              />
            ) : (
              <div className="sold-preview-empty">
                Website preview is not available.
              </div>
            )}
          </div>

          <p className="sold-preview-hint">
            Scroll inside the preview to explore the complete website design.
          </p>

          {/* DEVICE CONTROLS */}
          <div className="sold-device-controls">
            <button
              className={device === "desktop" ? "active" : ""}
              onClick={() => setDevice("desktop")}
            >
              <span>▣</span> Desktop
            </button>

            <button
              className={device === "tablet" ? "active" : ""}
              onClick={() => setDevice("tablet")}
            >
              <span>▤</span> Tablet
            </button>

            <button
              className={device === "mobile" ? "active" : ""}
              onClick={() => setDevice("mobile")}
            >
              <span>▯</span> Mobile
            </button>
          </div>
        </div>

        {/* SOLD DESIGN INFORMATION */}
        <aside className="sold-design-info">

          <div className="sold-status-badge">
            <span>×</span>
            This Design Has Been Sold
          </div>

          <h1>{design.title}</h1>

          <div className="sold-design-category">
            <span>✈</span>
            <span>{category}</span>

            {country && (
              <>
                <i />
                <span>{country}</span>
              </>
            )}
          </div>

          <p className="sold-design-description">
            A professionally designed website concept with a modern
            user interface, compelling visuals and easy navigation.
            This design has been sold and is no longer available
            for purchase.
          </p>

          <div className="sold-reference">
            <div>
              <span>Design Reference</span>
              <strong>#{design.id}</strong>
            </div>

            {design.image_url && (
              <a
                href={design.image_url}
                target="_blank"
                rel="noopener noreferrer"
                className="sold-open-design-button"
              >
                <span>↗</span>
                <span>View Full Design Image</span>
              </a>
            )}
          </div>

          <div className="sold-information-box">
            <div className="sold-information-icon">i</div>

            <div>
              <h3>This Design Has Been Sold</h3>

              <p>
                This concept remains in our showcase for reference,
                but pricing plans and new orders are no longer
                available for this design.
              </p>
            </div>
          </div>
        </aside>
      </section>

      {/* SIMILAR PROJECT CTA */}
      <section className="sold-similar-cta">
        <div className="sold-cta-icon">
          <span>✓</span>
        </div>

        <div className="sold-cta-divider" />

        <div className="sold-cta-content">
          <h2>Like this design?</h2>

          <p>
            Let's create something similar for your business.
          </p>
        </div>

        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="sold-cta-button"
        >
          Discuss a Similar Project <span>→</span>
        </a>
      </section>

      {/* EXPLORE MORE AVAILABLE DESIGNS */}
      <section className="sold-explore-section">

        <div className="sold-explore-heading">
          <div>
            <h2>Explore More Designs</h2>

            <p>
              Discover other premium website designs in our showcase.
            </p>
          </div>

          <button
            className="sold-view-all-button"
            onClick={() => navigate("/showcase")}
          >
            View All Projects <span>→</span>
          </button>
        </div>

        <div className="sold-carousel-wrapper">

          <button
            className="sold-carousel-arrow sold-carousel-prev"
            onClick={() => scrollCarousel("prev")}
            aria-label="Previous designs"
          >
            ‹
          </button>

          <div
            className="sold-design-carousel"
            ref={carouselRef}
          >
            {availableDesigns.length > 0 ? (
              availableDesigns.map((item) => {
                const itemDetails = getCategoryAndCountry(
                  item.category || ""
                );

                return (
                  <article
                    className="sold-design-card"
                    key={item.id}
                    onClick={() =>
                      navigate(`/showcase/available/${item.id}`)
                    }
                  >
                    <div className="sold-card-image">
                      <img
                        src={item.image_url}
                        alt={item.title}
                        loading="lazy"
                      />

                      <span className="sold-card-available-badge">
                        <i /> Available
                      </span>

                      <div className="sold-card-bottom">
                        <span>
                          {itemDetails.category}
                        </span>

                        <span className="sold-card-divider">|</span>

                        <span>#{item.id}</span>
                      </div>
                    </div>

                    <div className="sold-card-details">
                      <h3>{item.title}</h3>
                      <p>
                        {itemDetails.country || itemDetails.category}
                      </p>
                    </div>
                  </article>
                );
              })
            ) : (
              <div className="sold-no-designs">
                No other available designs at the moment.
              </div>
            )}
          </div>

          <button
            className="sold-carousel-arrow sold-carousel-next"
            onClick={() => scrollCarousel("next")}
            aria-label="Next designs"
          >
            ›
          </button>

        </div>

        <div className="sold-carousel-indicator">
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
      </section>

      {/* BEHIND THE DESIGN */}
      <section
        className="sold-behind-section"
        id="sold-features"
      >
        <div className="sold-behind-intro">
          <span className="sold-eyebrow">
            BEHIND THE DESIGN
          </span>

          <h2>
            A Closer Look at What Makes This Design Special
          </h2>

          <p>
            From stunning visuals to seamless user experience,
            this design is crafted to inspire and engage.
          </p>

          <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
            Explore Similar Features <span>→</span>
          </a>
        </div>

        <div className="sold-feature-grid">
          {featureItems.map((feature) => (
            <article
              className="sold-feature-card"
              key={feature.title}
            >
              <img
                src={feature.image}
                alt={feature.title}
                loading="lazy"
              />

              <h3>
                <span>{feature.icon}</span>
                {feature.title}
              </h3>

              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

    </div>
  );
}
