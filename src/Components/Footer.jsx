
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import footerLogo from '../assets/images/header.png'
import './Footer.css'

function Footer() {
  const quickLinks = [
    { name: 'Website Designs', path: '/showcase' },
    { name: 'Who We Help', path: '/who-we-help' },
    { name: 'Our Approach', path: '/our-approach' },
    { name: 'Success Stories', path: '/success-stories' },
    { name: 'Insights', path: '/insights' },
  ]

  return (
    <footer className="site-footer">
      <div className="footer-main">

        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <img src={footerLogo} alt="ClickIconic Web Consultant" />
          </Link>

          <p>
            We create meaningful digital experiences that help
            brands build their identity and make a lasting impression.
          </p>
        </div>

        <div className="footer-column">
          <h3>Explore</h3>

          {quickLinks.map((item) => (
            <Link key={item.name} to={item.path}>
              {item.name}
              <ArrowUpRight size={14} />
            </Link>
          ))}
        </div>

        <div className="footer-msme">
          <h3>MSME Registered Enterprise</h3>

          <p>
            ClickIconic - Web Consultant is registered as a Micro
            Enterprise under the Ministry of Micro, Small and Medium
            Enterprises, Government of India.
          </p>

          <a
            href="https://udyamregistration.gov.in/Udyam_Verify.aspx"
            target="_blank"
            rel="noopener noreferrer"
            className="udyam-link"
          >
            <span>Udyam Registration No.:</span>
            <strong>UDYAM-UP-75-0215297</strong>
            <ArrowUpRight size={15} />
          </a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} ClickIconic. All rights reserved.
        </p>

        <div className="footer-bottom-links">
          <Link to="/privacy-policy">Privacy Policy</Link>
          <Link to="/terms-and-conditions">Terms & Conditions</Link>
        </div>
      </div>
    </footer>
  )
}

export default Footer
