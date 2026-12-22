import React from 'react';
import { GraduationCap, Award, Calendar, BookOpen, CheckCircle2 } from 'lucide-react';
import { educationData, certificationsData } from '../data/portfolioData';

export const EducationCert: React.FC = () => {
  return (
    <section id="education" className="py-16 md:py-20 bg-[#08090B] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column - Education Timeline */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#FF2D20]/10 border border-[#FF2D20]/20 text-[#FF2D20] text-xs font-mono font-semibold uppercase">
                <GraduationCap className="w-3.5 h-3.5" />
                Academic Background
              </span>
              <h2 className="text-3xl font-extrabold text-white tracking-tight">
                Education
              </h2>
            </div>

            <div className="space-y-6 relative border-l-2 border-white/10 pl-6 ml-3">
              {educationData.map((edu, idx) => (
                <div key={idx} className="relative group">
                  {/* Timeline Dot */}
                  <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-[#08090B] border-2 border-[#FF2D20] group-hover:bg-[#FF2D20] transition-colors"></div>

                  <div className="glass-card p-6 rounded-2xl border border-white/10 space-y-3 hover:border-[#FF2D20]/40 transition-all">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="px-3 py-1 rounded-md bg-[#FF2D20]/15 border border-[#FF2D20]/30 text-[#FF2D20] text-xs font-mono font-bold">
                        CGPA: {edu.cgpa}
                      </span>
                      <span className="text-xs text-gray-400 font-mono flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#FF2D20]" />
                        {edu.period}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-white tracking-wide">
                      {edu.degree}
                    </h3>

                    <p className="text-sm font-medium text-gray-300 flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-gray-400" />
                      {edu.institution}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Certifications */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#FF2D20]/10 border border-[#FF2D20]/20 text-[#FF2D20] text-xs font-mono font-semibold uppercase">
                <Award className="w-3.5 h-3.5" />
                Certifications & Courses
              </span>
              <h2 className="text-3xl font-extrabold text-white tracking-tight">
                Certifications
              </h2>
            </div>

            <div className="space-y-4">
              {certificationsData.map((cert, idx) => (
                <div
                  key={idx}
                  className="glass-card p-6 rounded-2xl border border-white/10 space-y-3 hover:border-[#FF2D20]/40 transition-all transform hover:-translate-y-1 group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-xl bg-[#08090B] border border-white/10 text-amber-400 group-hover:border-[#FF2D20]/50 transition-all">
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white tracking-wide group-hover:text-[#FF2D20] transition-colors">
                        {cert.title}
                      </h3>
                      <span className="text-xs text-gray-400 font-mono flex items-center gap-1.5 mt-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        Issued by {cert.issuer}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Note box */}
            <div className="p-4 rounded-xl bg-[#0F1115] border border-white/5 text-xs text-gray-400 font-mono leading-relaxed">
              <span className="text-[#FF2D20] font-bold">Continuous Upskilling:</span> Dedicated to ongoing mastery of modern Laravel releases, PHP design patterns, MySQL query optimization, and REST API standards.
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
