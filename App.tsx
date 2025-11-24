import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { ContactForm } from './components/ContactForm';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-brand-950 text-white selection:bg-brand-500 selection:text-white overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <ServicesSection />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
};

export default App;