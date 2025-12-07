import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import navData from '../../data/navbar.json';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const { language, setLanguageTo, t } = useLanguage();
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMobileMenu = () => setIsMobileMenuOpen(false);
  
  const handleDropdown = (id) => {
    setActiveDropdown(activeDropdown === id ? null : id);
  };

  const labelMap = {
    '/': 'nav_home',
    '#iav': 'nav_iav',
    '#students': 'nav_students',
    '#training': 'nav_training',
    '#research': 'nav_research',
    '#cooperation': 'nav_cooperation',
    '#ethics': 'nav_ethics',
    '/about': 'nav_mission',
    '/history': 'nav_history',
    '/services': 'nav_services',
    '/statistics': 'nav_stats',
    '/student-life': 'nav_student_life',
    '/scholarships': 'nav_scholarships',
    '/funding': 'nav_funding',
    '/formation-organization': 'nav_training_org',
    '/cycle-preparatoire': 'nav_prep',
    '/cycle-ingenieur': 'nav_engineer',
    '/veterinary-medicine': 'nav_vet',
    '/masters': 'nav_masters',
    '/continuing-education': 'nav_continuing',
    '/research-scientific': 'nav_research_scientific',
    '/research-centers': 'nav_research_centers',
    '/publications': 'nav_publications',
    '/research-projects': 'nav_research_projects',
    '/cooperation-national': 'nav_coop_national',
    '/cooperation-international': 'nav_coop_international',
    '/financing-opportunities': 'nav_financing_opps',
    '/partners': 'nav_partners',
    '/ethics-presentation': 'nav_ethics_presentation',
    '/ethics-scope': 'nav_ethics_scope',
    '/ethics-requests': 'nav_ethics_requests',
    '/ethics-monitoring': 'nav_ethics_monitoring',
    '/ethics-forms': 'nav_ethics_forms',
  };

  const mainLabelMap = {
    'Accueil': 'nav_home',
    'IAV HASSAN II': 'nav_iav',
    'Etudiants': 'nav_students',
    'Formation': 'nav_training',
    'Recherche': 'nav_research',
    'Coopération': 'nav_cooperation',
    'Ethique': 'nav_ethics',
  };

  const translateNav = (label, href) => {
    const key = labelMap[href] || mainLabelMap[label];
    return key ? t(key) : label;
  };

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''} ${isHomePage ? 'home-page' : ''}`}>
      <div className="nav-container">
        <Link to="/" className="nav-logo" onClick={closeMobileMenu}>
          <img src={`${process.env.PUBLIC_URL}/assets/images/iav.png`} alt="IAV Hassan II Logo" className="logo-image" />
          
        </Link>

        {/* Desktop Navigation */}
        <ul className="nav-menu">
          {navData.navItems.map((item) => (
            <li key={item.id} className="nav-item">
              {item.submenu.length > 0 ? (
                <div className="nav-dropdown">
                  <button className="nav-link dropdown-toggle">
                    {translateNav(item.label, item.href)}
                    <i className="fas fa-chevron-down"></i>
                  </button>
                  <div className="dropdown-menu">
                    <div className="dropdown-left">
                      <div className="dropdown-category">{translateNav(item.label, item.href)}</div>
                      <div className="dropdown-subtitle">{item.description}</div>
                    </div>
                    <div className="dropdown-items">
                      {item.submenu.map((subitem) => (
                        <Link
                          key={subitem.id}
                          to={subitem.href}
                          className="dropdown-item"
                          onClick={closeMobileMenu}
                        >
                          {translateNav(subitem.label, subitem.href)}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link to={item.href} className="nav-link" onClick={closeMobileMenu}>
                  {translateNav(item.label, item.href)}
                </Link>
              )}
            </li>
          ))}
        </ul>

        {/* Language Dropdown */}
        <div className="language-dropdown-wrapper">
          <button 
            className="language-dropdown-toggle"
            aria-label="Select language"
            title={`Current: ${language.toUpperCase()}`}
          >
            <span className="lang-text">{language.toUpperCase()}</span>
            <i className="fas fa-chevron-down"></i>
          </button>
          <div className="language-dropdown-menu">
            <button 
              className={`language-option ${language === 'fr' ? 'active' : ''}`}
              onClick={() => setLanguageTo('fr')}
            >
              Français
            </button>
            <button 
              className={`language-option ${language === 'en' ? 'active' : ''}`}
              onClick={() => setLanguageTo('en')}
            >
              English
            </button>
          </div>
        </div>

        {/* Profile Link */}
        <a 
          href="https://lgi.iav.ac.ma" 
          target="_blank" 
          rel="noopener noreferrer"
          className="profile-link"
          aria-label="Student Portal"
          title="Go to Student Portal"
        >
          <i className="fas fa-user-circle"></i>
        </a>

        {/* Mobile Menu Toggle */}
        <div
          className={`hamburger ${isMobileMenuOpen ? 'active' : ''}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="mobile-menu">
          {navData.navItems.map((item) => (
            <div key={item.id} className="mobile-nav-item">
              {item.submenu.length > 0 ? (
                <>
                  <button
                    className="mobile-nav-toggle"
                    onClick={() => handleDropdown(item.id)}
                  >
                    {translateNav(item.label, item.href)}
                    <i className={`fas fa-chevron-${activeDropdown === item.id ? 'up' : 'down'}`}></i>
                  </button>
                  {activeDropdown === item.id && (
                    <div className="mobile-submenu">
                      {item.submenu.map((subitem) => (
                        <Link
                          key={subitem.id}
                          to={subitem.href}
                          className="mobile-submenu-item"
                          onClick={closeMobileMenu}
                        >
                          {translateNav(subitem.label, subitem.href)}
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <Link
                  to={item.href}
                  className="mobile-nav-link"
                  onClick={closeMobileMenu}
                >
                  {translateNav(item.label, item.href)}
                </Link>
              )}
            </div>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
