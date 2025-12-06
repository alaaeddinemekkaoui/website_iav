import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { timeline, missionVision } from '../../data/content';
import { useLanguage } from '../../context/LanguageContext';
import './Story.css';

const Counter = ({ from = 0, to, duration = 1 }) => {
  const [count, setCount] = React.useState(from);
  const nodeRef = React.useRef();

  React.useEffect(() => {
    setCount(from);
    let start;
    const timer = (timestamp) => {
      if (!start) start = timestamp;
      const progress = (timestamp - start) / (duration * 1000);
      
      if (progress < 1) {
        setCount(Math.floor(from + (to - from) * progress));
        requestAnimationFrame(timer);
      } else {
        setCount(to);
      }
    };
    requestAnimationFrame(timer);
  }, [to, from, duration]);

  return <span ref={nodeRef}>{count}</span>;
};

const TimelineItem = ({ item, index, totalItems }) => {
  const { ref, inView } = useInView({ 
    threshold: 0.3,
    triggerOnce: false
  });

  const isLeft = index % 2 === 0;
  const staggerDelay = index * 0.1;
  const yearNum = parseInt(item.year);
  const itemColor = index % 2 === 0 ? '#c41e3a' : '#2d7a2d'; // Red and Green alternating

  return (
    <motion.div
      key={index}
      ref={ref}
      className={`timeline-item ${isLeft ? 'left' : 'right'}`}
      initial={{ opacity: 0, x: isLeft ? -60 : 60 }}
      animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: isLeft ? -60 : 60 }}
      transition={{ 
        duration: 0.7,
        delay: staggerDelay,
        type: 'spring',
        stiffness: 100
      }}
    >
      <div className="timeline-content">
        <motion.span 
          className="timeline-year"
          style={{ color: itemColor }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
          transition={{ 
            duration: 0.5,
            delay: staggerDelay + 0.2
          }}
        >
          {inView ? <Counter from={yearNum - 50} to={yearNum} duration={0.8} /> : yearNum}
        </motion.span>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ 
            duration: 0.5,
            delay: staggerDelay + 0.3
          }}
        >
          <h4>{item.title}</h4>
          <p>{item.description}</p>
        </motion.div>
      </div>
      <motion.div 
        className="timeline-marker"
        style={{ 
          backgroundColor: itemColor,
          boxShadow: `0 0 0 4px white, 0 0 0 8px ${itemColor}`
        }}
        initial={{ scale: 0 }}
        animate={inView ? { scale: 1 } : { scale: 0 }}
        transition={{ 
          duration: 0.4,
          delay: staggerDelay + 0.15
        }}
        whileHover={{ scale: 1.3, boxShadow: `0 0 0 4px white, 0 0 0 12px ${itemColor}40` }}
      ></motion.div>
      <motion.div
        className="timeline-connector"
        initial={{ scaleY: 0 }}
        animate={inView ? { scaleY: 1 } : { scaleY: 0 }}
        transition={{ duration: 0.6, delay: staggerDelay + 0.1 }}
      ></motion.div>
    </motion.div>
  );
};

const Story = () => {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: false });
  const { t, language } = useLanguage();
  const isFrench = language === 'fr';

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

  const missionTitle = isFrench ? missionVision.mission.title_fr || missionVision.mission.title : missionVision.mission.title;
  const missionDescription = isFrench ? missionVision.mission.description_fr || missionVision.mission.description : missionVision.mission.description;
  const visionTitle = isFrench ? missionVision.vision.title_fr || missionVision.vision.title : missionVision.vision.title;
  const visionDescription = isFrench ? missionVision.vision.description_fr || missionVision.vision.description : missionVision.vision.description;
  const localizedValues = missionVision.values.map(value => ({
    ...value,
    title: isFrench ? value.title_fr || value.title : value.title,
    description: isFrench ? value.description_fr || value.description : value.description
  }));
  const localizedTimeline = timeline.map(item => ({
    ...item,
    title: isFrench ? item.title_fr || item.title : item.title,
    description: isFrench ? item.description_fr || item.description : item.description
  }));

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
              {missionTitle}
            </h3>
            <p>{missionDescription}</p>
          </div>

          <div className="vision-card">
            <h3>
              <i className="fas fa-telescope"></i>
              {visionTitle}
            </h3>
            <p>{visionDescription}</p>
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
            {t('our_core_values')}
          </motion.h2>

          <motion.div className="values-grid" variants={containerVariants}>
            {localizedValues.map((value, index) => (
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
            {t('our_journey')}
          </motion.h2>
          <div className="timeline">
            {localizedTimeline.map((item, index) => (
              <TimelineItem key={index} item={item} index={index} totalItems={timeline.length} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Story;

