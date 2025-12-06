import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useLanguage } from '../../context/LanguageContext';
import rankingsData from '../../data/rankings-real.json';
import './Rankings.css';

const Counter = ({ from = 0, to, duration = 1.5 }) => {
  const [count, setCount] = React.useState(from);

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

  return <span>{count}</span>;
};

const Rankings = () => {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });
  const { t, language } = useLanguage();
  const isFrench = language === 'fr';

  const localizedRecognitions = useMemo(() => rankingsData.recognitions.map(item => ({
    ...item,
    title: isFrench ? item.title_fr || item.title : item.title,
    description: isFrench ? item.description_fr || item.description : item.description,
  })), [isFrench]);

  const localizedStats = useMemo(() => rankingsData.stats.map(stat => ({
    ...stat,
    label: isFrench ? stat.label_fr || stat.label : stat.label,
    description: isFrench ? stat.description_fr || stat.description : stat.description,
  })), [isFrench]);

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
          <h2>{t('rankings_title')}</h2>
          <p>{t('rankings_subtitle')}</p>
        </motion.div>

        <motion.div
          className="rankings-grid"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {localizedRecognitions.map((item, index) => (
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
            {localizedStats.map((stat) => (
              <div key={stat.id} className="stat-item">
                <div className="stat-number">
                  {inView ? (
                    <Counter from={0} to={parseInt(stat.value)} duration={2} />
                  ) : (
                    stat.value
                  )}
                </div>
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
