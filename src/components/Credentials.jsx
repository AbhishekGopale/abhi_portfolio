import { useState } from 'react';
import { Award, Code2, GraduationCap, X } from 'lucide-react';
import { certifications, dsaHighlight, education } from '../data/credentials';

export default function Credentials({ onNotify }) {
  const [selectedCert, setSelectedCert] = useState(null);
  const [failedImages, setFailedImages] = useState({});

  const markImageFailed = (id) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
    onNotify('error', 'A certificate preview failed to load.');
  };

  return (
    <section id="credentials" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Background</span>
          <h2 className="section-title">Education, DSA &amp; Certifications</h2>
        </div>

        <div className="credentials-top-grid">
          <div className="card">
            <div className="icon-heading">
              <GraduationCap size={20} />
              <h3 className="card-title">{education.degree}</h3>
            </div>
            <p className="card-subtitle">
              {education.institution} • {education.period}
            </p>
            <p className="card-desc">{education.coursework}</p>
          </div>

          <div className="card">
            <div className="icon-heading">
              <Code2 size={20} />
              <h3 className="card-title">{dsaHighlight.title}</h3>
            </div>
            <p className="card-desc">{dsaHighlight.detail}</p>
          </div>
        </div>

        <div className="cert-grid">
          {certifications.map((cert) => (
            <button
              key={cert.id}
              type="button"
              className="card cert-card"
              onClick={() => setSelectedCert(cert)}
            >
              {!failedImages[cert.id] ? (
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="cert-thumb"
                  loading="lazy"
                  onError={() => markImageFailed(cert.id)}
                />
              ) : (
                <div className="cert-fallback">
                  <Award size={28} />
                </div>
              )}
              <div className="cert-meta">
                <h4>{cert.title}</h4>
                <p>{cert.issuer}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selectedCert && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selectedCert.title}
          onClick={() => setSelectedCert(null)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <h3>{selectedCert.title}</h3>
                <p>{selectedCert.issuer}</p>
              </div>
              <button
                type="button"
                className="icon-btn"
                aria-label="Close certificate preview"
                onClick={() => setSelectedCert(null)}
              >
                <X size={20} />
              </button>
            </div>
            <img
              src={selectedCert.image}
              alt={selectedCert.title}
              className="modal-image"
            />
          </div>
        </div>
      )}
    </section>
  );
}
