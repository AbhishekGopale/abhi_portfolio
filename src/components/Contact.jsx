import { useState } from 'react';
import { Check, Copy, Mail, Phone, Send } from 'lucide-react';
import { profile } from '../data/profile';

export default function Contact({ onNotify }) {
  const [copiedField, setCopiedField] = useState(null);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState('');

  const handleCopy = async (value, label) => {
    try {
      if (!navigator.clipboard) {
        throw new Error('Clipboard unavailable');
      }
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      onNotify('success', `${label} copied to clipboard.`);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      onNotify('error', `Could not auto-copy ${label}. Please use the clickable link instead.`);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError('');
    setFormSuccess('');

    const name = formState.name.trim();
    const email = formState.email.trim();
    const message = formState.message.trim();

    if (!name || !email || !message) {
      const err = 'Please fill in your name, email address, and message before sending.';
      setFormError(err);
      onNotify('error', err);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      const err = 'Please enter a valid email address.';
      setFormError(err);
      onNotify('error', err);
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;

    const ok = 'Opening your email app with your message ready to send.';
    setFormSuccess(ok);
    onNotify('success', ok);
    setFormState({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Get In Touch</span>
          <h2 className="section-title">Contact Information</h2>
        </div>

        <div className="contact-grid">
          <div className="card contact-info-card">
            <h3 className="card-title">Direct Channels</h3>
            <p className="card-desc">
              Reach out directly by email or phone for engineering opportunities, collaborations, or project walkthroughs.
            </p>

            <div className="contact-rows">
              <div className="contact-row">
                <a href={`mailto:${profile.email}`} className="contact-link">
                  <Mail size={18} />
                  <span>{profile.email}</span>
                </a>
                <button
                  type="button"
                  className="icon-btn"
                  aria-label="Copy email address"
                  onClick={() => handleCopy(profile.email, 'Email')}
                >
                  {copiedField === 'Email' ? <Check size={16} /> : <Copy size={16} />}
                </button>
              </div>

              <div className="contact-row">
                <a href={profile.phoneHref} className="contact-link">
                  <Phone size={18} />
                  <span>{profile.phoneDisplay}</span>
                </a>
                <button
                  type="button"
                  className="icon-btn"
                  aria-label="Copy phone number"
                  onClick={() => handleCopy(profile.phoneDisplay, 'Phone number')}
                >
                  {copiedField === 'Phone number' ? <Check size={16} /> : <Copy size={16} />}
                </button>
              </div>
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

          <form className="card contact-form" onSubmit={handleSubmit} noValidate>
            <h3 className="card-title">Send a Message</h3>

            <div className="form-group">
              <label htmlFor="contact-name">Your Name</label>
              <input
                id="contact-name"
                type="text"
                value={formState.name}
                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                placeholder="Jane Doe"
                autoComplete="name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-email">Your Email</label>
              <input
                id="contact-email"
                type="email"
                value={formState.email}
                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                placeholder="jane@company.com"
                autoComplete="email"
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                rows={4}
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                placeholder="Share role details or project inquiry..."
              />
            </div>

            {formError && (
              <p className="inline-feedback error" role="alert">
                {formError}
              </p>
            )}
            {formSuccess && (
              <p className="inline-feedback success" role="status">
                {formSuccess}
              </p>
            )}

            <button type="submit" className="btn btn-primary btn-full">
              <Send size={16} />
              <span>Compose Email</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
