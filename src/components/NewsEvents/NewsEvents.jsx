import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import newsData from '../../data/news.json';
import './NewsEvents.css';

const NewsEvents = () => {
  const [filter, setFilter] = useState('all');
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  const categories = ['all', 'achievement', 'news', 'partnership', 'program', 'sustainability'];

  const filteredNews = filter === 'all'
    ? newsData
    : newsData.filter(item => item.category === filter);

  const featuredNews = newsData.find(item => item.featured);
  const otherNews = filteredNews.filter(item => !item.featured || filter !== 'all');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="news" className="news-events-section" ref={ref}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2>News & Events</h2>
          <p>Stay updated with the latest stories and achievements from IAV Hassan II</p>
        </motion.div>

        {/* Featured Story */}
        {featuredNews && filter === 'all' && (
          <motion.div
            className="featured-story"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6 }}
            whileHover={{ y: -8 }}
          >
            <div className="featured-image">
              <img src={featuredNews.image} alt={featuredNews.title} />
              <span className="featured-badge">Featured</span>
            </div>
            <div className="featured-content">
              <span className="news-category">{featuredNews.category}</span>
              <h3>{featuredNews.title}</h3>
              <p>{featuredNews.content}</p>
              <div className="featured-meta">
                <span className="news-date">
                  <i className="fas fa-calendar-alt"></i>
                  {new Date(featuredNews.date).toLocaleDateString('en-US', {
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric'
                  })}
                </span>
              </div>
              <button className="read-more">Read Full Story</button>
            </div>
          </motion.div>
        )}

        {/* Filter Buttons */}
        <motion.div
          className="filter-buttons"
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {categories.map((category) => (
            <button
              key={category}
              className={`filter-btn ${filter === category ? 'active' : ''}`}
              onClick={() => setFilter(category)}
            >
              {category.charAt(0).toUpperCase() + category.slice(1).replace('-', ' ')}
            </button>
          ))}
        </motion.div>

        {/* News Grid */}
        <motion.div
          className="news-grid"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {otherNews.map((item) => (
            <motion.article
              key={item.id}
              className="news-card"
              variants={itemVariants}
              whileHover={{ y: -8 }}
            >
              <div className="news-image">
                <img src={item.image} alt={item.title} />
              </div>
              <div className="news-content">
                <span className="news-category">{item.category}</span>
                <h3>{item.title}</h3>
                <p>{item.excerpt}</p>
                <div className="news-footer">
                  <span className="news-date">
                    {new Date(item.date).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric'
                    })}
                  </span>
                  <a href="#news" className="read-link">
                    Read More <i className="fas fa-arrow-right"></i>
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default NewsEvents;
