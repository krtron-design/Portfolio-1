import { Globe, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const CURRENT_YEAR = new Date().getFullYear();

function LinkedInIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const socialIcons = {
  linkedin: LinkedInIcon,
  mail: Mail,
  globe: Globe,
};

export function Footer() {
  const { teacher, navLinks, social } = portfolioData;

  return (
    <footer className="bg-cream border-t border-cream-border py-12 sm:py-14">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          {/* Teacher Name & Tagline */}
          <div>
            <a
              href="#home"
              className="font-serif text-2xl font-semibold text-charcoal hover:text-forest transition-colors"
            >
              {teacher.name}
            </a>
            <p className="mt-1.5 text-sm text-muted italic font-serif">
              &ldquo;{teacher.tagline}&rdquo;
            </p>
          </div>

          {/* Navigation Links */}
          <nav aria-label="Footer Navigation" className="flex flex-wrap gap-x-7 gap-y-2">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="text-sm font-medium text-charcoal/80 hover:text-forest transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social Icons */}
          <div className="flex items-center gap-3">
            {social.map((item) => {
              const Icon = socialIcons[item.type] || Globe;
              const isExternal = item.href.startsWith('http');
              return (
                <a
                  key={item.label}
                  href={item.href}
                  aria-label={item.label}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-sage-light border border-cream-border text-forest hover:bg-forest hover:text-cream hover:-translate-y-0.5 transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              );
            })}
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-cream-border/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted">
          <p>
            &copy; {CURRENT_YEAR} {teacher.name}. All rights reserved.
          </p>
          <p>Crafted with care for meaningful education.</p>
        </div>
      </div>
    </footer>
  );
}
