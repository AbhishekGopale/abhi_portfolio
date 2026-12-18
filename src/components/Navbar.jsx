import { useEffect, useState } from 'react';
import { Menu, X, Download } from 'lucide-react';
import { profile } from '../data/profile';

export default function Navbar({ isNotFound, onGoHome, onNotify }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavClick = (href) => {
    setMenuOpen(false);
    if (isNotFound) {
      onGoHome(href);
    }
  };

  return (
    <header className="navbar-wrapper">
      <div className="container navbar-inner">
        <a
          href={`${import.meta.env.BASE_URL}#top`}
          className="brand-logo"
          onClick={(e) => {
            e.preventDefault();
            setMenuOpen(false);
            onGoHome('#top');
          }}
          aria-label="Abhishek Gopale Home"
        >
          <span className="brand-badge">{profile.initials}</span>
          <span className="brand-name">{profile.name}</span>
        </a>

        <nav className="nav-desktop" aria-label="Primary Navigation">
          {profile.navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="nav-link"
              onClick={(e) => {
                if (isNotFound) {
                  e.preventDefault();
                  handleNavClick(item.href);
                }
              }}
            >
              {item.label}
            </a>
          ))}
          <a
            href={profile.resumePath}
            download="Abhishek_Gopale_Resume.pdf"
            className="btn btn-primary btn-sm"
            onClick={() => onNotify('success', 'Resume download started.')}
          >
            <Download size={15} />
            <span>Resume</span>
          </a>
        </nav>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {menuOpen && (
        <nav className="nav-mobile" aria-label="Mobile Navigation">
          {profile.navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="nav-mobile-link"
              onClick={(e) => {
                if (isNotFound) {
                  e.preventDefault();
                }
                handleNavClick(item.href);
              }}
            >
              {item.label}
            </a>
          ))}
          <a
            href={profile.resumePath}
            download="Abhishek_Gopale_Resume.pdf"
            className="btn btn-primary btn-full"
            onClick={() => {
              setMenuOpen(false);
              onNotify('success', 'Resume download started.');
            }}
          >
            <Download size={16} />
            <span>Download Resume (PDF)</span>
          </a>
        </nav>
      )}
    </header>
  );
}
