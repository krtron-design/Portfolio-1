import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export function Navbar({ activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => setMobileOpen(false);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-cream/92 backdrop-blur-md border-b border-cream-border/80 shadow-[0_4px_24px_rgba(41,45,42,0.04)] py-3.5'
          : 'bg-transparent py-5'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="max-w-6xl mx-auto px-5 sm:px-8 flex items-center justify-between"
      >
        {/* Brand / Teacher Name */}
        <a
          href="#home"
          className="group flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-forest rounded-md"
        >
          <span className="font-serif text-xl sm:text-2xl font-semibold text-charcoal tracking-tight group-hover:text-forest transition-colors">
            {portfolioData.teacher.name}
          </span>
          <span className="text-[11px] uppercase tracking-[0.2em] text-muted font-medium">
            {portfolioData.teacher.subtitle}
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-7">
            {portfolioData.navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className={`relative py-1 text-sm font-medium transition-colors duration-200 ${
                      isActive ? 'text-forest' : 'text-charcoal/80 hover:text-forest'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-dot"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute -bottom-1 left-0 right-0 mx-auto h-0.5 w-4 rounded-full bg-forest"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-full bg-forest px-5 py-2.5 text-sm font-medium text-cream shadow-xs hover:bg-forest-hover hover:-translate-y-0.5 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
          >
            Contact Me
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-cream-elevated border border-cream-border text-charcoal hover:text-forest hover:bg-sage-light transition-colors"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden bg-cream/98 backdrop-blur-md border-b border-cream-border"
          >
            <div className="max-w-6xl mx-auto px-5 py-5 flex flex-col gap-2">
              {portfolioData.navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={handleLinkClick}
                    className={`px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-sage text-forest'
                        : 'text-charcoal hover:bg-sage-light hover:text-forest'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
              <a
                href="#contact"
                onClick={handleLinkClick}
                className="mt-2 inline-flex items-center justify-center rounded-full bg-forest px-6 py-3.5 text-base font-medium text-cream hover:bg-forest-hover transition-colors"
              >
                Contact Me
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
