import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import './Hero.css';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showIndicators, setShowIndicators] = useState(true);
  const { t } = useLanguage();

  const slides = [
    {
      id: 1,
      title: 'Institut Agronomique et Vétérinaire Hassan II',
      subtitle: 'Shaping Sustainable Futures',
      image: 'https://images.unsplash.com/photo-1523419400525-2238b1188102?auto=format&fit=crop&w=1600&q=80'
    },
    {
      id: 2,
      title: 'World-Class Education',
      subtitle: 'Excellence in Agriculture & Veterinary Sciences',
      image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1600&q=80'
    },
    {
      id: 3,
      title: 'Innovation & Research',
      subtitle: 'Addressing Global Challenges',
      image: 'https://images.unsplash.com/photo-1508387024700-9fe5c0b37f1d?auto=format&fit=crop&w=1600&q=80'
    },
    {
      id: 4,
      title: 'Sustainable Agriculture',
      subtitle: 'Building a Greener Future',
      image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1600&q=80'
    },
    {
      id: 5,
      title: 'Veterinary Excellence',
      subtitle: 'Caring for Animal Health Worldwide',
      image: 'https://images.unsplash.com/photo-1525253086316-d0c936c814f8?auto=format&fit=crop&w=1600&q=80'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setShowIndicators(false);
      } else {
        setShowIndicators(true);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
  };

  return (
    <div className="hero-section">
      {/* Progress Bar */}
      <div key={currentSlide} className="hero-progress-bar"></div>

      {/* Background Slider */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
          style={{ backgroundImage: `url(${slide.image})` }}
        ></div>
      ))}

      {/* Overlay */}
      <div className="hero-overlay"></div>

      {/* Content */}
      <div className="hero-container">
        <motion.div
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1 variants={itemVariants} className="hero-title">
            {slides[currentSlide].title}
          </motion.h1>

          <motion.p variants={itemVariants} className="hero-subtitle">
            {slides[currentSlide].subtitle}
          </motion.p>

          <motion.div variants={itemVariants} className="hero-buttons">
            <Link to="/events" className="btn btn-secondary">
              <i className="fas fa-calendar-alt"></i>
              {t('explore_events')}
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Slider Indicators */}
      <div className={`slider-indicators ${showIndicators ? 'visible' : 'hidden'}`}>
        {slides.map((_, index) => (
          <button
            key={index}
            className={`indicator ${index === currentSlide ? 'active' : ''}`}
            onClick={() => setCurrentSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
          ></button>
        ))}
      </div>

      {/* Scroll Indicator */}
      <div className="scroll-indicator">
        <i className="fas fa-chevron-down"></i>
      </div>
    </div>
  );
};

export default Hero;
