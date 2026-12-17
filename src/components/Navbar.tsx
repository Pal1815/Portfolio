import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { PORTFOLIO_IDENTITY } from '../data/portfolio';
import type { PageRoute } from './CircuitNeuralCanvas';

interface NavbarProps {
  activePage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

const NAV_LINKS: Array<{ id: PageRoute; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Me' },
  { id: 'projects', label: 'Featured Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'resume', label: 'View My Resume' },
];

export default function Navbar({ activePage, onNavigate }: NavbarProps) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const currentY = window.scrollY;
        if (currentY > 120 && currentY > lastY + 8) {
          setHidden(true);
        } else if (currentY < lastY - 8 || currentY <= 80) {
          setHidden(false);
        }
        lastY = currentY;
        ticking = false;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={false}
      animate={{ y: hidden ? '-100%' : '0%' }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 inset-x-0 z-40 border-b print:hidden"
      style={{
        backgroundColor: 'var(--color-surface-glass)',
        borderColor: 'var(--color-border)',
      }}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="font-display text-lg font-bold tracking-tight whitespace-nowrap shrink-0 cursor-pointer transition-opacity hover:opacity-90"
          style={{ color: 'var(--color-text)' }}
        >
          {PORTFOLIO_IDENTITY.fullName}
        </button>

        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                data-active={isActive ? 'true' : 'false'}
                className="link-underline py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                style={{
                  color: isActive ? 'var(--color-primary)' : 'var(--color-text-muted)',
                }}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="shrink-0">
          <a
            href={`mailto:${PORTFOLIO_IDENTITY.email}`}
            className="inline-flex items-center justify-center px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg whitespace-nowrap shrink-0 transition-transform duration-200 hover:-translate-y-0.5"
            style={{
              backgroundColor: 'var(--color-primary)',
              color: 'var(--color-on-primary)',
            }}
          >
            Get in Touch
          </a>
        </div>
      </div>

      {/* Mobile Sub-page Navigation Strip */}
      <nav
        aria-label="Mobile Navigation"
        className="flex md:hidden items-center gap-4 px-5 pb-2.5 overflow-x-auto text-xs font-medium"
      >
        {NAV_LINKS.map((item) => {
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className="whitespace-nowrap shrink-0 cursor-pointer"
              style={{
                color: isActive ? 'var(--color-primary)' : 'var(--color-text-muted)',
              }}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </motion.header>
  );
}
