import { useEffect, useState, useRef } from 'react'; // 1. Added useRef
import { Menu, X } from 'lucide-react';
import './Header.css';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  // 2. Create the reference for the header
  const headerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 3. NEW: Listen for clicks OUTSIDE the header
  useEffect(() => {
    const handleClickOutside = (event) => {
      // If the click target is NOT inside the header element...
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setActiveDropdown(null); // Close the dropdown window
        setMobileMenuOpen(false); // Close the mobile menu
      }
    };

    // Attach the listener
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      // Clean up the listener
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const toggleDropdown = (name) => {
    setActiveDropdown(activeDropdown === name ? null : name);
  };

  const closeAllMenus = () => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  };

  const navigateToSection = (sectionId) => (e) => {
    if (e) e.preventDefault();
    closeAllMenus();

    if (typeof window !== 'undefined' && window.__cascadeScrollToSection) {
      window.__cascadeScrollToSection(sectionId);
      return;
    }

    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header ref={headerRef} className={`modern-header ${scrolled ? 'scrolled' : ''} ${mobileMenuOpen ? 'menu-open' : ''}`}>
      <div className="header-container">
        <div className="logo-container" onClick={() => { window.scrollTo(0, 0); closeAllMenus(); }}>
          <span className="logo-text">Cosmi<span className="neon-text-blue">Chameleon</span></span>
        </div>

        <nav className={`desktop-nav ${mobileMenuOpen ? 'mobile-active' : ''}`}>
          <ul>
            <li><a href="#section-0" onClick={navigateToSection('section-0')}>Home</a></li>

            <li className={`dropdown ${activeDropdown === 'services' ? 'open' : ''}`}>
              <div className="nav-item-wrapper" onClick={() => toggleDropdown('services')}>
                <a href="#section-services" className="dropdown-trigger" onClick={(e) => { e.preventDefault(); }}>Services</a>
              </div>
              <div className="dropdown-content">
                <a href="#section-services" onClick={navigateToSection('section-services')}>Website Development</a>
                <a href="#section-services" onClick={navigateToSection('section-services')}>AI Custom solutions</a>
                <a href="#section-services" onClick={navigateToSection('section-services')}>Lead Generation</a>
                <a href="#section-services" onClick={navigateToSection('section-services')}>Social Media Marketing</a>
                <a href="#section-services" onClick={navigateToSection('section-services')}>Custom mobile App Development</a>
              </div>
            </li>

            <li className={`dropdown ${activeDropdown === 'products' ? 'open' : ''}`}>
              <div className="nav-item-wrapper" onClick={() => toggleDropdown('products')}>
                <a href="#section-products" className="dropdown-trigger" onClick={(e) => { e.preventDefault(); }}>Products</a>
              </div>
              <div className="dropdown-content">
                <a href="#section-products" onClick={navigateToSection('section-products')}>AI Voice Agent</a>
                <a href="#section-products" onClick={navigateToSection('section-products')}>CRM Dashboards</a>
                <a href="#section-products" onClick={navigateToSection('section-products')}>Billing Software</a>
                <a href="#section-products" onClick={navigateToSection('section-products')}>Chatbots</a>
              </div>
            </li>

            <li><a href="#section-about" onClick={navigateToSection('section-about')}>About Us</a></li>
            <li><a href="#section-contact" onClick={navigateToSection('section-contact')}>Contact</a></li>
          </ul>
        </nav>

        <div className="header-action">
          <button className="mobile-toggle" onClick={() => {
            setMobileMenuOpen(!mobileMenuOpen);
            if (mobileMenuOpen) setActiveDropdown(null);
          }}>
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </header >
  );
};

export default Header;
