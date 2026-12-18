import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Credentials from './components/Credentials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import NotFound from './components/NotFound';

function isValidHomePath(pathname) {
  const clean = pathname.replace(/\/+$/, '') || '/';
  return clean === '/' || clean === '/abhi_portfolio' || clean === '/abhi_portfolio/index.html';
}

export default function App() {
  const [isNotFound, setIsNotFound] = useState(() => !isValidHomePath(window.location.pathname));
  const [toast, setToast] = useState(null);

  useEffect(() => {
    document.title = isNotFound
      ? '404 — Page Not Found | Abhishek Gopale'
      : 'Abhishek Gopale | Full-Stack, Applied AI & Cloud/DevOps Engineer';
  }, [isNotFound]);

  useEffect(() => {
    const onPopState = () => {
      setIsNotFound(!isValidHomePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const notify = (type, message) => {
    setToast({ type, message });
    setTimeout(() => {
      setToast((current) => (current?.message === message ? null : current));
    }, 3500);
  };

  const handleGoHome = (hash = '#top') => {
    const base = import.meta.env.BASE_URL || '/';
    window.history.pushState(null, '', `${base}${hash === '#top' ? '' : hash}`);
    setIsNotFound(false);

    requestAnimationFrame(() => {
      if (hash === '#top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const target = document.querySelector(hash);
        target?.scrollIntoView({ behavior: 'smooth' });
      }
    });
  };

  return (
    <div className="app-shell">
      <Navbar isNotFound={isNotFound} onGoHome={handleGoHome} onNotify={notify} />

      <main className="main-content">
        {isNotFound ? (
          <NotFound onGoHome={handleGoHome} />
        ) : (
          <>
            <Hero onNotify={notify} />
            <Experience />
            <Projects />
            <Skills />
            <Credentials onNotify={notify} />
            <Contact onNotify={notify} />
          </>
        )}
      </main>

      <Footer isNotFound={isNotFound} onGoHome={handleGoHome} />

      {toast && (
        <div
          className={`toast-banner ${toast.type}`}
          role={toast.type === 'error' ? 'alert' : 'status'}
        >
          {toast.message}
        </div>
      )}
    </div>
  );
}
