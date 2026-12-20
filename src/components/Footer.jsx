import { PERSONAL_INFO } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="border-t border-dark-outline-variant bg-dark-surface-container-lowest">
      <div className="max-w-[1200px] mx-auto px-gutter-lg lg:px-gutter-xl py-8 flex flex-wrap items-center justify-between gap-gutter-lg">
        <span className="font-body text-body-sm text-dark-on-surface-variant">
          &copy; 2026 {PERSONAL_INFO.name}. Built with precision.
        </span>

        <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-gutter-lg">
          <a
            href="#about"
            className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-on-surface transition-colors duration-state-change"
          >
            About
          </a>
          <a
            href="#skills"
            className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-on-surface transition-colors duration-state-change"
          >
            Skills
          </a>
          <a
            href="#projects"
            className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-on-surface transition-colors duration-state-change"
          >
            Projects
          </a>
          <a
            href="#contact"
            className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-on-surface transition-colors duration-state-change"
          >
            Contact
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            aria-label="Email Lokesh N Kuler"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-dark-outline-variant text-dark-on-surface hover:border-dark-primary transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              mail
            </span>
          </a>
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Lokesh N Kuler GitHub"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-dark-outline-variant text-dark-on-surface hover:border-dark-primary transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              code
            </span>
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Lokesh N Kuler LinkedIn"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-dark-outline-variant text-dark-on-surface hover:border-dark-primary transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              person
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
