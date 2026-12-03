import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../../data/portfolio';

const NAV_LINKS = [
  { label: 'About', hash: '#about' },
  { label: 'Projects', hash: '#projects' },
  { label: 'Experience', hash: '#experience' },
  { label: 'Contact', hash: '#contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isProjectPage = location.pathname.startsWith('/projects/');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setMobileOpen(false);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (hash: string) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate('/' + hash);
      return;
    }
    const target = document.querySelector(hash);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'border-b border-border bg-canvas/95 backdrop-blur-sm'
          : 'border-b border-transparent bg-canvas'
      }`}
    >
      <div className="editorial-container flex h-16 items-center justify-between">
        <Link
          to="/"
          onClick={() => {
            if (location.pathname === '/') {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          className="font-serif text-[1.125rem] font-normal tracking-tight text-ink transition-colors hover:text-accent"
        >
          {PROFILE.name}
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((item) => {
            const isActive = item.hash === '#projects' && isProjectPage;
            return (
              <button
                key={item.hash}
                type="button"
                onClick={() => handleNavClick(item.hash)}
                aria-current={isActive ? 'page' : undefined}
                className={`cursor-pointer text-sm underline-offset-4 decoration-border-strong transition-colors hover:text-ink hover:underline ${
                  isActive ? 'font-medium text-accent underline decoration-accent' : 'text-ink-secondary'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <a
            href={PROFILE.resumePath}
            download={PROFILE.resumeFilename}
            className="rounded-xs border border-border-strong px-3.5 py-1.5 text-xs font-medium text-ink transition-colors hover:border-ink hover:bg-subtle/60"
          >
            Resume
          </a>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xs border border-border text-ink md:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-border bg-canvas px-5 py-5 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <button
                key={item.hash}
                type="button"
                onClick={() => handleNavClick(item.hash)}
                className="flex min-h-[44px] w-full cursor-pointer items-center justify-between border-b border-border/60 text-left text-base font-medium text-ink-secondary transition-colors hover:text-ink"
              >
                <span>{item.label}</span>
              </button>
            ))}
            <a
              href={PROFILE.resumePath}
              download={PROFILE.resumeFilename}
              className="mt-4 inline-flex min-h-[44px] items-center justify-center rounded-xs bg-accent px-4 py-2.5 text-sm font-medium text-canvas transition-colors hover:bg-accent-hover"
            >
              Download Resume (PDF)
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
