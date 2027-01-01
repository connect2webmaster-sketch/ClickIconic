
import { useEffect, useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  Globe,
  DollarSign,
  CalendarDays,
  Headphones,
  Rocket,
  RefreshCw,
  Zap,
  Settings,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  PenTool,
  TrendingUp,
  Handshake,
  BarChart3,
  Quote,
} from 'lucide-react'

import myImage from '../assets/images/my.png'
import './Home.css'

// =========================================
// AUTOMATIC CLIENT-PERSPECTIVE TESTIMONIALS
// =========================================

const projectTestimonials = [
  (name) =>
    `Working with ClickIconic was a great experience for our ${name} website. They understood what we wanted to communicate through our online presence and transformed our requirements into a professional and engaging website. We truly appreciate their creativity and dedication.`,

  (name) =>
    `We are delighted with the website ClickIconic created for ${name}. Their understanding of our requirements and attention to design helped us present our business in a much more professional way. It was a pleasure working with them.`,

  (name) =>
    `ClickIconic did an excellent job bringing our vision for ${name} to life. The website reflects our brand professionally, and the overall design makes it easier for visitors to explore what we offer. We appreciate their effort and commitment to quality.`,

  (name) =>
    `Our experience with ClickIconic was very positive. They took the time to understand our business and created a website for ${name} that feels modern, professional and easy to navigate. We are happy with the outcome and their work.`,

  (name) =>
    `We appreciate the work ClickIconic has done for ${name}. From the overall visual presentation to the way the content is organised, the website gives our business a strong digital presence. Their creativity and professional approach made a real difference.`,

  (name) =>
    `Choosing ClickIconic for our ${name} website was a great decision. They translated our ideas into a well-designed digital experience and paid attention to the details that matter. We are pleased with the final website and the quality of their work.`,

  (name) =>
    `ClickIconic understood the kind of online presence we wanted for ${name} and delivered a website that represents our business beautifully. We value their design approach, their attention to our requirements and the effort they put into the project.`,

  (name) =>
    `We had a wonderful experience working with ClickIconic on ${name}. They brought a fresh perspective to our website and created a professional platform that presents our business clearly. We are grateful for their support and creative work.`,

  (name) =>
    `The team at ClickIconic did a commendable job on our ${name} website. They combined a clean visual style with a well-organised layout, making the website both attractive and practical. We appreciate their commitment to delivering quality work.`,

  (name) =>
    `We are happy with the website ClickIconic developed for ${name}. They understood our expectations and turned them into a polished online experience. Their design skills and focus on presenting our business professionally made the project worthwhile.`,
]

// =========================================
// PORTFOLIO IMAGES - AUTOMATICALLY LOAD
// =========================================

const portfolioImages = import.meta.glob(
  '../assets/images/portfolio/*.png',
  {
    eager: true,
    import: 'default',
  }
)

const portfolio = Object.entries(portfolioImages).map(
  ([path, image], index) => {
    const fileName = path.split('/').pop()

    const title = fileName
      .replace('.png', '')
      .replace(/[-_]/g, ' ')
      .replace(/\b\w/g, (letter) => letter.toUpperCase())

    return {
      title,
      category: 'Website Design',
      image,
      testimonial:
        projectTestimonials[
          index % projectTestimonials.length
        ](title),
    }
  }
)

// =========================================
// WHATSAPP
// =========================================

const whatsappLink = 'https://wa.me/918114180041'

// =========================================
// HOME PAGE
// =========================================

function Home() {

  // CURRENCY STATES
  const [currency, setCurrency] = useState('INR')
  const [exchangeRate, setExchangeRate] = useState(null)

  // =========================================
  // DETECT VISITOR COUNTRY AND CURRENCY
  // =========================================

  useEffect(() => {
    let isMounted = true

    const detectCurrency = async () => {
      try {
        const locationResponse = await fetch(
          'https://ipapi.co/json/'
        )

        if (!locationResponse.ok) {
          throw new Error('Country detection failed')
        }

        const locationData = await locationResponse.json()

        const currencyMap = {
          IN: 'INR',
          US: 'USD',
          GB: 'GBP',
          AE: 'AED',
          CA: 'CAD',
          AU: 'AUD',
          NZ: 'NZD',
          SG: 'SGD',
          SA: 'SAR',
          QA: 'QAR',
          KW: 'KWD',
          DE: 'EUR',
          FR: 'EUR',
          IT: 'EUR',
          ES: 'EUR',
          NL: 'EUR',
          IE: 'EUR',
          JP: 'JPY',
          CH: 'CHF',
          ZA: 'ZAR',
          MY: 'MYR',
          TH: 'THB',
        }

        const countryCode = locationData.country_code

        const visitorCurrency =
          locationData.currency ||
          currencyMap[countryCode] ||
          'INR'

        const rateResponse = await fetch(
          'https://open.er-api.com/v6/latest/USD'
        )

        if (!rateResponse.ok) {
          throw new Error('Exchange rate fetch failed')
        }

        const rateData = await rateResponse.json()

        if (rateData.result !== 'success') {
          throw new Error('Invalid exchange rate response')
        }

        const rate = rateData.rates?.[visitorCurrency]

        if (!rate) {
          throw new Error(
            `Exchange rate unavailable for ${visitorCurrency}`
          )
        }

        if (isMounted) {
          setCurrency(visitorCurrency)
          setExchangeRate(rate)
        }

        console.log('Detected Country:', countryCode)
        console.log('Detected Currency:', visitorCurrency)
        console.log('Exchange Rate:', rate)

      } catch (error) {
        console.error('Currency detection error:', error)

        if (isMounted) {
          setCurrency('INR')
          setExchangeRate(null)
        }
      }
    }

    detectCurrency()

    return () => {
      isMounted = false
    }
  }, [])

  // =========================================
  // FORMAT AND CONVERT USD PRICES
  // =========================================

  const formatPrice = (usdPrice) => {
    if (exchangeRate === null) {
      return currency === 'INR'
        ? `₹${Math.round(usdPrice * 85).toLocaleString('en-IN')}`
        : `$${usdPrice.toLocaleString('en-US')}`
    }

    return new Intl.NumberFormat(navigator.language, {
      style: 'currency',
      currency,
      maximumFractionDigits: 0,
    }).format(usdPrice * exchangeRate)
  }

  // =========================================
  // AUTOMATIC SUCCESS STORIES SLIDER
  // =========================================

  const [activeSuccessIndex, setActiveSuccessIndex] = useState(0)

  useEffect(() => {
    if (portfolio.length <= 1) return

    const interval = setInterval(() => {
      setActiveSuccessIndex((current) =>
        (current + 1) % portfolio.length
      )
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const activeProject = portfolio[activeSuccessIndex]

  const showPreviousSuccess = () => {
    setActiveSuccessIndex((current) =>
      (current - 1 + portfolio.length) % portfolio.length
    )
  }

  const showNextSuccess = () => {
    setActiveSuccessIndex((current) =>
      (current + 1) % portfolio.length
    )
  }

  // =========================================
  // CLIENT INITIALS
  // =========================================

  const clientInitials = activeProject
    ? activeProject.title
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((word) => word[0])
        .join('')
        .toUpperCase()
    : ''

  // =========================================
  // HERO SECTION
  // =========================================

  return (
    <div className="home-page">

      <section className="home-hero">
        <div className="hero-image" />

        <div className="hero-content">
          <span className="eyebrow">
            Website Solutions for Growing Businesses
          </span>

          <h1>
            Your Business
            <br />
            Deserves a Powerful
            <br />
            Online Presence.
          </h1>

          <h2>Let’s build it the right way.</h2>

          <p>
            Modern, fast and growth-focused websites that
            turn visitors into loyal customers.
          </p>

          <div className="hero-actions">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="button button-dark"
            >
              <Rocket size={17} />
              I Need a New Website
              <ArrowRight size={16} />
            </a>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="button button-outline"
            >
              <RefreshCw size={17} />
              I Want to Redesign My Website
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* =====================================
          QUICK FACTS
      ===================================== */}

      <section className="quick-facts">

        <div className="fact-item">
          <Globe size={27} />
          <div>
            <strong>{portfolio.length}</strong>
            <span>Website Design Projects</span>
          </div>
        </div>

        <div className="fact-item">
          <DollarSign size={27} />
          <div>
            <strong>From {formatPrice(300)}</strong>
            <span>Starting Price</span>
          </div>
        </div>

        <div className="fact-item">
          <CalendarDays size={27} />
          <div>
            <strong>15–20</strong>
            <span>Project Days</span>
          </div>
        </div>

        <div className="fact-item">
          <Headphones size={27} />
          <div>
            <strong>Real Support</strong>
            <span>As Needed</span>
          </div>
        </div>

      </section>

      {/* =====================================
          WEBSITE SOLUTIONS
      ===================================== */}

      <section className="solutions-section">

        <div className="solutions-intro">
          <span className="eyebrow">
            Three Ways to Get Started
          </span>

          <h2>Find Your Perfect Website Solution</h2>

          <p>
            Whether you need a ready-made website, a custom
            design, or a redesign — we’ve got you covered.
          </p>

          <a href="/showcase" className="small-light-button">
            Compare Options <ArrowRight size={15} />
          </a>
        </div>

        <article className="solution-card">
          <div className="solution-visual">
            <img
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=700&q=85"
              alt="Ready website design preview"
            />
            <span className="solution-icon">
              <Zap size={17} />
            </span>
          </div>

          <div className="solution-info">
            <h3>Starter Website</h3>
            <p>Launch your online presence</p>

            <strong>From {formatPrice(250)}</strong>

            <a href="/showcase">
              Explore Templates <ArrowRight size={14} />
            </a>
          </div>
        </article>

        <article className="solution-card">
          <div className="solution-visual">
            <img
              src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=700&q=85"
              alt="Custom website development preview"
            />
            <span className="solution-icon">
              <Settings size={17} />
            </span>
          </div>

          <div className="solution-info">
            <h3>Business Website</h3>
            <p>Bring your vision to life</p>

            <strong>From {formatPrice(500)}</strong>

            <a href={whatsappLink}>
              Get a Custom Quote <ArrowRight size={14} />
            </a>
          </div>
        </article>

        <article className="solution-card">
          <div className="solution-visual">
            <img
              src="https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=700&q=85"
              alt="Website redesign preview"
            />
            <span className="solution-icon">
              <RefreshCw size={17} />
            </span>
          </div>

          <div className="solution-info">
            <h3>Premium Website</h3>
            <p>Give your site a fresh new look</p>

            <strong>From {formatPrice(700)}</strong>

            <a href={whatsappLink}>
              Discuss Now <ArrowRight size={14} />
            </a>
          </div>
        </article>

      </section>

      {/* =====================================
          PORTFOLIO SHOWCASE
      ===================================== */}

      <section className="portfolio-section">

        <div className="portfolio-layout">

          <div className="portfolio-heading">
            <span className="eyebrow">Our Portfolio</span>

            <h2>
              Real Websites.
              <br />
              Real Business Growth.
            </h2>

            <p>
              Explore our hand-crafted websites and see how
              we turn ideas into success.
            </p>

            <a href="/showcase" className="button button-dark">
              View All Designs <ArrowRight size={15} />
            </a>
          </div>

          <div className="portfolio-gallery">

            <div className="portfolio-controls">

              <button
                type="button"
                className="portfolio-arrow"
                aria-label="Previous projects"
                onClick={() => {
                  document.querySelector('.portfolio-track')?.scrollBy({
                    left: -320,
                    behavior: 'smooth',
                  })
                }}
              >
                <ChevronLeft size={20} />
              </button>

              <button
                type="button"
                className="portfolio-arrow"
                aria-label="Next projects"
                onClick={() => {
                  document.querySelector('.portfolio-track')?.scrollBy({
                    left: 320,
                    behavior: 'smooth',
                  })
                }}
              >
                <ChevronRight size={20} />
              </button>

            </div>

            <div className="portfolio-track">

              {portfolio.map((project, index) => (
                <article className="portfolio-card" key={index}>

                  <div className="portfolio-image">
                    <img
                      src={project.image}
                      alt={project.title}
                    />
                  </div>

                  <div className="portfolio-overlay">
                    <span>{project.category}</span>
                    <h3>{project.title}</h3>

                    <a href="/showcase">
                      Explore <ArrowUpRight size={14} />
                    </a>
                  </div>

                </article>
              ))}

            </div>

          </div>

        </div>

      </section>

      {/* =====================================
          HOW IT WORKS
      ===================================== */}

      <section className="steps-section">

        <div className="steps-intro">
          <span className="eyebrow">How It Works</span>

          <h2>From Idea to Impact in Just 3 Simple Steps</h2>

          <p>
            A hassle-free process to launch your professional website.
          </p>
        </div>

        <div className="step-card">
          <span className="step-number">01</span>
          <MessageCircle size={24} />
          <h3>Share Your Needs</h3>
          <p>Tell us about your business and goals.</p>
          <ArrowRight className="step-arrow" size={19} />
        </div>

        <div className="step-card">
          <span className="step-number">02</span>
          <PenTool size={24} />
          <h3>We Design & Develop</h3>
          <p>Get a stunning website built for growth.</p>
          <ArrowRight className="step-arrow" size={19} />
        </div>

        <div className="step-card">
          <span className="step-number">03</span>
          <Rocket size={24} />
          <h3>Launch & Grow</h3>
          <p>Go live and reach more customers.</p>
        </div>

      </section>

      {/* =====================================
          FOUNDER / METHOD / BUDGET
      ===================================== */}

      <section className="founder-method-section">

        <div className="founder-block">

          <img
            className="founder-image"
            src={myImage}
            alt="Abhishek Pandey - Founder of ClickIconic"
          />

          <div className="founder-content">
            <span className="eyebrow">Meet the Founder</span>

            <h2>
              Your Growth,
              <br />
              Our Mission.
            </h2>

            <p>
              I’m Abhishek Pandey, and I’m passionate about
              helping businesses grow with powerful websites.
            </p>

            <a href="/about" className="signature-link">
              Abhishek Pandey <ArrowRight size={18} />
            </a>
          </div>

        </div>

        <div className="method-block">

          <span className="eyebrow">Our Method</span>

          <h2>A Clear Path to Online Success.</h2>

          <div className="method-timeline">

            <div>
              <strong>01</strong>
              <span>Understand<br />your business</span>
            </div>

            <div>
              <strong>02</strong>
              <span>Plan the perfect<br />solution</span>
            </div>

            <div>
              <strong>03</strong>
              <span>Build with<br />excellence</span>
            </div>

            <div>
              <strong>04</strong>
              <span>Launch & grow<br />together</span>
            </div>

          </div>

          <a href="/our-approach">
            Explore the complete methodology
            <ArrowRight size={15} />
          </a>

        </div>

        <div className="budget-card">

          <span className="eyebrow">Let’s Talk Budget</span>

          <h2>Invest in a website that drives results.</h2>

          <p>
            Ready Website <strong>From {formatPrice(250)}</strong>
          </p>

          <p>
            Custom Website{' '}
            <strong>
              {formatPrice(500)} – {formatPrice(700)}+
            </strong>
          </p>

          <a href={whatsappLink}>
            Discuss Your Project <ArrowRight size={15} />
          </a>

        </div>

      </section>

      {/* =====================================
          PREMIUM CLIENT TESTIMONIALS
      ===================================== */}

      <section className="success-section success-section-premium">

        {/* SECTION INTRO */}

        <div className="success-intro">

          <span className="eyebrow">
            Client Testimonials
          </span>

          <h2>
            Our Work.
            <br />
            Their Words.
          </h2>

          <p>
            Discover what businesses have to say about
            their experience working with ClickIconic.
          </p>

          <a
            href="/success-stories"
            className="button button-outline"
          >
            View All Projects <ArrowRight size={15} />
          </a>

        </div>

        {activeProject && (
          <div className="success-showcase">

            {/* PROJECT IMAGE PANEL */}

            <div className="success-image success-image-premium">

              <img
                key={activeProject.image}
                src={activeProject.image}
                alt={`${activeProject.title} website project`}
              />

              <div className="success-image-overlay">

                <span>Featured Website Project</span>

                <h3>{activeProject.title}</h3>

                <a href="/showcase">
                  Explore Project
                  <ArrowUpRight size={15} />
                </a>

              </div>

            </div>

            {/* PREMIUM TESTIMONIAL CARD */}

            <article className="testimonial testimonial-premium">

              <div className="testimonial-topline">

                <span className="testimonial-label">
                  <span className="testimonial-label-dot" />
                  Client Experience
                </span>

                <Quote
                  className="testimonial-quote-icon"
                  size={34}
                />

              </div>

              <span className="eyebrow">
                What They Say About ClickIconic
              </span>

              <h3>
                A word from {activeProject.title}
              </h3>

              <blockquote key={activeSuccessIndex}>
                “{activeProject.testimonial}”
              </blockquote>

              {/* CLIENT DETAILS */}

              <div className="testimonial-divider" />

              <div className="testimonial-footer">

                <div className="testimonial-client-avatar">
                  {clientInitials}
                </div>

                <div className="testimonial-person">

                  <strong>{activeProject.title}</strong>

                  <span>
                    Client · Website Design Project
                  </span>

                </div>

                <div className="testimonial-project-tag">
                  <span>PROJECT</span>
                  <strong>
                    {String(activeSuccessIndex + 1).padStart(2, '0')}
                  </strong>
                </div>

              </div>

              {/* TESTIMONIAL NAVIGATION */}

              <div className="testimonial-navigation">

                <div className="testimonial-counter">
                  <strong>
                    {String(activeSuccessIndex + 1).padStart(2, '0')}
                  </strong>

                  <span>
                    / {String(portfolio.length).padStart(2, '0')}
                  </span>
                </div>

                <div className="testimonial-dots">

                  {portfolio.map((project, index) => (
                    <button
                      key={project.title}
                      type="button"
                      className={
                        index === activeSuccessIndex
                          ? 'testimonial-dot active'
                          : 'testimonial-dot'
                      }
                      aria-label={`Show testimonial ${index + 1}: ${project.title}`}
                      aria-current={
                        index === activeSuccessIndex
                          ? 'true'
                          : undefined
                      }
                      onClick={() => setActiveSuccessIndex(index)}
                    />
                  ))}

                </div>

                <div className="testimonial-arrows">

                  <button
                    type="button"
                    aria-label="Previous testimonial"
                    onClick={showPreviousSuccess}
                    disabled={portfolio.length <= 1}
                  >
                    <ChevronLeft size={18} />
                  </button>

                  <button
                    type="button"
                    aria-label="Next testimonial"
                    onClick={showNextSuccess}
                    disabled={portfolio.length <= 1}
                  >
                    <ChevronRight size={18} />
                  </button>

                </div>

              </div>

            </article>

          </div>
        )}

        {/* PROJECT BENEFITS */}

        <div className="success-benefits">

          <div>
            <BarChart3 size={24} />
            <strong>Professional Design</strong>
          </div>

          <div>
            <Handshake size={24} />
            <strong>Business-Focused Approach</strong>
          </div>

          <div>
            <TrendingUp size={24} />
            <strong>Better Digital Experiences</strong>
          </div>

        </div>

      </section>

      {/* =====================================
          CONTACT STRIP
      ===================================== */}

      <section className="home-contact-strip">

        <div className="contact-whatsapp-icon">
          <MessageCircle size={24} />
        </div>

        <div className="contact-strip-text">
          <h3>Let’s talk about your website.</h3>

          <p>
            Tell us what you’re working on. We’ll help you
            understand the right next step.
          </p>
        </div>

        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="button button-dark"
        >
          Chat on WhatsApp <ArrowRight size={15} />
        </a>

      </section>

    </div>
  )
}

export default Home