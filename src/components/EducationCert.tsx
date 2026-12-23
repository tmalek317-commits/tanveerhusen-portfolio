import { certificationsData, educationData } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

export const EducationCert = () => {
  const scope = useReveal<HTMLElement>();

  return (
    <section id="education" ref={scope} className="wrap grid gap-20 py-24 md:py-36 lg:grid-cols-[1.4fr_1fr] lg:gap-24">
      <div>
        <h2 data-lines className="title">Education</h2>
        <ul className="mt-10 md:mt-14">
          {educationData.map((edu) => (
            <li key={edu.degree} className="relative py-7">
              <span data-rule className="absolute inset-x-0 top-0 h-px bg-line" />
              <h3 data-rise className="text-xl font-bold text-ink md:text-2xl">{edu.degree}</h3>
              <p data-rise className="mt-2 text-lg text-body">{edu.institution}</p>
              <p data-rise className="mt-2 flex flex-wrap gap-x-6 text-muted">
                <span>{edu.period}</span>
                <span>CGPA <strong className="text-accent">{edu.cgpa}</strong></span>
              </p>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h2 data-lines className="display text-ink text-[clamp(1.9rem,3.4vw,3.1rem)] lg:pt-[1.1em]">Certifications</h2>
        <ul className="mt-10 md:mt-14">
          {certificationsData.map((cert) => (
            <li key={cert.title} className="relative py-7">
              <span data-rule className="absolute inset-x-0 top-0 h-px bg-line" />
              <h3 data-rise className="text-lg font-bold text-ink">{cert.title}</h3>
              <p data-rise className="mt-1 text-body">Issued by {cert.issuer}</p>
            </li>
          ))}
        </ul>
        <p data-rise className="mt-4 leading-relaxed text-muted">
          <strong className="text-ink">Continuous upskilling:</strong> dedicated to ongoing mastery of modern Laravel releases, PHP design patterns, MySQL query optimization and REST API standards.
        </p>
      </div>
    </section>
  );
};
