import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useLanguage } from '../../context/LanguageContext';
import eventsData from '../../data/events.json';
import './Agenda.css';

const Agenda = () => {
  const [filter, setFilter] = useState('all');
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });
  const { t, language } = useLanguage();
  const locale = language === 'fr' ? 'fr-FR' : 'en-US';

  const localizedEvents = useMemo(() => eventsData.map(event => ({
    ...event,
    title: language === 'fr' ? event.title_fr || event.title : event.title,
    description: language === 'fr' ? event.description_fr || event.description : event.description,
    location: language === 'fr' ? event.location_fr || event.location : event.location,
  })), [language]);

  const categories = ['all', 'seminar', 'workshop', 'conference'];

  // Get the closest upcoming event
  const closestEvent = useMemo(() => {
    const now = new Date();
    const events = localizedEvents.map(event => ({
      ...event,
      dateObj: new Date(event.date)
    }));
    const future = events.filter(e => e.dateObj >= now);
    return future.length > 0 ? future.sort((a, b) => a.dateObj - b.dateObj)[0] : events[0];
  }, [localizedEvents]);

  const filteredEvents = filter === 'all'
    ? localizedEvents
    : localizedEvents.filter(event => event.category === filter);

  return (
    <section id="agenda" className="agenda-section" ref={ref}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2>{t('agenda_title')}</h2>
          <p>{t('agenda_subtitle')}</p>
        </motion.div>

        {/* Featured Event - Closest Upcoming */}
        {closestEvent && (
          <motion.div
            className="featured-event-section"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="featured-event-container">
              {/* Event Image */}
              <div className="featured-event-image">
                <img 
                  src={closestEvent.image} 
                  alt={closestEvent.title}
                  className="event-main-image"
                />
                <div className="event-category-badge">{closestEvent.category}</div>
              </div>

              {/* Event Details */}
              <div className="featured-event-details">
                <div className="upcoming-label">
                  <i className="fas fa-star"></i>
                  {t('agenda_upcoming_label')}
                </div>
                
                <h3 className="featured-event-title">{closestEvent.title}</h3>
                
                <div className="event-meta-info">
                  <div className="meta-item">
                    <i className="fas fa-calendar-alt"></i>
                    <span>{new Date(closestEvent.date).toLocaleDateString(locale, {
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric'
                    })}</span>
                  </div>
                  <div className="meta-item">
                    <i className="fas fa-clock"></i>
                    <span>{closestEvent.time}</span>
                  </div>
                  <div className="meta-item">
                    <i className="fas fa-map-marker-alt"></i>
                    <span>{closestEvent.location}</span>
                  </div>
                </div>

                <p className="event-description">{closestEvent.description}</p>

                <Link to="/events" className="event-cta-button">
                  {t('agenda_learn_more')}
                  <i className="fas fa-arrow-right"></i>
                </Link>
              </div>
            </div>
          </motion.div>
        )}

        {/* Filter Buttons */}
        <motion.div
          className="filter-buttons"
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h4>{t('agenda_browse_all')}</h4>
          <div className="filter-buttons-group">
            {categories.map((category) => (
              <button
                key={category}
                className={`filter-btn ${filter === category ? 'active' : ''}`}
                onClick={() => setFilter(category)}
              >
                {t(`category_${category}`)}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Events List */}
        <motion.div
          className="events-list"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {filteredEvents.map((event, index) => (
            <motion.div
              key={event.id}
              className="event-card"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 + index * 0.05 }}
              whileHover={{ x: 10 }}
            >
              <div className="event-card-image">
                <img src={event.image} alt={event.title} />
                <span className="event-category">{t(`category_${event.category}`)}</span>
              </div>
              <div className="event-card-content">
                <h4>{event.title}</h4>
                <div className="event-card-meta">
                  <span><i className="fas fa-calendar"></i> {new Date(event.date).toLocaleDateString(locale, { month: 'short', day: 'numeric' })}</span>
                  <span><i className="fas fa-clock"></i> {event.time}</span>
                  <span><i className="fas fa-map-pin"></i> {event.location}</span>
                </div>
                <p>{event.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Agenda;
