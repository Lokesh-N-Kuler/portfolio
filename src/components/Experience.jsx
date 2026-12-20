import { ACHIEVEMENTS, CERTIFICATIONS } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="border-t border-dark-outline-variant">
      <div className="max-w-[1200px] mx-auto px-gutter-lg lg:px-gutter-xl py-section-sm lg:py-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          {/* Achievements & Leadership Timeline */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md text-dark-primary uppercase">
                Leadership &amp; Milestones
              </span>
              <h2 className="font-headline text-display-md-mobile lg:text-display-md text-dark-on-surface">
                Achievements
              </h2>
            </div>

            <div className="flex flex-col border-l border-dark-outline-variant pl-6 gap-gutter-xl">
              {ACHIEVEMENTS.map((item) => (
                <div key={item.title} className="relative flex flex-col gap-1.5">
                  <span
                    className={`absolute -left-[29px] top-1.5 w-2.5 h-2.5 rounded-full ${
                      item.active
                        ? 'bg-burgundy'
                        : 'bg-dark-surface border-2 border-dark-primary'
                    }`}
                    aria-hidden="true"
                  />
                  <span
                    className={`font-label text-label-sm tabular-nums ${
                      item.active ? 'text-dark-primary' : 'text-dark-on-surface-variant'
                    }`}
                  >
                    {item.period}
                  </span>
                  <h3 className="font-title text-title-lg text-dark-on-surface">{item.title}</h3>
                  <p className="font-body text-body-sm text-dark-on-surface-variant">
                    {item.organization}
                  </p>
                  <p className="font-body text-body-md text-dark-on-surface-variant max-w-prose text-pretty pt-1">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications Showcase */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md text-dark-primary uppercase">
                Credentials
              </span>
              <h2 className="font-headline text-display-md-mobile lg:text-display-md text-dark-on-surface">
                Certifications
              </h2>
            </div>

            <div className="flex flex-col gap-gutter-md">
              {CERTIFICATIONS.map((cert) => (
                <article
                  key={cert.title}
                  className="rounded-md bg-dark-surface-container-low border border-dark-outline-variant p-5 flex items-start justify-between gap-4"
                >
                  <div className="flex flex-col gap-1">
                    <h3 className="font-title text-title-md text-dark-on-surface">{cert.title}</h3>
                    <p className="font-body text-body-sm text-dark-on-surface-variant">
                      {cert.issuer}
                    </p>
                  </div>
                  <span
                    className="material-symbols-outlined text-[20px] text-dark-primary shrink-0"
                    aria-hidden="true"
                  >
                    verified
                  </span>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
