import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Highlights } from './components/Highlights';
import { About } from './components/About';
import { WhatIDo } from './components/WhatIDo';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { SelectedWork } from './components/SelectedWork';
import { AdditionalWork } from './components/AdditionalWork';
import { Approach } from './components/Approach';
import { EducationCert } from './components/EducationCert';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export function App() {
  return (
    <div className="min-h-screen bg-[#08090B] text-[#F5F5F5] font-sans antialiased selection:bg-[#FF2D20]/30 selection:text-white relative">
      
      {/* Sticky Top Navigation */}
      <Navbar onOpenContact={() => {
        const el = document.getElementById('contact');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }} />

      {/* Main Content Sections */}
      <main>
        <Hero />
        <Highlights />
        <About />
        <WhatIDo />
        <Skills />
        <Experience />
        <SelectedWork />
        <AdditionalWork />
        <Approach />
        <EducationCert />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

    </div>
  );
}

export default App;
