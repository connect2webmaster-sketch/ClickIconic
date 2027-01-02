
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";
import "./AvailableDesign.css";

const packages = [
  {
    id: "starter",
    name: "Starter",
    icon: "☆",
    priceUSD: 250,
    description:
      "For small businesses focused on one country, destination or core service.",
    pages: [
      "6 Main Website Pages",
      "Up to 3 Category / Destination Pages",
      "Up to 5 Itinerary Pages",
      "Responsive Desktop, Tablet & Mobile Design",
      "WordPress Website Development",
    ],
  },
  {
    id: "business",
    name: "Business",
    icon: "♛",
    priceUSD: 500,
    description:
      "For growing businesses promoting multiple destinations, activities and services.",
    pages: [
      "8 Main Website Pages",
      "Up to 8 Category / Destination Pages",
      "Up to 12 Itinerary Pages",
      "Responsive Desktop, Tablet & Mobile Design",
      "WordPress Website Development",
      "Standard Payment Gateway Integration",
    ],
    popular: true,
  },
  {
    id: "premium",
    name: "Premium",
    icon: "◇",
    priceUSD: 700,
    description:
      "For established businesses with multiple services and a larger portfolio.",
    pages: [
      "10 Main Website Pages",
      "Up to 15 Category / Destination Pages",
      "Up to 20 Itinerary Pages",
      "Responsive Desktop, Tablet & Mobile Design",
      "WordPress Website Development",
      "Standard Payment Gateway Integration",
    ],
  },
];

const PAYMENT_GATEWAY_PRICE_USD = 50;

const terms = [
  {
    title: "Platform: WordPress",
    detail:
      "The website will be developed using WordPress. The client will receive access to the agreed website administration features.",
  },
  {
    title: "Design: Custom-designed for your brand",
    detail:
      "The selected design will be adapted with your brand identity, logo, colours, images and business content.",
  },
  {
    title: "Content & Revisions",
    detail:
      "The client will provide the required business information and content. Design revisions will be handled within the agreed project scope.",
  },
  {
    title: "Hosting and Domain",
    detail:
      "Domain and hosting arrangements will be discussed and confirmed before project development begins.",
  },
  {
    title: "Payment Milestones",
    detail:
      "Project payment milestones and the payment schedule will be shared and agreed before development starts.",
  },
  {
    title: "Timeline & Deployment",
    detail:
      "The project timeline will be confirmed after receiving the required content and project information.",
  },
];

function getCategoryAndCountry(category = "") {
  const parts = category.split("|").map((item) => item.trim());

  return {
    category: parts[0] || "Website Design",
    country: parts[1] || "",
  };
}

function formatCurrency(amount, currency) {
  try {
    return new Intl.NumberFormat(undefined, {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(amount);
  } catch {
    return `$${amount}`;
  }
}

export default function AvailableDesign() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [design, setDesign] = useState(null);
  const [availableDesigns, setAvailableDesigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [device, setDevice] = useState("desktop");
  const [selectedPackage, setSelectedPackage] = useState("business");
  const [openTerm, setOpenTerm] = useState(null);
  const [showPaymentDetails, setShowPaymentDetails] = useState(false);
  const [showInquiry, setShowInquiry] = useState(false);

  // INQUIRY FORM
  const [inquiryForm, setInquiryForm] = useState({
    fullName: "",
    email: "",
    whatsapp: "",
    businessName: "",
    requirements: "",
  });

  const [formMessage, setFormMessage] = useState("");

  // LIVE CURRENCY
  const [currency, setCurrency] = useState("USD");
  const [exchangeRate, setExchangeRate] = useState(1);
  const [currencyLoading, setCurrencyLoading] = useState(true);

  // FETCH SELECTED DESIGN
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
        String(data.status || "").trim().toLowerCase() === "sold"
      ) {
        navigate(`/showcase/sold/${data.id}`, { replace: true });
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

  // FETCH ALL AVAILABLE DESIGNS FOR PREVIOUS / NEXT
  useEffect(() => {
    let isMounted = true;

    async function fetchAvailableDesigns() {
      const { data, error } = await supabase
        .from("showcase_designs")
        .select("id, title, created_at, status")
        .order("created_at", { ascending: true });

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

  // DETECT VISITOR COUNTRY AND GET LIVE EXCHANGE RATE
  useEffect(() => {
    let isMounted = true;

    async function fetchCurrency() {
      try {
        const locationResponse = await fetch("https://ipapi.co/json/");

        if (!locationResponse.ok) {
          throw new Error("Country detection failed");
        }

        const locationData = await locationResponse.json();
        const visitorCurrency = locationData.currency;

        if (!visitorCurrency || visitorCurrency === "USD") {
          if (isMounted) {
            setCurrency("USD");
            setExchangeRate(1);
          }
          return;
        }

        const rateResponse = await fetch(
          "https://open.er-api.com/v6/latest/USD"
        );

        if (!rateResponse.ok) {
          throw new Error("Exchange rate unavailable");
        }

        const rateData = await rateResponse.json();
        const liveRate = rateData?.rates?.[visitorCurrency];

        if (liveRate && isMounted) {
          setCurrency(visitorCurrency);
          setExchangeRate(liveRate);
        }
      } catch (err) {
        console.error("Currency conversion error:", err);

        if (isMounted) {
          setCurrency("USD");
          setExchangeRate(1);
        }
      } finally {
        if (isMounted) {
          setCurrencyLoading(false);
        }
      }
    }

    fetchCurrency();

    return () => {
      isMounted = false;
    };
  }, []);

  const selectedPlan =
    packages.find((item) => item.id === selectedPackage) ||
    packages[1];

  const { category, country } = getCategoryAndCountry(
    design?.category || ""
  );

  const getPrice = (usdPrice) => {
    return formatCurrency(usdPrice * exchangeRate, currency);
  };

  // PREVIOUS / NEXT DESIGN
  const currentIndex = availableDesigns.findIndex(
    (item) => String(item.id) === String(id)
  );

  const previousDesign =
    currentIndex > 0 ? availableDesigns[currentIndex - 1] : null;

  const nextDesign =
    currentIndex >= 0 &&
    currentIndex < availableDesigns.length - 1
      ? availableDesigns[currentIndex + 1]
      : null;

  function continueWithPlan() {
    setFormMessage("");
    setShowInquiry(true);
  }

  function closeInquiry() {
    setShowInquiry(false);
    setFormMessage("");
  }

  function handleInquirySubmit(event) {
    event.preventDefault();

    setFormMessage(
      "Your details have been validated. Inquiry submission will be available once email integration is connected."
    );
  }

  if (loading) {
    return (
      <div className="available-message">
        <div className="available-loader" />
        <p>Loading website design...</p>
      </div>
    );
  }

  if (error || !design) {
    return (
      <div className="available-message">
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
    <div className="available-page">
      {/* BREADCRUMB */}
      <div className="available-breadcrumb">
        <button onClick={() => navigate("/")}>⌂ Home</button>
        <span>›</span>
        <button onClick={() => navigate("/showcase")}>
          Showcase
        </button>
        <span>›</span>
        <span>{design.title}</span>
      </div>

      {/* DESIGN PREVIEW */}
      <section className="available-design-top">
        <div className="available-preview-column">
          <div
            className={`available-preview-frame ${device}`}
            style={{
              width: previewWidth[device],
              maxWidth: "100%",
              height: "min(75vh, 900px)",
              overflowY: "auto",
              overflowX: "hidden",
              margin: "0 auto",
            }}
          >
            <img
              src={design.image_url}
              alt={`${design.title} complete website design`}
              style={{
                display: "block",
                width: "100%",
                height: "auto",
                objectFit: "contain",
                objectPosition: "top",
              }}
            />
          </div>

          <p className="available-preview-hint">
            Scroll inside the preview to explore the complete website design.
          </p>

          {/* DEVICE CONTROLS */}
          <div className="available-device-controls">
            <button
              className={device === "desktop" ? "active" : ""}
              onClick={() => setDevice("desktop")}
            >
              ▣ Desktop
            </button>

            <button
              className={device === "tablet" ? "active" : ""}
              onClick={() => setDevice("tablet")}
            >
              ▣ Tablet
            </button>

            <button
              className={device === "mobile" ? "active" : ""}
              onClick={() => setDevice("mobile")}
            >
              ▯ Mobile
            </button>
          </div>

          {/* PREVIOUS / NEXT DESIGN */}
          <div className="available-design-navigation">
            <button
              disabled={!previousDesign}
              onClick={() =>
                previousDesign &&
                navigate(`/showcase/available/${previousDesign.id}`)
              }
            >
              ← Previous Design
            </button>

            <span>
              {currentIndex >= 0
                ? `${currentIndex + 1} / ${availableDesigns.length}`
                : ""}
            </span>

            <button
              disabled={!nextDesign}
              onClick={() =>
                nextDesign &&
                navigate(`/showcase/available/${nextDesign.id}`)
              }
            >
              Next Design →
            </button>
          </div>
        </div>

        {/* DESIGN INFORMATION */}
        <aside className="available-design-info">
          <span className="available-status">
            <i /> Available for Selection
          </span>

          <h1>{design.title}</h1>

          <div className="available-category">
            <span>✈</span>
            <span>{category}</span>

            {country && (
              <>
                <i />
                <span>{country}</span>
              </>
            )}
          </div>

          <p className="available-description">
            A professionally designed website concept with a modern user
            interface, compelling visuals and easy navigation. This design
            can be customised for your business and brand.
          </p>

          <div className="available-highlights">
            <h3>Key Highlights</h3>
            <ul>
              <li>Modern & Responsive Design</li>
              <li>Professional Website Layout</li>
              <li>Engaging Content Sections</li>
              <li>Enquiry Ready Structure</li>
            </ul>
          </div>
        </aside>
      </section>

      {/* PACKAGES */}
      <section className="available-packages-section">
        <div className="available-package-heading">
          <div>
            <span className="available-eyebrow">
              WEBSITE DEVELOPMENT PACKAGES
            </span>

            <h2>Choose the Perfect Package</h2>

            <p>
              Custom WordPress website design and development for
              businesses looking to build a strong online presence.
            </p>

            <p className="available-currency-note">
              {currencyLoading
                ? "Checking your local currency..."
                : `Prices displayed in ${currency} using the latest available exchange rate.`}
            </p>
          </div>

          <div className="available-package-navigation">
            <span>←</span>
            <span>→</span>
            <small>1 / 3</small>
          </div>
        </div>

        <div className="available-package-grid">
          {packages.map((item) => (
            <article
              key={item.id}
              className={`available-package-card ${
                item.popular ? "popular" : ""
              } ${selectedPackage === item.id ? "selected" : ""}`}
            >
              {item.popular && (
                <span className="available-popular-badge">
                  Most Popular
                </span>
              )}

              <div className="available-package-title">
                <span className="available-package-icon">
                  {item.icon}
                </span>
                <h3>{item.name}</h3>
              </div>

              <div className="available-package-price">
                {getPrice(item.priceUSD)}
                <small>one-time</small>
              </div>

              <p className="available-package-description">
                {item.description}
              </p>

              <h4>What's Included</h4>

              <ul>
                {item.pages.map((page) => (
                  <li key={page}>{page}</li>
                ))}
              </ul>

              <button
                className="available-select-package"
                onClick={() => setSelectedPackage(item.id)}
              >
                {selectedPackage === item.id
                  ? "✓ Selected"
                  : `Choose ${item.name}`}
                {selectedPackage !== item.id && <span> →</span>}
              </button>
            </article>
          ))}
        </div>

        {/* CONTINUE AFTER PACKAGE SELECTION */}
        <div className="available-package-continue">
          <div className="available-package-continue-info">
            <span className="available-eyebrow">
              YOUR CURRENT SELECTION
            </span>

            <h3>{selectedPlan.name} Package</h3>

            <p>
              {getPrice(selectedPlan.priceUSD)} · One-time development package
            </p>
          </div>

          <button
            className="available-continue-button"
            onClick={continueWithPlan}
          >
            Continue with Selected Package <span>→</span>
          </button>
        </div>
      </section>

      {/* PAYMENT GATEWAY */}
      <section className="available-payment-strip">
        <div className="available-payment-icon">▣</div>

        <div className="available-payment-title">
          <h3>Standard Payment Gateway Integration</h3>

          <p>
            Optional {getPrice(PAYMENT_GATEWAY_PRICE_USD)} add-on
            for Starter; included in Business and Premium.
          </p>
        </div>

        <div className="available-payment-features">
          <span>✓ One supported gateway plugin setup</span>
          <span>✓ Basic checkout configuration</span>
        </div>

        <button
          onClick={() =>
            setShowPaymentDetails(!showPaymentDetails)
          }
        >
          {showPaymentDetails ? "Hide Details ↑" : "View Details →"}
        </button>
      </section>

      {showPaymentDetails && (
        <div className="available-payment-details">
          Payment gateway integration includes one supported payment
          gateway plugin setup and basic checkout configuration.
          Gateway provider charges, if any, are separate.
        </div>
      )}

      {/* TERMS AND CTA */}
      <section className="available-bottom-section">
        <div className="available-terms">
          <h3>COMMON TERMS & CONDITIONS</h3>

          <div className="available-terms-list">
            {terms.map((term, index) => (
              <div className="available-term" key={term.title}>
                <button
                  onClick={() =>
                    setOpenTerm(
                      openTerm === index ? null : index
                    )
                  }
                >
                  <span>{term.title}</span>
                  <span>
                    {openTerm === index ? "⌃" : "⌄"}
                  </span>
                </button>

                {openTerm === index && (
                  <p>{term.detail}</p>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="available-final-cta">
          <div className="available-final-cta-content">
            <h2>Ready to get started?</h2>

            <p>
              Your design and package are selected.
              <br />
              Continue to share your project details.
              <br />
              No payment is taken on this page.
            </p>

            <button onClick={continueWithPlan}>
              Continue with Selected Package →
            </button>
          </div>
        </div>
      </section>

      {/* INQUIRY MODAL */}
      {showInquiry && (
        <div
          className="available-inquiry-overlay"
          onClick={closeInquiry}
        >
          <div
            className="available-inquiry-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="available-inquiry-close"
              onClick={closeInquiry}
              aria-label="Close inquiry form"
            >
              ×
            </button>

            <span className="available-eyebrow">
              YOUR DESIGN SELECTION
            </span>

            <h2>Let's Make This Design Yours!</h2>

            <p className="available-inquiry-intro">
              Review your selected design and package before proceeding
              with your project inquiry.
            </p>

            {/* SELECTED DESIGN */}
            <div className="available-inquiry-summary">
              <h3>Selected Website Design</h3>

              <p>
                <strong>Design:</strong> {design.title}
              </p>

              <p>
                <strong>Design ID:</strong> {design.id}
              </p>

              <p>
                <strong>Status:</strong> Available
              </p>
            </div>

            {/* SELECTED PACKAGE */}
            <div className="available-inquiry-package">
              <span className="available-eyebrow">
                YOUR SELECTED PACKAGE
              </span>

              <div className="available-inquiry-package-heading">
                <div>
                  <h3>{selectedPlan.name} Package</h3>
                  <p>{selectedPlan.description}</p>
                </div>

                <strong>
                  {getPrice(selectedPlan.priceUSD)}
                </strong>
              </div>

              <div className="available-inquiry-package-features">
                <h4>What's Included</h4>

                <ul>
                  {selectedPlan.pages.map((page) => (
                    <li key={page}>
                      <span>✓</span>
                      <span>{page}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {selectedPlan.id === "starter" && (
                <p className="available-inquiry-addon">
                  Payment Gateway Integration is available as an
                  optional {getPrice(PAYMENT_GATEWAY_PRICE_USD)} add-on.
                </p>
              )}
            </div>

            {/* CONTACT FORM */}
            <div className="available-inquiry-form-section">
              <span className="available-eyebrow">
                YOUR CONTACT DETAILS
              </span>

              <h3>Tell Us About Your Business</h3>

              <p>
                Fill in your details and share a little about
                the website you want to build.
              </p>

              <form onSubmit={handleInquirySubmit}>
                <div className="available-inquiry-form-grid">
                  {/* FULL NAME */}
                  <div className="available-form-group">
                    <label htmlFor="inquiry-full-name">
                      Full Name <span>*</span>
                    </label>

                    <input
                      id="inquiry-full-name"
                      type="text"
                      placeholder="Enter your full name"
                      value={inquiryForm.fullName}
                      onChange={(event) => {
                        setInquiryForm({
                          ...inquiryForm,
                          fullName: event.target.value,
                        });
                        setFormMessage("");
                      }}
                      required
                    />
                  </div>

                  {/* EMAIL */}
                  <div className="available-form-group">
                    <label htmlFor="inquiry-email">
                      Email Address <span>*</span>
                    </label>

                    <input
                      id="inquiry-email"
                      type="email"
                      placeholder="Enter your email address"
                      value={inquiryForm.email}
                      onChange={(event) => {
                        setInquiryForm({
                          ...inquiryForm,
                          email: event.target.value,
                        });
                        setFormMessage("");
                      }}
                      required
                    />
                  </div>

                  {/* WHATSAPP */}
                  <div className="available-form-group">
                    <label htmlFor="inquiry-whatsapp">
                      WhatsApp Number <span>*</span>
                    </label>

                    <input
                      id="inquiry-whatsapp"
                      type="tel"
                      placeholder="Include country code"
                      value={inquiryForm.whatsapp}
                      onChange={(event) => {
                        setInquiryForm({
                          ...inquiryForm,
                          whatsapp: event.target.value,
                        });
                        setFormMessage("");
                      }}
                      required
                    />
                  </div>

                  {/* BUSINESS NAME */}
                  <div className="available-form-group">
                    <label htmlFor="inquiry-business">
                      Business Name
                    </label>

                    <input
                      id="inquiry-business"
                      type="text"
                      placeholder="Enter your business name"
                      value={inquiryForm.businessName}
                      onChange={(event) => {
                        setInquiryForm({
                          ...inquiryForm,
                          businessName: event.target.value,
                        });
                        setFormMessage("");
                      }}
                    />
                  </div>
                </div>

                {/* PROJECT REQUIREMENTS */}
                <div className="available-form-group available-form-full">
                  <label htmlFor="inquiry-requirements">
                    Project Requirements
                    <small> (Optional)</small>
                  </label>

                  <textarea
                    id="inquiry-requirements"
                    rows="5"
                    placeholder="Tell us about your business, website requirements, preferred features or any questions you have..."
                    value={inquiryForm.requirements}
                    onChange={(event) => {
                      setInquiryForm({
                        ...inquiryForm,
                        requirements: event.target.value,
                      });
                      setFormMessage("");
                    }}
                  />
                </div>

                {/* FORM MESSAGE */}
                {formMessage && (
                  <div
                    className="available-inquiry-form-message"
                    role="status"
                  >
                    {formMessage}
                  </div>
                )}

                {/* SUBMIT */}
                <button
                  type="submit"
                  className="available-continue-button available-inquiry-submit"
                >
                  Submit Design Inquiry <span>→</span>
                </button>
              </form>
            </div>

            {/* NEXT STEPS */}
            <div className="available-inquiry-next-steps">
              <h3>What happens next?</h3>

              <p>
                1. Share your contact and business details.
              </p>

              <p>
                2. Our team reviews your selected design and requirements.
              </p>

              <p>
                3. We contact you to discuss your project and next steps.
              </p>
            </div>

            <p className="available-inquiry-note">
              No payment is required at this stage. Submitting an inquiry
              does not confirm a purchase.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
