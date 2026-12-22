import React from 'react';
import { X, Printer, CheckCircle2, Mail, Phone, MapPin, Code2, Briefcase, GraduationCap, Award, FolderCheck } from 'lucide-react';
import { LinkedInIcon } from './icons/LinkedInIcon';
import { personalInfo, skillGroupsData, experienceData, featuredProjects, additionalProjects, educationData, certificationsData } from '../data/portfolioData';
import { useModalDialog } from '../hooks/useModalDialog';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const dialogRef = useModalDialog(isOpen, onClose);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
      onMouseDown={(e) => {
        if (e.target !== e.currentTarget) return;
        e.preventDefault(); // keep the focus that closing restores
        onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="resume-modal-title"
        tabIndex={-1}
        className="focus:outline-none bg-[#0F1115] border border-white/15 w-full max-w-4xl max-h-[92vh] rounded-2xl shadow-2xl overflow-y-auto flex flex-col justify-between scrollbar-thin text-gray-200"
      >
        {/* Header Bar */}
        <div className="sticky top-0 z-20 bg-[#12151A] px-6 py-4 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-lg bg-[#FF2D20]/20 text-[#FF2D20]">
              <Code2 className="w-5 h-5" />
            </span>
            <div>
              <h3 id="resume-modal-title" className="text-lg font-bold text-white tracking-tight">
                Resume Overview
              </h3>
              <span className="text-xs text-gray-400 font-mono">Tanveerhusen Malek</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-3.5 py-1.5 rounded-xl bg-[#08090B] border border-white/10 text-gray-200 text-xs font-mono font-medium flex items-center gap-1.5 hover:border-[#FF2D20] transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5 text-[#FF2D20]" />
              <span>Print / PDF</span>
            </button>

            <button
              onClick={onClose}
              aria-label="Close"
              className="p-2 rounded-xl bg-[#08090B] border border-white/10 text-gray-400 hover:text-white hover:border-[#FF2D20] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Resume Content Container (Printable Area) */}
        <div className="p-6 sm:p-10 space-y-8 print:text-black print:bg-white">
          
          {/* Header Block */}
          <div className="border-b border-white/10 pb-6 space-y-3">
            <h1 className="text-3xl font-extrabold text-white tracking-tight">
              {personalInfo.name}
            </h1>
            <p className="text-lg font-semibold text-[#FF2D20] font-mono">
              {personalInfo.title}
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-gray-400 pt-2">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#FF2D20]" /> {personalInfo.location}
              </span>
              <span className="flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-[#FF2D20]" /> {personalInfo.email}
              </span>
              <span className="flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-[#FF2D20]" /> {personalInfo.phone}
              </span>
              <span className="flex items-center gap-1">
                <LinkedInIcon className="w-3.5 h-3.5 text-[#FF2D20]" /> {personalInfo.linkedinDisplay}
              </span>
            </div>
          </div>

          {/* Professional Summary */}
          <div className="space-y-2">
            <h2 className="text-xs font-bold text-gray-400 font-mono uppercase tracking-wider">
              Professional Summary
            </h2>
            <p className="text-sm text-gray-300 leading-relaxed bg-[#08090B] p-4 rounded-xl border border-white/5">
              {personalInfo.aboutDetailed}
            </p>
          </div>

          {/* Core Technical Skills */}
          <div className="space-y-3">
            <h2 className="text-xs font-bold text-gray-400 font-mono uppercase tracking-wider">
              Technical Skills Summary
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {skillGroupsData.map((group) => (
                <div key={group.category} className="p-3 rounded-lg bg-[#08090B] border border-white/5">
                  <span className="font-bold text-[#FF2D20] font-mono block mb-1">{group.category}</span>
                  <span className="text-gray-300">{group.items.map((skill) => skill.name).join(', ')}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div className="space-y-4">
            <h2 className="text-xs font-bold text-gray-400 font-mono uppercase tracking-wider flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-[#FF2D20]" />
              Professional Experience
            </h2>

            <div className="p-5 rounded-xl bg-[#08090B] border border-white/10 space-y-4">
              <div className="flex justify-between items-start flex-wrap gap-2">
                <div>
                  <h3 className="text-base font-bold text-white">{experienceData.position}</h3>
                </div>
                <span className="text-xs text-gray-400 font-mono bg-[#12151A] px-2.5 py-1 rounded">
                  {experienceData.period}
                </span>
              </div>

              <p className="text-xs text-gray-300 leading-relaxed">
                {experienceData.description}
              </p>

              <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-gray-300 pt-2 border-t border-white/5">
                {experienceData.responsibilities.map((resp, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#FF2D20] flex-shrink-0 mt-0.5" />
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>

              {experienceData.note && (
                <p className="text-xs text-gray-400">{experienceData.note}</p>
              )}
            </div>
          </div>

          {/* Projects */}
          <div className="space-y-4">
            <h2 className="text-xs font-bold text-gray-400 font-mono uppercase tracking-wider flex items-center gap-2">
              <FolderCheck className="w-4 h-4 text-[#FF2D20]" />
              Key Projects
            </h2>

            {featuredProjects.map((project) => (
              <div key={project.id} className="p-5 rounded-xl bg-[#08090B] border border-white/10 space-y-3">
                <div>
                  <h3 className="text-base font-bold text-white">{project.name} – {project.category}</h3>
                  <span className="text-xs text-[#FF2D20] font-mono">{project.technology.join(', ')}</span>
                </div>
                <ul className="list-disc pl-4 space-y-1.5 text-xs text-gray-300">
                  {project.keyFeatures.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}

            <p className="text-xs text-gray-300">
              <span className="font-bold text-white">Additional projects:</span>{' '}
              {additionalProjects.map((project) => project.name).join(', ')} and other business applications.
            </p>
          </div>

          {/* Education & Certifications Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Education */}
            <div className="space-y-3">
              <h2 className="text-xs font-bold text-gray-400 font-mono uppercase tracking-wider flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-[#FF2D20]" />
                Education
              </h2>
              <div className="space-y-2.5">
                {educationData.map((edu, idx) => (
                  <div key={idx} className="p-3 rounded-lg bg-[#08090B] border border-white/5 text-xs">
                    <div className="flex justify-between font-bold text-white">
                      <span>{edu.degree}</span>
                      <span className="text-[#FF2D20] font-mono">CGPA: {edu.cgpa}</span>
                    </div>
                    <span className="text-gray-400 block mt-1">{edu.institution} ({edu.period})</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div className="space-y-3">
              <h2 className="text-xs font-bold text-gray-400 font-mono uppercase tracking-wider flex items-center gap-2">
                <Award className="w-4 h-4 text-amber-400" />
                Certifications
              </h2>
              <div className="space-y-2.5">
                {certificationsData.map((cert, idx) => (
                  <div key={idx} className="p-3 rounded-lg bg-[#08090B] border border-white/5 text-xs">
                    <span className="font-bold text-white block">{cert.title}</span>
                    <span className="text-gray-400 font-mono">Issued by {cert.issuer}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="bg-[#12151A] px-6 py-4 border-t border-white/10 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="btn btn-secondary"
          >
            Close Window
          </button>
          <button
            onClick={handlePrint}
            className="btn btn-primary"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Resume PDF</span>
          </button>
        </div>

      </div>
    </div>
  );
};
