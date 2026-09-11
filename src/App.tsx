import { useState } from 'react';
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
import { WhatIBring } from './components/WhatIBring';
import { EducationCert } from './components/EducationCert';
import { CareerFocus } from './components/CareerFocus';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';

export function App() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#08090B] text-[#F5F5F5] font-sans antialiased selection:bg-[#FF2D20]/30 selection:text-white relative">
      
      {/* Sticky Top Navigation */}
      <Navbar onOpenContact={() => {
        const el = document.getElementById('contact');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }} />

      {/* Main Content Sections */}
      <main>
        <Hero onOpenResume={() => setResumeOpen(true)} />
        <Highlights />
        <About />
        <WhatIDo />
        <Skills />
        <Experience />
        <SelectedWork />
        <AdditionalWork />
        <Approach />
        <WhatIBring />
        <EducationCert />
        <CareerFocus />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Resume Modal */}
      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />

    </div>
  );
}

export default App;
