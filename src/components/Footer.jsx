import { profile } from '../data/profile';

export default function Footer({ isNotFound, onGoHome }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <a
            href={`${import.meta.env.BASE_URL}#top`}
            className="brand-logo"
            onClick={(e) => {
              e.preventDefault();
              onGoHome('#top');
            }}
          >
            <span className="brand-badge">{profile.initials}</span>
            <span className="brand-name">{profile.name}</span>
          </a>
          <p className="footer-note">Full-Stack, Applied AI &amp; Cloud/DevOps Engineering</p>
        </div>

        <div className="footer-links">
          {profile.navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                if (isNotFound) {
                  e.preventDefault();
                  onGoHome(item.href);
                }
              }}
            >
              {item.label}
            </a>
          ))}
          {profile.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer noopener"
            >
              {social.label}
            </a>
          ))}
        </div>

        <p className="footer-copy">&copy; {currentYear} {profile.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
