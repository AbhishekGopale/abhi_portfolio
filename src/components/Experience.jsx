import { Briefcase, ExternalLink, MapPin } from 'lucide-react';
import { experiences } from '../data/experience';

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Work History</span>
          <h2 className="section-title">Production Engineering Experience</h2>
        </div>

        <div className="timeline">
          {experiences.map((exp) => (
            <article key={exp.id} className="card timeline-card">
              <div className="timeline-head">
                <div>
                  <h3 className="card-title">{exp.role}</h3>
                  <div className="timeline-meta">
                    <span className="company-name">
                      <Briefcase size={15} />
                      {exp.company}
                    </span>
                    <span className="meta-dot">•</span>
                    <span className="meta-item">
                      <MapPin size={14} />
                      {exp.location}
                    </span>
                  </div>
                </div>
                <div className="timeline-badges">
                  <span className="period-badge">{exp.period}</span>
                  {exp.productionUrl && (
                    <a
                      href={exp.productionUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="production-link-badge"
                    >
                      <span>{exp.productionLabel}</span>
                      <ExternalLink size={13} />
                    </a>
                  )}
                </div>
              </div>

              <ul className="bullet-list">
                {exp.highlights.map((bullet, idx) => (
                  <li key={idx}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
