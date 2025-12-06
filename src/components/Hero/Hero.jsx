import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import './Hero.css';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      title: 'Institut Agronomique et Vétérinaire Hassan II',
      subtitle: 'Shaping Sustainable Futures',
      image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80'
    },
    {
      id: 2,
      title: 'World-Class Education',
      subtitle: 'Excellence in Agriculture & Veterinary Sciences',
      image: 'https://images.unsplash.com/photo-1576091160550-112173f7f869?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80'
    },
    {
      id: 3,
      title: 'Innovation & Research',
      subtitle: 'Addressing Global Challenges',
      image: 'https://images.unsplash.com/photo-1578996999985-d0c1a0a22f3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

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
            <a href="#domains" className="btn btn-primary" onClick={(e) => {
              e.preventDefault();
              document.getElementById('domains')?.scrollIntoView({ behavior: 'smooth' });
            }}>
              <i className="fas fa-graduation-cap"></i>
              Discover Our Programs
            </a>
            <a href="#agenda" className="btn btn-secondary" onClick={(e) => {
              e.preventDefault();
              document.getElementById('agenda')?.scrollIntoView({ behavior: 'smooth' });
            }}>
              <i className="fas fa-calendar-alt"></i>
              Explore Events
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Slider Indicators */}
      <div className="slider-indicators">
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
        <span>Scroll to explore</span>
        <i className="fas fa-chevron-down"></i>
      </div>
    </div>
  );
};

export default Hero;
