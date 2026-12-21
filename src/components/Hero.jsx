import { SNAPSHOT_ITEMS } from '../data/portfolioData';

export default function Hero() {
  return (
    <section className="max-w-[1200px] mx-auto px-gutter-lg lg:px-gutter-xl pt-8 md:pt-10 lg:pt-16 pb-section-sm lg:pb-12">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-center">
        {/* Left Column: Intro & CTAs */}
        <div className="md:col-span-7 flex flex-col items-start gap-gutter-md lg:gap-gutter-lg">
          {/* Availability Indicator */}
          <div className="inline-flex items-center gap-2 lg:gap-2.5 px-3 py-1.5 lg:px-3.5 rounded-full bg-dark-surface-container-low border border-dark-outline-variant text-dark-on-surface font-label text-label-sm lg:text-label-md">
            <span className="w-2 h-2 rounded-full bg-status-available shrink-0" aria-hidden="true" />
            <span>Open to SDE Intern &amp; Software Engineer Roles</span>
          </div>

          <div className="flex flex-col gap-gutter-md">
            <h1 className="font-display text-display-lg-mobile md:text-display-md lg:text-display-lg text-dark-on-surface text-balance">
              Hi, I&apos;m Lokesh N Kuler.
            </h1>
            <p className="font-title text-title-md lg:text-title-lg text-dark-primary">
              Aspiring Software Engineer | Computer Science Engineering Student
            </p>
            <p className="font-body text-body-md lg:text-body-lg text-dark-on-surface-variant max-w-prose text-pretty">
              Computer Science Engineering student based in Doddaballapur, Bengaluru Rural,
              Karnataka. Focused on solving practical problems, writing maintainable code, and
              building full-stack web applications, REST APIs, database systems, and AI-powered
              applications.
            </p>
          </div>

          <div className="w-full md:w-auto grid grid-cols-2 md:flex md:flex-wrap items-center gap-gutter-sm lg:gap-gutter-md pt-1" id="explore">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 px-4 py-3 md:px-5 md:py-2.5 lg:px-6 lg:py-3 rounded-full bg-burgundy text-on-burgundy font-body text-label-lg transition-colors duration-state-change ease-state-change hover:bg-burgundy-hover whitespace-nowrap"
            >
              <span class="explore">Explore My Work</span>
              <span
                className="material-symbols-outlined text-[18px] hidden lg:inline-block"
                aria-hidden="true"
              >
                arrow_downward
              </span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-4 py-3 md:px-5 md:py-2.5 lg:px-6 lg:py-3 rounded-full bg-dark-surface-container-low text-dark-on-surface border border-dark-outline-variant font-body text-label-lg transition-colors duration-state-change ease-state-change hover:border-dark-primary hover:bg-dark-surface-container whitespace-nowrap"
            >
              <span>Let&apos;s Connect</span>
            </a>
            <a
              href="https://github.com/Lokesh-N-Kuler"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:inline-flex items-center gap-1.5 px-4 py-3 rounded-full text-dark-on-surface-variant hover:text-dark-on-surface font-label text-label-md transition-colors duration-state-change whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                code
              </span>
              <span>GitHub</span>
            </a>
          </div>
        </div>

        {/* Right Column: Clean Editorial Portrait Card */}
        <div className="md:col-span-5 mt-2 md:mt-0">
          <div className="rounded-lg overflow-hidden bg-dark-surface-container-lowest border border-dark-outline-variant">
            <div className="aspect-[4/5] w-full bg-dark-surface-container overflow-hidden">
              <img
                src="/uploads/img-20261210-wa0017-8e496f.jpg"
                alt="Portrait of Lokesh N Kuler"
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="px-4 py-3 lg:px-5 lg:py-4 border-t border-dark-outline-variant bg-dark-surface-container-lowest flex items-center justify-between gap-4">
              <div className="flex flex-col gap-0.5">
                <span className="hidden lg:inline font-title text-title-md text-dark-on-surface">
                  Lokesh N Kuler
                </span>
                <span className="font-label text-label-sm text-dark-on-surface-variant">
                  B.E. CSE, RGIT, Bengaluru
                </span>
              </div>
              <span className="px-2.5 py-0.5 lg:px-3 lg:py-1 rounded-full bg-dark-primary-container text-dark-on-primary-container font-label text-label-sm whitespace-nowrap">
                SDE Intern
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Interview Snapshot Strip */}
      <div className="mt-10 lg:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
        {SNAPSHOT_ITEMS.map((item) => (
          <div
            key={item.label}
            className="rounded-md bg-dark-surface-container-lowest border border-dark-outline-variant p-5 flex flex-col gap-1"
          >
            <span className="font-label text-label-sm text-dark-primary uppercase">
              {item.label}
            </span>
            <span
              className={`font-headline text-headline-md text-dark-on-surface ${item.tabularNums ? 'tabular-nums' : ''
                }`}
            >
              {item.value}
            </span>
            <span className="font-body text-body-sm text-dark-on-surface-variant">
              {item.detail}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
