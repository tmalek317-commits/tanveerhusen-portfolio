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
        className="focus:outline-none bg-surface border border-line w-full max-w-4xl max-h-[92vh] rounded-2xl shadow-2xl overflow-y-auto flex flex-col justify-between scrollbar-thin text-body"
      >
        {/* Header Bar */}
        <div className="sticky top-0 z-20 bg-card px-6 py-4 border-b border-line flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-lg bg-accent/20 text-accent">
              <Code2 className="w-5 h-5" />
            </span>
            <div>
              <h3 id="resume-modal-title" className="text-lg font-bold text-ink tracking-tight">
                Resume Overview
              </h3>
              <span className="text-xs text-muted">Tanveerhusen Malek</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-3.5 py-1.5 rounded-xl bg-page border border-control text-body text-xs font-medium flex items-center gap-1.5 hover:border-accent transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5 text-accent" />
              <span>Print / PDF</span>
            </button>

            <button
              onClick={onClose}
              aria-label="Close"
              className="p-2 rounded-xl bg-page border border-control text-muted hover:text-ink hover:border-accent transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Resume Content Container (Printable Area) */}
        <div className="p-6 sm:p-10 space-y-8 print:text-black print:bg-white">
          
          {/* Header Block */}
          <div className="border-b border-line pb-6 space-y-3">
            <h1 className="text-3xl font-extrabold text-ink tracking-tight">
              {personalInfo.name}
            </h1>
            <p className="text-lg font-semibold text-accent">
              {personalInfo.title}
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs text-muted pt-2">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-accent" /> {personalInfo.location}
              </span>
              <span className="flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-accent" /> {personalInfo.email}
              </span>
              <span className="flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-accent" /> {personalInfo.phone}
              </span>
              <span className="flex items-center gap-1">
                <LinkedInIcon className="w-3.5 h-3.5 text-accent" /> {personalInfo.linkedinDisplay}
              </span>
            </div>
          </div>

          {/* Professional Summary */}
          <div className="space-y-2">
            <h2 className="text-xs font-bold text-muted uppercase tracking-wider">
              Professional Summary
            </h2>
            <p className="text-sm text-body leading-relaxed bg-page p-4 rounded-xl border border-line/60">
              {personalInfo.aboutDetailed}
            </p>
          </div>

          {/* Core Technical Skills */}
          <div className="space-y-3">
            <h2 className="text-xs font-bold text-muted uppercase tracking-wider">
              Technical Skills Summary
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {skillGroupsData.map((group) => (
                <div key={group.category} className="p-3 rounded-lg bg-page border border-line/60">
                  <span className="font-bold text-accent block mb-1">{group.category}</span>
                  <span className="text-body">{group.items.map((skill) => skill.name).join(', ')}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div className="space-y-4">
            <h2 className="text-xs font-bold text-muted uppercase tracking-wider flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-accent" />
              Professional Experience
            </h2>

            <div className="p-5 rounded-xl bg-page border border-line space-y-4">
              <div className="flex justify-between items-start flex-wrap gap-2">
                <div>
                  <h3 className="text-base font-bold text-ink">{experienceData.position}</h3>
                </div>
                <span className="text-xs text-muted bg-card px-2.5 py-1 rounded">
                  {experienceData.period}
                </span>
              </div>

              <p className="text-xs text-body leading-relaxed">
                {experienceData.description}
              </p>

              <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-body pt-2 border-t border-line/60">
                {experienceData.responsibilities.map((resp, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-accent flex-shrink-0 mt-0.5" />
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>

              {experienceData.note && (
                <p className="text-xs text-muted">{experienceData.note}</p>
              )}
            </div>
          </div>

          {/* Projects */}
          <div className="space-y-4">
            <h2 className="text-xs font-bold text-muted uppercase tracking-wider flex items-center gap-2">
              <FolderCheck className="w-4 h-4 text-accent" />
              Key Projects
            </h2>

            {featuredProjects.map((project) => (
              <div key={project.id} className="p-5 rounded-xl bg-page border border-line space-y-3">
                <div>
                  <h3 className="text-base font-bold text-ink">{project.name} – {project.category}</h3>
                  <span className="text-xs text-accent">{project.technology.join(', ')}</span>
                </div>
                <ul className="list-disc pl-4 space-y-1.5 text-xs text-body">
                  {project.keyFeatures.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}

            <p className="text-xs text-body">
              <span className="font-bold text-ink">Additional projects:</span>{' '}
              {additionalProjects.map((project) => project.name).join(', ')} and other business applications.
            </p>
          </div>

          {/* Education & Certifications Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Education */}
            <div className="space-y-3">
              <h2 className="text-xs font-bold text-muted uppercase tracking-wider flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-accent" />
                Education
              </h2>
              <div className="space-y-2.5">
                {educationData.map((edu, idx) => (
                  <div key={idx} className="p-3 rounded-lg bg-page border border-line/60 text-xs">
                    <div className="flex justify-between font-bold text-ink">
                      <span>{edu.degree}</span>
                      <span className="text-accent">CGPA: {edu.cgpa}</span>
                    </div>
                    <span className="text-muted block mt-1">{edu.institution} ({edu.period})</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div className="space-y-3">
              <h2 className="text-xs font-bold text-muted uppercase tracking-wider flex items-center gap-2">
                <Award className="w-4 h-4 text-accent" />
                Certifications
              </h2>
              <div className="space-y-2.5">
                {certificationsData.map((cert, idx) => (
                  <div key={idx} className="p-3 rounded-lg bg-page border border-line/60 text-xs">
                    <span className="font-bold text-ink block">{cert.title}</span>
                    <span className="text-muted">Issued by {cert.issuer}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="bg-card px-6 py-4 border-t border-line flex justify-end gap-3">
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
