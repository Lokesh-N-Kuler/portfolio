import { CONTACT_CARDS, PERSONAL_INFO } from '../data/portfolioData';

export default function Contact() {
  return (
    <section id="contact" className="border-t border-dark-outline-variant">
      <div className="max-w-[1200px] mx-auto px-gutter-lg lg:px-gutter-xl py-section-sm lg:py-section">
        <div className="rounded-lg bg-dark-surface-container-lowest border border-dark-outline-variant p-6 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col items-start gap-gutter-md">
            <span className="font-label text-label-md text-dark-primary uppercase">
              Get in Touch
            </span>
            <h2 className="font-headline text-display-md-mobile lg:text-display-md text-dark-on-surface text-balance">
              Let&apos;s build something reliable together.
            </h2>
            <p className="font-body text-body-lg text-dark-on-surface-variant text-pretty">
              Based in {PERSONAL_INFO.location}. Open to SDE Intern and Software Engineer
              opportunities.
            </p>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-burgundy text-on-burgundy font-body text-label-lg hover:bg-burgundy-hover transition-colors duration-state-change whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                mail
              </span>
              <span>Contact Me</span>
            </a>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            {CONTACT_CARDS.map((card) => (
              <a
                key={card.label}
                href={card.href}
                target={card.external ? '_blank' : undefined}
                rel={card.external ? 'noopener noreferrer' : undefined}
                className="rounded-md bg-dark-surface-container-low border border-dark-outline-variant p-5 flex items-center justify-between gap-4 hover:bg-dark-surface-container hover:border-dark-primary transition-colors duration-state-change"
              >
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span className="font-label text-label-sm text-dark-primary">{card.label}</span>
                  <span className="font-title text-title-md text-dark-on-surface truncate">
                    {card.value}
                  </span>
                </div>
                <span
                  className="material-symbols-outlined text-[20px] text-dark-on-surface-variant shrink-0"
                  aria-hidden="true"
                >
                  arrow_outward
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
