
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import headerLogo from '../assets/images/header.png'
import './Header.css'

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  const navigation = [
    { name: 'Designs', path: '/showcase' },
    { name: 'Who We Help', path: '/who-we-help' },
    { name: 'Our Approach', path: '/our-approach' },
    { name: 'Success Stories', path: '/success-stories' },
    { name: 'Insights', path: '/insights' },
  ]

  // Replace with your actual WhatsApp business number
  const whatsappLink = 'https://wa.me/918114180041'

  return (
    <header className="site-header">

      <div className="header-container">

        {/* Original ClickIconic Logo */}
        <Link
          to="/"
          className="header-logo"
          onClick={() => setMenuOpen(false)}
        >
          <img
            src={headerLogo}
            alt="ClickIconic Logo"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="desktop-navigation">
          {navigation.map((item) => (
            <Link
              key={item.name}
              to={item.path}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* WhatsApp Button */}
        <a
          href={whatsappLink}
          className="header-cta"
          target="_blank"
          rel="noopener noreferrer"
        >
          Chat on WhatsApp
          <ArrowUpRight size={17} strokeWidth={1.8} />
        </a>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? (
            <X size={25} />
          ) : (
            <Menu size={25} />
          )}
        </button>

      </div>

      {/* Mobile Navigation */}
      <div
        className={`mobile-navigation ${menuOpen ? 'active' : ''}`}
      >
        {navigation.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            onClick={() => setMenuOpen(false)}
          >
            {item.name}
            <ArrowUpRight size={17} />
          </Link>
        ))}

        <a
          href={whatsappLink}
          className="mobile-contact-link"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setMenuOpen(false)}
        >
          Chat on WhatsApp
          <ArrowUpRight size={17} />
        </a>
      </div>

    </header>
  )
}

export default Header