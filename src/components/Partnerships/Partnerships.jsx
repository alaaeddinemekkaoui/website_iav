import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useLanguage } from '../../context/LanguageContext';
import partnershipsData from '../../data/partnerships.json';
import './Partnerships.css';

const Partnerships = () => {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });
  const { t, language } = useLanguage();
  const isFrench = language === 'fr';

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.85 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } }
  };

  return (
    <section id="partnerships" className="partnerships-section" ref={ref}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2>{isFrench ? partnershipsData.collaborationInfo.title_fr || partnershipsData.collaborationInfo.title : partnershipsData.collaborationInfo.title}</h2>
          <p>{isFrench ? partnershipsData.collaborationInfo.description_fr || partnershipsData.collaborationInfo.description : partnershipsData.collaborationInfo.description}</p>
        </motion.div>

        {/* National Partners */}
        <motion.div
          className="partners-category"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h3 className="category-title">{t('national_partners')}</h3>
          <motion.div
            className="partners-grid"
            variants={containerVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            {partnershipsData.national.map((partner) => (
              <motion.div
                key={partner.id}
                className="partner-card"
                variants={itemVariants}
                whileHover={{ scale: 1.08, y: -10 }}
              >
                <div className="partner-logo">
                  <img src={partner.logo} alt={isFrench ? partner.name_fr || partner.name : partner.name} />
                </div>
                <h3>{isFrench ? partner.name_fr || partner.name : partner.name}</h3>
                <span className="partner-category">{partner.shortName}</span>
                <p className="partner-collaboration">{isFrench ? partner.collaboration_fr || partner.collaboration : partner.collaboration}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* International Partners */}
        <motion.div
          className="partners-category"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h3 className="category-title">{t('international_partners')}</h3>
          <motion.div
            className="partners-grid"
            variants={containerVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            {partnershipsData.international.map((partner) => (
              <motion.div
                key={partner.id}
                className="partner-card"
                variants={itemVariants}
                whileHover={{ scale: 1.08, y: -10 }}
              >
                <div className="partner-logo">
                  <img src={partner.logo} alt={isFrench ? partner.name_fr || partner.name : partner.name} />
                </div>
                <h3>{isFrench ? partner.name_fr || partner.name : partner.name}</h3>
                <span className="partner-category">{partner.shortName}</span>
                <p className="partner-collaboration">{isFrench ? partner.collaboration_fr || partner.collaboration : partner.collaboration}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Partnership Benefits */}
        <motion.div
          className="partnership-info"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {partnershipsData.collaborationInfo.benefits.map((benefit, index) => (
            <div key={index} className="info-card">
              <h3>{isFrench ? benefit.title_fr || benefit.title : benefit.title}</h3>
              <p>{isFrench ? benefit.description_fr || benefit.description : benefit.description}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Partnerships;
