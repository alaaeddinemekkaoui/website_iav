import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import rankingsData from '../../data/rankings-real.json';
import './Rankings.css';

const Rankings = () => {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.6 } }
  };

  return (
    <section id="rankings" className="rankings-section" ref={ref}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2>Rankings & Recognition</h2>
          <p>Excellence acknowledged at national, continental, and international levels</p>
        </motion.div>

        <motion.div
          className="rankings-grid"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {rankingsData.recognitions.map((item, index) => (
            <motion.div
              key={index}
              className="ranking-card"
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
            >
              <div className="rank-year">{item.year}</div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats Section */}
        <motion.div
          className="stats-section"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <div className="stats-grid">
            {rankingsData.stats.map((stat) => (
              <div key={stat.id} className="stat-item">
                <div className="stat-number">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
                <p className="stat-description">{stat.description}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Rankings;
