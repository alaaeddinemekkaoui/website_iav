import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { timeline, missionVision } from '../../data/content';
import './Story.css';

const TimelineItem = ({ item, index }) => {
  const { ref, inView } = useInView({ 
    threshold: 0.5,
    triggerOnce: false
  });

  return (
    <motion.div
      key={index}
      ref={ref}
      className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6 }}
    >
      <div className="timeline-content">
        <motion.span 
          className="timeline-year"
          animate={inView ? { scale: 1.1 } : { scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          {item.year}
        </motion.span>
        <h4>{item.title}</h4>
        <p>{item.description}</p>
      </div>
      <motion.div 
        className="timeline-marker"
        animate={inView ? { scale: 1, boxShadow: '0 0 0 8px rgba(196, 30, 58, 0.1)' } : { scale: 0.6 }}
        transition={{ duration: 0.4 }}
      ></motion.div>
      <motion.div
        className="timeline-connector"
        initial={{ scaleY: 0 }}
        animate={inView ? { scaleY: 1 } : { scaleY: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      ></motion.div>
    </motion.div>
  );
};

const Story = () => {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: false });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="story" className="story-section" ref={ref}>
      <div className="container">
        {/* Mission & Vision */}
        <motion.div
          className="mission-vision"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="mission-card">
            <h3>
              <i className="fas fa-bullseye"></i>
              {missionVision.mission.title}
            </h3>
            <p>{missionVision.mission.description}</p>
          </div>

          <div className="vision-card">
            <h3>
              <i className="fas fa-telescope"></i>
              {missionVision.vision.title}
            </h3>
            <p>{missionVision.vision.description}</p>
          </div>
        </motion.div>

        {/* Values */}
        <motion.div
          className="values-section"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            Our Core Values
          </motion.h2>

          <motion.div className="values-grid" variants={containerVariants}>
            {missionVision.values.map((value, index) => (
              <motion.div
                key={index}
                className="value-card"
                variants={itemVariants}
                whileHover={{ y: -8 }}
              >
                <div className="value-icon">
                  <i className={`fas ${value.icon}`}></i>
                </div>
                <h4>{value.title}</h4>
                <p>{value.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Timeline */}
        <div className="timeline-section">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            Our Journey
          </motion.h2>
          <div className="timeline">
            {timeline.map((item, index) => (
              <TimelineItem key={index} item={item} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Story;

