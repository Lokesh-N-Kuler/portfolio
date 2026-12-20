import { useState } from 'react';
import { PROJECTS } from '../data/portfolioData';
import ProjectThumbnail from './ProjectThumbnail';
import ProjectDetailsModal from './ProjectDetailsModal';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section
      id="projects"
      className="border-t border-dark-outline-variant bg-dark-surface-container-low"
    >
      <div className="max-w-[1200px] mx-auto px-gutter-lg lg:px-gutter-xl py-section-sm lg:py-section">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg mb-12">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-dark-primary uppercase">
              Selected Work
            </span>
            <h2 className="font-headline text-display-md-mobile lg:text-display-md text-dark-on-surface">
              Featured Projects
            </h2>
          </div>
          <p className="font-body text-body-md text-dark-on-surface-variant max-w-sm md:text-right">
            End-to-end systems spanning civic infrastructure, smart city telemetry, AI code review,
            and developer tooling.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-gutter-lg items-stretch">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className={`${project.colSpan} group h-full rounded-md bg-dark-surface-container-lowest border border-dark-outline-variant overflow-hidden flex flex-col transition-colors duration-state-change ease-state-change hover:border-dark-primary`}
            >
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                aria-label={`View details for ${project.title}`}
                className="aspect-video w-full bg-dark-surface-container overflow-hidden border-b border-dark-outline-variant text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
              >
                <ProjectThumbnail project={project} />
              </button>

              <div className="p-6 flex flex-col gap-gutter-md flex-1 justify-between">
                <div className="flex flex-col gap-gutter-sm">
                  <header className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-title text-title-lg text-dark-on-surface">
                      {project.title}
                    </h3>
                    <span className="px-2.5 py-0.5 rounded-full bg-dark-primary-container text-dark-on-primary-container font-label text-label-sm whitespace-nowrap">
                      {project.badge}
                    </span>
                  </header>

                  <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                    {project.summary}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-full bg-dark-surface-container border border-dark-outline-variant font-label text-label-sm text-dark-on-surface"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <footer className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-dark-outline-variant bg-dark-surface-container-low text-dark-on-surface font-body text-label-lg hover:border-dark-primary transition-colors duration-state-change whitespace-nowrap"
                  >
                    <span>GitHub</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-burgundy text-on-burgundy font-body text-label-lg hover:bg-burgundy-hover transition-colors duration-state-change whitespace-nowrap"
                  >
                    <span>View Details</span>
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                      open_in_new
                    </span>
                  </button>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-dark-outline-variant bg-dark-surface-container-low text-dark-on-surface font-body text-label-lg hover:border-dark-primary transition-colors duration-state-change whitespace-nowrap"
                    >
                      <span>Live Demo</span>
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                        arrow_outward
                      </span>
                    </a>
                  )}
                </footer>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ProjectDetailsModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
