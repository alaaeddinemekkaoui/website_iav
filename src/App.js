import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './styles/global.css';

// Components
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Domains from './components/Domains/Domains';
import Agenda from './components/Agenda/Agenda';
import NewsEvents from './components/NewsEvents/NewsEvents';
import Story from './components/Story/Story';
import Rankings from './components/Rankings/Rankings';
import Partnerships from './components/Partnerships/Partnerships';
import Footer from './components/Footer/Footer';

// Pages (we'll create these)
const Home = () => (
  <>
    <Hero />
    <Domains />
    <Agenda />
    <NewsEvents />
    <Story />
    <Rankings />
    <Partnerships />
  </>
);

const About = () => (
  <div style={{ minHeight: '100vh', paddingTop: '80px', paddingBottom: '80px', maxWidth: '1200px', margin: '0 auto', padding: '80px 20px' }}>
    <h1>About IAV Hassan II</h1>
    <p>Comprehensive information about our institution, mission, and values coming soon...</p>
  </div>
);

const Contact = () => (
  <div style={{ minHeight: '100vh', paddingTop: '80px', paddingBottom: '80px', maxWidth: '1200px', margin: '0 auto', padding: '80px 20px' }}>
    <h1>Contact Us</h1>
    <p>Contact form and information coming soon...</p>
  </div>
);

function App() {
  // Show scroll to top button
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        document.body.classList.add('scroll-down');
      } else {
        document.body.classList.remove('scroll-down');
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <Router>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;
