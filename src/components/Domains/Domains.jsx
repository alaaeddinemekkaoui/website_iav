import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useLanguage } from '../../context/LanguageContext';
import domainsData from '../../data/domains-with-people.json';
import './Domains.css';

const DomainCard = ({ domain, index }) => {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: false });
  const [hoverColor, setHoverColor] = useState(domain.color);
  const { t, language } = useLanguage();
  const isFrench = language === 'fr';

  const localizedTitle = isFrench ? domain.title_fr || domain.title : domain.title;
  const localizedDescription = isFrench ? domain.description_fr || domain.description : domain.description;
  const localizedPrograms = isFrench ? domain.programs_fr || domain.programs : domain.programs;

  const handleHover = () => {
    const colors = ['#c41e3a', '#2d7a2d']; // Red and Green
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    setHoverColor(randomColor);
  };

  const handleHoverEnd = () => {
    setHoverColor(domain.color);
  };

  return (
    <motion.div
      key={domain.id}
      ref={ref}
      className={`domain-full-page ${inView ? 'in-view' : ''}`}
      style={{ 
        backgroundColor: domain.color ? `${domain.color}15` : 'transparent',
        borderLeftColor: hoverColor,
        transition: 'border-left-color 0.3s ease'
      }}
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
      transition={{ duration: 0.8 }}
      onHoverStart={handleHover}
      onHoverEnd={handleHoverEnd}
    >
      <div className="domain-page-container">
        {/* Left Side - Image */}
        <div className="domain-page-image-section">
          <motion.div
            className="domain-page-image-wrapper"
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <img 
              src={domain.image} 
              alt={localizedTitle}
              className="domain-image"
            />
            <motion.div 
              className="image-badge" 
              style={{ 
                backgroundColor: hoverColor,
                transition: 'background-color 0.3s ease'
              }}
            >
              <i className={`fas ${domain.icon}`}></i>
            </motion.div>
          </motion.div>
        </div>

        {/* Right Side - Content */}
        <div className="domain-page-content-section">
          <motion.div
            className="domain-page-content"
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* Domain Title */}
            <div className="domain-header">
              <h2 style={{ color: hoverColor, transition: 'color 0.3s ease' }}>{localizedTitle}</h2>
              <div className="domain-divider" style={{ backgroundColor: hoverColor, transition: 'background-color 0.3s ease' }}></div>
            </div>

            {/* Description */}
            <div className="domain-description">
              <p>{localizedDescription}</p>
            </div>

            {/* Programs */}
            <div className="programs-section">
              <h4>{t('domains_programs_title')}</h4>
              <div className="programs-list">
                {localizedPrograms.map((program, idx) => (
                  <motion.span
                    key={idx}
                    className="program-badge"
                    style={{ 
                      borderColor: hoverColor,
                      color: hoverColor,
                      transition: 'all 0.3s ease'
                    }}
                    initial={{ opacity: 0, y: 10 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.3, delay: 0.3 + idx * 0.05 }}
                  >
                    {program}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* Scroll Indicator */}
            {index < domainsData.domains.length - 1 && (
              <motion.div
                className="scroll-indicator"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <i className="fas fa-chevron-down"></i>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

const Domains = () => {
  return (
    <section id="domains" className="domains-section">
      {domainsData.domains.map((domain, index) => (
        <DomainCard key={domain.id} domain={domain} index={index} />
      ))}
    </section>
  );
};

export default Domains;
