
import "./OurApproach.css";

const WHATSAPP_NUMBER = "918114180041";

const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hello ClickIconic, I would like to discuss a website project and get a project timeline."
)}`;

const processSteps = [
  {
    number: "01",
    icon: "⌕",
    title: "Discover & Understand",
    description: "We learn about your business, goals and audience.",
  },
  {
    number: "02",
    icon: "▣",
    title: "Plan & Strategise",
    description: "We create a tailored strategy and website plan.",
  },
  {
    number: "03",
    icon: "✎",
    title: "Design & Develop",
    description: "We bring your vision to life with modern design.",
  },
  {
    number: "04",
    icon: "✓",
    title: "Review & Refine",
    description: "You review, we refine until it's perfect.",
  },
  {
    number: "05",
    icon: "🚀",
    title: "Launch & Support",
    description: "We launch your site and provide ongoing support.",
  },
];

const timelineSteps = [
  {
    number: "01",
    title: "Planning & Research",
    duration: "1–2 Weeks",
    description:
      "We understand your business, analyse competitors and define project goals.",
  },
  {
    number: "02",
    title: "Design Phase",
    duration: "1–2 Weeks",
    description: "We create design concepts and get your approval.",
  },
  {
    number: "03",
    title: "Development",
    duration: "2–4 Weeks",
    description: "We build your website with modern features.",
  },
  {
    number: "04",
    title: "Testing & Review",
    duration: "1 Week",
    description: "We test across devices and browsers, and refine.",
  },
  {
    number: "05",
    title: "Launch",
    duration: "As per Plan",
    description: "Your website goes live and we provide handover support.",
  },
];

const responsibilities = [
  "Share your business goals and requirements.",
  "Provide content (text, images, branding).",
  "Review designs and give feedback within the agreed timeline.",
  "Approve final version for launch.",
];

const commitments = [
  "Delivering high-quality, modern and responsive websites.",
  "Maintaining clear communication at every step.",
  "Meeting deadlines and staying within budget.",
  "Providing reliable post-launch support.",
];

const successImages = [
  {
    image:
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=500&q=85",
    alt: "African safari landscape",
  },
  {
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=500&q=85",
    alt: "Engineering and industrial team",
  },
  {
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=500&q=85",
    alt: "Modern corporate building",
  },
];

export default function OurApproach() {
  const scrollToProcess = () => {
    document
      .getElementById("our-process")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="approach-page">
      {/* HERO */}
      <section className="approach-hero">
        <div className="approach-hero-content">
          <span className="approach-eyebrow">OUR APPROACH</span>

          <h1>
            A Strategic Approach
            <br />
            to Website Success.
          </h1>

          <p>
            We combine strategy, creativity and technology to build websites
            that not only look great, but also help your business grow.
          </p>

          <button
            type="button"
            className="approach-button"
            onClick={scrollToProcess}
          >
            Discover Our Process <span>→</span>
          </button>
        </div>

        <div className="approach-hero-visual">
          <img
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=90"
            alt="Website planning and development workspace"
          />

          <div className="approach-hero-image-caption">
            <span>Plan. Design.</span>
            <span>Launch. Grow.</span>
          </div>
        </div>
      </section>

      {/* OUR PROCESS */}
      <section className="approach-process-section" id="our-process">
        <div className="approach-process-heading">
          <div>
            <span className="approach-eyebrow">OUR PROCESS</span>
            <h2>How We Work</h2>
          </div>

          <p>
            A proven, transparent and collaborative process to bring your
            vision to life.
          </p>
        </div>

        <div className="approach-process-grid">
          {processSteps.map((step, index) => (
            <div className="approach-process-item" key={step.number}>
              <article className="approach-process-card">
                <span className="approach-step-number">{step.number}</span>
                <span className="approach-process-icon">{step.icon}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>

              {index !== processSteps.length - 1 && (
                <span className="approach-process-arrow">→</span>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* PROJECT TIMELINE */}
      <section className="approach-timeline-section">
        <div className="approach-timeline-intro">
          <span className="approach-eyebrow">PROJECT TIMELINE</span>
          <h2>
            A Clear Journey,
            <br />
            Step by Step
          </h2>
          <p>
            From planning to launch, we follow a well-defined timeline to
            ensure a smooth and timely delivery.
          </p>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="approach-button"
          >
            Get Your Custom Timeline <span>→</span>
          </a>
        </div>

        <div className="approach-timeline-list">
          {timelineSteps.map((step) => (
            <div className="approach-timeline-item" key={step.number}>
              <span className="approach-timeline-dot" />
              <span className="approach-timeline-number">{step.number}</span>
              <div>
                <h3>
                  {step.title} <span>({step.duration})</span>
                </h3>
                <p>{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="approach-timeline-image">
          <img
            src="https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=900&q=85"
            alt="Project planning calendar"
          />
          <div className="approach-timeline-image-text">
            Your
            <br />
            Website
            <br />
            Live!
          </div>
        </div>
      </section>

      {/* RESPONSIBILITIES & COMMITMENT */}
      <section className="approach-partnership-grid">
        <article className="approach-partnership-card">
          <div className="approach-partnership-heading">
            <span className="approach-partnership-icon">🤝</span>
            <div>
              <h3>Client Responsibilities</h3>
              <p>A successful project is a partnership. Here's what we need from you:</p>
            </div>
          </div>

          <ul>
            {responsibilities.map((item) => (
              <li key={item}>
                <span>✓</span>
                {item}
              </li>
            ))}
          </ul>
        </article>

        <article className="approach-partnership-card">
          <div className="approach-partnership-heading">
            <span className="approach-partnership-icon">♢</span>
            <div>
              <h3>Our Commitment</h3>
              <p>Your success is our priority. We are committed to:</p>
            </div>
          </div>

          <ul>
            {commitments.map((item) => (
              <li key={item}>
                <span>✓</span>
                {item}
              </li>
            ))}
          </ul>
        </article>
      </section>

      {/* QUALITY ASSURANCE & SUCCESS STORIES */}
      <section className="approach-quality-success">
        <div className="approach-quality">
          <div className="approach-quality-image">
            <img
              src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=700&q=85"
              alt="Digital quality assurance and security"
            />
          </div>

          <div className="approach-quality-content">
            <span className="approach-small-label">Quality Assurance</span>
            <h2>Built for Performance</h2>
            <p>
              Every website undergoes rigorous testing to ensure it looks
              great, works flawlessly and delivers results.
            </p>

            <ul>
              <li>✓ Mobile & Cross-Browser Testing</li>
              <li>✓ Speed Optimization</li>
              <li>✓ Security Best Practices</li>
              <li>✓ SEO Readiness</li>
            </ul>
          </div>
        </div>

        <div className="approach-success">
          <div className="approach-success-content">
            <span className="approach-small-label">Real Results</span>
            <h2>Trusted by Businesses Worldwide</h2>
            <p>See how our websites help businesses grow and succeed.</p>

            <a href="/showcase" className="approach-button">
              View Success Stories <span>→</span>
            </a>
          </div>

          <div className="approach-success-images">
            {successImages.map((item) => (
              <a href="/showcase" key={item.alt}>
                <img src={item.image} alt={item.alt} />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="approach-final-cta">
        <div className="approach-final-cta-content">
          <h2>
            Let’s Build a Website
            <br />
            That Moves Your Business Forward
          </h2>
          <p>Ready to discuss your project? Get in touch with our team today.</p>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="approach-cta-button"
          >
            Start Your Project <span>→</span>
          </a>
        </div>
      </section>
    </main>
  );
}
