import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import partnershipsData from '../../data/partnerships-updated.json';
import './Partnerships.css';

const Partnerships = () => {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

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
          <h2>{partnershipsData.collaborationInfo.title}</h2>
          <p>{partnershipsData.collaborationInfo.description}</p>
        </motion.div>

        <motion.div
          className="partners-grid"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {partnershipsData.partners.map((partner) => (
            <motion.div
              key={partner.id}
              className="partner-card"
              variants={itemVariants}
              whileHover={{ scale: 1.08, y: -10 }}
            >
              <div className="partner-logo">
                <img src={partner.logo} alt={partner.name} />
              </div>
              <h3>{partner.name}</h3>
              <span className="partner-category">{partner.category}</span>
              <p className="partner-collaboration">{partner.collaboration}</p>
            </motion.div>
          ))}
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
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Partnerships;
