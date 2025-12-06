import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import navData from '../../data/navbar.json';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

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

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <Link to="/" className="nav-logo" onClick={closeMobileMenu}>
          <img src="/assets/iav.png" alt="IAV Hassan II Logo" className="logo-image" />
          <span>IAV Hassan II</span>
        </Link>

        {/* Desktop Navigation */}
        <ul className="nav-menu">
          {navData.navItems.map((item) => (
            <li key={item.id} className="nav-item">
              {item.submenu.length > 0 ? (
                <div className="nav-dropdown">
                  <button className="nav-link dropdown-toggle">
                    {item.label}
                    <i className="fas fa-chevron-down"></i>
                  </button>
                  <div className="dropdown-menu">
                    {item.submenu.map((subitem) => (
                      <Link
                        key={subitem.id}
                        to={subitem.href}
                        className="dropdown-item"
                        onClick={closeMobileMenu}
                      >
                        {subitem.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link to={item.href} className="nav-link" onClick={closeMobileMenu}>
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ul>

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
                    {item.label}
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
                          {subitem.label}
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
                  {item.label}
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
