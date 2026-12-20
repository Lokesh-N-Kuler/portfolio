import { EDUCATION_ITEMS } from '../data/portfolioData';

export default function Education() {
  return (
    <section
      id="education"
      className="border-t border-dark-outline-variant bg-dark-surface-container-low"
    >
      <div className="max-w-[1200px] mx-auto px-gutter-lg lg:px-gutter-xl py-section-sm lg:py-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-4 flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-dark-primary uppercase">
              Academics
            </span>
            <h2 className="font-headline text-display-md-mobile lg:text-display-md text-dark-on-surface">
              Education
            </h2>
          </div>

          <div className="lg:col-span-8 flex flex-col border-l border-dark-outline-variant pl-6 gap-gutter-xl">
            {EDUCATION_ITEMS.map((item) => (
              <div key={item.degree} className="relative flex flex-col gap-2">
                <span
                  className={`absolute -left-[29px] top-1.5 w-2.5 h-2.5 rounded-full ${
                    item.active
                      ? 'bg-burgundy'
                      : 'bg-dark-surface border-2 border-dark-primary'
                  }`}
                  aria-hidden="true"
                />
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <span
                    className={`font-label text-label-sm tabular-nums ${
                      item.active ? 'text-dark-primary' : 'text-dark-on-surface-variant'
                    }`}
                  >
                    {item.period}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-dark-primary-container text-dark-on-primary-container font-label text-label-sm tabular-nums">
                    {item.badge}
                  </span>
                </div>
                <h3 className="font-title text-title-lg text-dark-on-surface">{item.degree}</h3>
                <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                  {item.institution}
                </p>
                {item.result && (
                  <p className="font-label text-label-sm text-dark-on-surface tabular-nums">
                    {item.result}
                  </p>
                )}
                {item.coursework && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {item.coursework.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full bg-dark-surface-container-lowest border border-dark-outline-variant font-label text-label-sm text-dark-on-surface"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
