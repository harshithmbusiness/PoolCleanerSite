
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Features from './components/Features';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WaterEffect from './components/WaterEffect';

const App: React.FC = () => {
  return (
    <div className="relative min-h-screen text-slate-900 font-sans bg-white selection:bg-pool-blue selection:text-white">
      <WaterEffect />
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Features />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;
