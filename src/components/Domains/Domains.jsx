import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import domainsData from '../../data/domains-with-people.json';
import './Domains.css';

const DomainCard = ({ domain, index }) => {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: false });

  return (
    <motion.div
      key={domain.id}
      ref={ref}
      className={`domain-full-page ${inView ? 'in-view' : ''}`}
      style={{ 
        backgroundColor: domain.color ? `${domain.color}15` : 'transparent',
        borderLeftColor: domain.color
      }}
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
      transition={{ duration: 0.8 }}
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
              alt={domain.title}
              className="domain-image"
            />
            <div className="image-badge" style={{ backgroundColor: domain.color }}>
              <i className={`fas ${domain.icon}`}></i>
            </div>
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
              <h2 style={{ color: domain.color }}>{domain.title}</h2>
              <div className="domain-divider" style={{ backgroundColor: domain.color }}></div>
            </div>

            {/* Description */}
            <div className="domain-description">
              <p>{domain.description}</p>
            </div>

            {/* Programs */}
            <div className="programs-section">
              <h4>Academic Programs</h4>
              <div className="programs-list">
                {domain.programs.map((program, idx) => (
                  <motion.span
                    key={idx}
                    className="program-badge"
                    style={{ 
                      borderColor: domain.color,
                      color: domain.color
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
