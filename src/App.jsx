import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import HowISolve from './sections/HowISolve';
import Projects from './sections/Projects';
import Services from './sections/Services';
import Timeline from './sections/Timeline';
import GitHubShowcase from './sections/GitHubShowcase';
import Contact from './sections/Contact';

function MainPortfolio() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <HowISolve />
      <Projects />
      <Services />
      <Timeline />
      <GitHubShowcase />
      <Contact />
    </>
  );
}

function App() {
  return (
    <Router>
      <div className="relative min-h-screen text-slate-100 flex flex-col justify-between selection:bg-accentCyan/30 selection:text-white">
        
        {/* Navigation bar */}
        <Navbar />

        {/* Content routing panels */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<MainPortfolio />} />
            {/* Path slots are ready for deep project stories or case-studies */}
          </Routes>
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;
