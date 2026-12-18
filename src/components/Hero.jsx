import { useState } from 'react';
import { ArrowDownRight, Download, MapPin, Terminal } from 'lucide-react';
import { profile } from '../data/profile';

export default function Hero({ onNotify }) {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="top" className="section hero-section">
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="location-pill">
            <MapPin size={14} />
            <span>{profile.location}</span>
          </div>

          <h1 className="hero-title">
            Hi, I&apos;m <span className="text-gradient">{profile.name}</span>
          </h1>
          <p className="hero-role">{profile.role}</p>
          <p className="hero-summary">{profile.summary}</p>

          <div className="hero-stack-bar">
            <Terminal size={15} />
            <span>FastAPI • Node.js • React / Next.js • RAG &amp; Qdrant • Docker • AWS</span>
          </div>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              <span>View Engineering Work</span>
              <ArrowDownRight size={17} />
            </a>
            <a
              href={profile.resumePath}
              download="Abhishek_Gopale_Resume.pdf"
              className="btn btn-secondary"
              onClick={() => onNotify('success', 'Resume PDF download started.')}
            >
              <Download size={17} />
              <span>Download Resume</span>
            </a>
          </div>

          <div className="hero-socials">
            {profile.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer noopener"
                className="social-chip"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>

        <div className="hero-media">
          <div className="avatar-frame">
            {!imgError ? (
              <img
                src={profile.photoPath}
                alt={profile.name}
                className="avatar-img"
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="avatar-fallback" aria-label={profile.name}>
                {profile.initials}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
