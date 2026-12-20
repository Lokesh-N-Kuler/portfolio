import { SKILL_CATEGORIES } from '../data/portfolioData';

export default function Skills() {
  return (
    <section id="skills" className="border-t border-dark-outline-variant">
      <div className="max-w-[1200px] mx-auto px-gutter-lg lg:px-gutter-xl py-section-sm lg:py-section">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-12">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-dark-primary uppercase">
              Capabilities
            </span>
            <h2 className="font-headline text-display-md-mobile lg:text-display-md text-dark-on-surface">
              Technical Skills
            </h2>
          </div>
          <p className="font-body text-body-md text-dark-on-surface-variant max-w-sm md:text-right">
            Programming languages, CS fundamentals, web technologies, databases, and developer
            tooling.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-gutter-lg items-stretch">
          {SKILL_CATEGORIES.map((category) => (
            <article
              key={category.title}
              className={`${category.colSpan} h-full rounded-md bg-dark-surface-container-lowest border border-dark-outline-variant p-6 flex flex-col justify-between gap-gutter-lg`}
            >
              <header className="flex items-center justify-between gap-2">
                <h3 className="font-title text-title-lg text-dark-on-surface">
                  {category.title}
                </h3>
                <span
                  className="material-symbols-outlined text-[20px] text-dark-primary"
                  aria-hidden="true"
                >
                  {category.icon}
                </span>
              </header>
              <div className="flex flex-wrap gap-2">
                {category.items.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center px-3 py-1 rounded-full bg-dark-surface-container border border-dark-outline-variant font-label text-label-md text-dark-on-surface"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
