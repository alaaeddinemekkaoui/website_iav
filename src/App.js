import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './styles/global.css';

// Context
import { LanguageProvider } from './context/LanguageContext';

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

const SimplePage = ({ title, body }) => (
  <div style={{ minHeight: '100vh', paddingTop: '80px', paddingBottom: '80px', maxWidth: '1200px', margin: '0 auto', padding: '80px 20px' }}>
    <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{title}</h1>
    <p style={{ fontSize: '1.1rem', lineHeight: 1.6 }}>{body || 'Coming soon...'}</p>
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
    <LanguageProvider>
      <Router>
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<SimplePage title="About IAV Hassan II" body="Comprehensive information about our institution, mission, and values coming soon..." />} />
            <Route path="/contact" element={<SimplePage title="Contact Us" body="Contact form and information coming soon..." />} />
            <Route path="/events" element={<SimplePage title="Events" body="Explore our upcoming seminars, workshops, and conferences." />} />
            <Route path="/news" element={<SimplePage title="News" body="Dive into the latest stories and achievements from IAV Hassan II." />} />
            <Route path="/history" element={<SimplePage title="Notre Histoire" body="Coming soon..." />} />
            <Route path="/services" element={<SimplePage title="Services" body="Coming soon..." />} />
            <Route path="/statistics" element={<SimplePage title="L'IAV Hassan II en Chiffres" body="Coming soon..." />} />
            <Route path="/student-life" element={<SimplePage title="Vie Étudiante" body="Coming soon..." />} />
            <Route path="/scholarships" element={<SimplePage title="Bourses et appels à projets" body="Coming soon..." />} />
            <Route path="/funding" element={<SimplePage title="Opportunités de financement" body="Coming soon..." />} />
            <Route path="/formation-organization" element={<SimplePage title="Organisation de la formation" body="Coming soon..." />} />
            <Route path="/cycle-preparatoire" element={<SimplePage title="Cycle Préparatoire" body="Coming soon..." />} />
            <Route path="/cycle-ingenieur" element={<SimplePage title="Cycle d'ingénieur" body="Coming soon..." />} />
            <Route path="/veterinary-medicine" element={<SimplePage title="Médecine Vétérinaire" body="Coming soon..." />} />
            <Route path="/masters" element={<SimplePage title="Les Masters accrédités" body="Coming soon..." />} />
            <Route path="/continuing-education" element={<SimplePage title="Formation Continue" body="Coming soon..." />} />
            <Route path="/research-scientific" element={<SimplePage title="Recherche Scientifique" body="Coming soon..." />} />
            <Route path="/research-centers" element={<SimplePage title="Centres de Recherche" body="Coming soon..." />} />
            <Route path="/publications" element={<SimplePage title="Publications" body="Coming soon..." />} />
            <Route path="/research-projects" element={<SimplePage title="Projets de Recherche" body="Coming soon..." />} />
            <Route path="/cooperation-national" element={<SimplePage title="Coopération Nationale" body="Coming soon..." />} />
            <Route path="/cooperation-international" element={<SimplePage title="Coopération Internationale" body="Coming soon..." />} />
            <Route path="/financing-opportunities" element={<SimplePage title="Opportunités de financement" body="Coming soon..." />} />
            <Route path="/partners" element={<SimplePage title="Nos Partenaires" body="Coming soon..." />} />
            <Route path="/ethics-presentation" element={<SimplePage title="Éthique - Présentation" body="Coming soon..." />} />
            <Route path="/ethics-scope" element={<SimplePage title="Éthique - Objet et champs d'action" body="Coming soon..." />} />
            <Route path="/ethics-requests" element={<SimplePage title="Éthique - Dépôt et examen des demandes" body="Coming soon..." />} />
            <Route path="/ethics-monitoring" element={<SimplePage title="Éthique - Suivi des projets" body="Coming soon..." />} />
            <Route path="/ethics-forms" element={<SimplePage title="Éthique - Formulaires et ressources en ligne" body="Coming soon..." />} />
            {/* Catch-all redirect to home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </Router>
    </LanguageProvider>
  );
}

export default App;
