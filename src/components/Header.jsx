import { useState } from 'react';
import { NAV_LINKS } from '../data/portfolioData';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 bg-dark-surface-container-lowest border-b border-dark-outline-variant">
      <div className="max-w-[1200px] mx-auto px-gutter-lg lg:px-gutter-xl h-16 lg:h-20 flex items-center justify-between gap-gutter-sm md:gap-gutter-md lg:gap-gutter-lg">
        <a
          href="#top"
          className="font-headline text-headline-md text-dark-on-surface tracking-tight flex items-center gap-0.5 whitespace-nowrap"
        >
          <span>Lokesh N Kuler</span>
          <span className="text-dark-primary">.</span>
        </a>

        {/* Desktop & Tablet Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex flex-wrap items-center gap-gutter-md lg:gap-gutter-xl"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`font-body text-label-lg text-dark-on-surface-variant hover:text-dark-on-surface transition-colors duration-state-change ${
                link.desktopOnly ? 'hidden lg:inline-block' : ''
              }`}
            >
              <span>{link.label}</span>
            </a>
          ))}
          <div className="flex items-center gap-3">
            <a
              href="#education"
              className="hidden lg:inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full border border-dark-outline-variant bg-dark-surface-container-low text-dark-on-surface font-body text-label-lg transition-colors duration-state-change hover:border-dark-primary whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                description
              </span>
              <span>Resume</span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-4 py-2 lg:px-5 lg:py-2.5 rounded-full bg-burgundy text-on-burgundy font-body text-label-lg transition-colors duration-state-change ease-state-change hover:bg-burgundy-hover whitespace-nowrap"
            >
              <span>Let&apos;s Connect</span>
            </a>
          </div>
        </nav>

        {/* Mobile Actions */}
        <div className="flex md:hidden items-center gap-2">
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-burgundy text-on-burgundy font-body text-label-lg hover:bg-burgundy-hover transition-colors duration-state-change whitespace-nowrap"
          >
            <span>Connect</span>
          </a>
          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-dark-outline-variant bg-dark-surface-container-low text-dark-on-surface hover:border-dark-primary transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden border-t border-dark-outline-variant bg-dark-surface-container-lowest px-gutter-lg py-4 flex flex-col gap-3"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleLinkClick}
              className="font-body text-label-lg text-dark-on-surface-variant hover:text-dark-on-surface py-1.5 transition-colors duration-state-change"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2 border-t border-dark-outline-variant flex items-center gap-3">
            <a
              href="#education"
              onClick={handleLinkClick}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full border border-dark-outline-variant bg-dark-surface-container-low text-dark-on-surface font-body text-label-lg transition-colors duration-state-change hover:border-dark-primary whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                description
              </span>
              <span>Resume</span>
            </a>
            <a
              href="#contact"
              onClick={handleLinkClick}
              className="inline-flex items-center justify-center gap-2 px-5 py-2 rounded-full bg-burgundy text-on-burgundy font-body text-label-lg hover:bg-burgundy-hover transition-colors duration-state-change whitespace-nowrap"
            >
              <span>Let&apos;s Connect</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
