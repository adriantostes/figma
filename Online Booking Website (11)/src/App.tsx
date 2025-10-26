import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Concept } from './components/Concept';
import { Services } from './components/Services';
import { Barbers } from './components/Barbers';
import { Locations } from './components/Locations';
import { Gallery } from './components/Gallery';
import { BookingSection } from './components/BookingSection';
import { Footer } from './components/Footer';
import { BookingPage } from './components/BookingPage';
import { DashboardPage } from './components/DashboardPage';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const handleNavigate = (section: string) => {
    setCurrentPage(section);
    
    // Scroll to top on navigation
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // If navigating to a section on the home page, scroll to it after a short delay
    if (section !== 'agendar' && section !== 'painel' && section !== 'home') {
      setTimeout(() => {
        const element = document.getElementById(section);
        if (element) {
          const headerOffset = 120;
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      }, 100);
    }
  };

  // Handle scroll to update current section
  useEffect(() => {
    if (currentPage === 'home') {
      const handleScroll = () => {
        const sections = ['conceito', 'servicos', 'barbeiros', 'unidades', 'galeria', 'contato'];
        const scrollPosition = window.scrollY + 200;

        for (const section of sections) {
          const element = document.getElementById(section);
          if (element) {
            const { offsetTop, offsetHeight } = element;
            if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
              setCurrentPage(section);
              break;
            }
          }
        }

        // If at the top, set to home
        if (window.scrollY < 100) {
          setCurrentPage('home');
        }
      };

      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, [currentPage]);

  // Add smooth scroll behavior globally
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  // Render different pages
  if (currentPage === 'agendar') {
    return <BookingPage onNavigate={handleNavigate} />;
  }

  if (currentPage === 'painel') {
    return <DashboardPage onNavigate={handleNavigate} />;
  }

  // Home page with all sections
  return (
    <div className="min-h-screen bg-black overflow-x-hidden">
      <Header onNavigate={handleNavigate} currentPage={currentPage} />
      <main>
        <Hero onNavigate={handleNavigate} />
        <Concept onNavigate={handleNavigate} />
        <Services />
        <Barbers />
        <Locations onNavigate={handleNavigate} />
        <Gallery />
        <BookingSection onNavigate={handleNavigate} />
      </main>
      <Footer />
    </div>
  );
}
