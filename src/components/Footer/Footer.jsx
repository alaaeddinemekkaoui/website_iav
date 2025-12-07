import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import contactData from '../../data/contact.json';
import { useLanguage } from '../../context/LanguageContext';
import './Footer.css';

const Footer = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  const mainCampus = contactData.campuses[0];
  const socialMedia = contactData.socialMedia;

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="container">
          <motion.div
            className="footer-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {/* About */}
            <motion.div className="footer-section" variants={itemVariants}>
              <div className="footer-logo">
                <img src="https://lh4.googleusercontent.com/proxy/TVTkCD1uQoMcRQfp6KtHkxXNw-S8trYdrib3xrswsIXcHu4Q-4-IaHAqoOiUVDSUtn2VGp32X3XYHw" alt="IAV Logo" className="footer-logo-img" />
                <span>IAV Hassan II</span>
              </div>
              <p>
                {t('footer_about_text')}
              </p>
              <div className="social-links">
                {socialMedia.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    title={social.name}
                    className={`social-link social-${social.name.toLowerCase()}`}
                  >
                    <i className={social.icon}></i>
                  </a>
                ))}
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div className="footer-section" variants={itemVariants}>
              <h4>{t('footer_quick_links')}</h4>
              <ul>
                <li><a href="/#domains">{t('footer_academic_domains')}</a></li>
                <li><a href="/#agenda">{t('footer_events')}</a></li>
                <li><a href="/#news">{t('footer_news_stories')}</a></li>
                <li><a href="/#partnerships">{t('footer_partnerships')}</a></li>
              </ul>
            </motion.div>

            {/* Contact */}
            <motion.div className="footer-section" variants={itemVariants}>
              <h4>{t('footer_contact_us')}</h4>
              <div className="contact-info">
                <p className="contact-item">
                  <i className="fas fa-map-marker-alt"></i>
                  <span>{mainCampus.address}</span>
                </p>
                <p className="contact-item">
                  <i className="fas fa-phone"></i>
                  <a href={`tel:${mainCampus.phone[0]}`}>{mainCampus.phone[0]}</a>
                </p>
                <p className="contact-item">
                  <i className="fas fa-envelope"></i>
                  <a href={`mailto:${mainCampus.email}`}>{mainCampus.email}</a>
                </p>
              </div>
            </motion.div>

            {/* Additional Campus */}
            <motion.div className="footer-section" variants={itemVariants}>
              <h4>{t('footer_campus_agadir')}</h4>
              <div className="contact-info">
                <p className="contact-item">
                  <i className="fas fa-map-marker-alt"></i>
                  <span>{contactData.campuses[1].address}</span>
                </p>
                <p className="contact-item">
                  <i className="fas fa-phone"></i>
                  <a href={`tel:${contactData.campuses[1].phone[0]}`}>
                    {contactData.campuses[1].phone[0]}
                  </a>
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="footer-divider"></div>

        {/* Footer Bottom */}
        <motion.div
          className="footer-bottom"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <p>&copy; 2025 IAV Hassan II. {t('footer_rights')}.</p>
          <div className="footer-links">
            <a href="#">{t('footer_privacy')}</a>
            <a href="#">{t('footer_terms')}</a>
            <a href="#">{t('footer_legal')}</a>
          </div>
        </motion.div>
      </div>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <motion.button
          className="scroll-to-top"
          onClick={scrollToTop}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          whileHover={{ y: -3 }}
        >
          <i className="fas fa-arrow-up"></i>
        </motion.button>
      )}
    </footer>
  );
};

export default Footer;
