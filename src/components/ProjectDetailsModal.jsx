import { useEffect } from 'react';
import ProjectThumbnail from './ProjectThumbnail';

export default function ProjectDetailsModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const { details } = project;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-details-title"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-lg bg-dark-surface-container-lowest border border-dark-outline-variant shadow-2xl flex flex-col"
      >
        {/* Top Modal Bar */}
        <div className="sticky top-0 z-10 bg-dark-surface-container-lowest/95 backdrop-blur-sm border-b border-dark-outline-variant px-5 py-4 sm:px-8 flex items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3 min-w-0">
            <span className="px-2.5 py-0.5 rounded-full bg-dark-primary-container text-dark-on-primary-container font-label text-label-sm whitespace-nowrap">
              {project.badge}
            </span>
            <h2
              id="project-details-title"
              className="font-headline text-headline-md sm:text-headline-lg text-dark-on-surface truncate"
            >
              {project.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-dark-outline-variant bg-dark-surface-container-low text-dark-on-surface hover:border-dark-primary transition-colors duration-state-change shrink-0"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {/* Visual Header */}
        <div className="aspect-video w-full max-h-[340px] bg-dark-surface-container border-b border-dark-outline-variant overflow-hidden">
          <ProjectThumbnail project={project} />
        </div>

        {/* 11 Structured Detail Sections */}
        <div className="p-5 sm:p-8 flex flex-col gap-6">
          {/* 1. Project Overview */}
          <section className="flex flex-col gap-2">
            <span className="font-label text-label-sm text-dark-primary uppercase">
              01 · Project Overview
            </span>
            <p className="font-body text-body-md sm:text-body-lg text-dark-on-surface text-pretty">
              {details.overview}
            </p>
          </section>

          {/* 2 & 3. Problem Statement & Proposed Solution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <section className="rounded-md bg-dark-surface-container-low border border-dark-outline-variant p-5 flex flex-col gap-2">
              <span className="font-label text-label-sm text-dark-primary uppercase">
                02 · Problem Statement
              </span>
              <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                {details.problemStatement}
              </p>
            </section>
            <section className="rounded-md bg-dark-surface-container-low border border-dark-outline-variant p-5 flex flex-col gap-2">
              <span className="font-label text-label-sm text-dark-primary uppercase">
                03 · Proposed Solution
              </span>
              <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                {details.proposedSolution}
              </p>
            </section>
          </div>

          {/* 4. Key Features */}
          <section className="flex flex-col gap-2.5">
            <span className="font-label text-label-sm text-dark-primary uppercase">
              04 · Key Features
            </span>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {details.keyFeatures.map((feature) => (
                <li
                  key={feature}
                  className="rounded-sm bg-dark-surface-container-low border border-dark-outline-variant px-4 py-3 flex items-start gap-2.5 font-body text-body-sm text-dark-on-surface"
                >
                  <span
                    className="material-symbols-outlined text-[16px] text-dark-primary shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 5. Technologies Used */}
          <section className="flex flex-col gap-2.5">
            <span className="font-label text-label-sm text-dark-primary uppercase">
              05 · Technologies Used
            </span>
            <div className="flex flex-wrap gap-2">
              {details.technologiesUsed.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-full bg-dark-surface-container border border-dark-outline-variant font-label text-label-sm text-dark-on-surface"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          {/* 6 & 7. System Architecture & How It Works */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <section className="rounded-md bg-dark-surface-container-low border border-dark-outline-variant p-5 flex flex-col gap-2">
              <span className="font-label text-label-sm text-dark-primary uppercase">
                06 · System Architecture
              </span>
              <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                {details.architecture}
              </p>
            </section>
            <section className="rounded-md bg-dark-surface-container-low border border-dark-outline-variant p-5 flex flex-col gap-2">
              <span className="font-label text-label-sm text-dark-primary uppercase">
                07 · How It Works
              </span>
              <ol className="flex flex-col gap-1.5 list-decimal pl-4 font-body text-body-sm text-dark-on-surface-variant">
                {details.howItWorks.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </section>
          </div>

          {/* 8, 9 & 10. Contributions, Challenges, Future Improvements */}
          <section className="flex flex-col gap-2">
            <span className="font-label text-label-sm text-dark-primary uppercase">
              08 · My Contributions
            </span>
            <ul className="flex flex-col gap-1.5 list-disc pl-5 font-body text-body-md text-dark-on-surface-variant">
              {details.contributions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <section className="rounded-md bg-dark-surface-container-low border border-dark-outline-variant p-5 flex flex-col gap-2">
              <span className="font-label text-label-sm text-dark-primary uppercase">
                09 · Challenges &amp; Implementation
              </span>
              <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                {details.challenges}
              </p>
            </section>
            <section className="rounded-md bg-dark-surface-container-low border border-dark-outline-variant p-5 flex flex-col gap-2">
              <span className="font-label text-label-sm text-dark-primary uppercase">
                10 · Future Improvements
              </span>
              <ul className="flex flex-col gap-1.5 list-disc pl-4 font-body text-body-sm text-dark-on-surface-variant">
                {details.futureImprovements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          </div>

          {/* 11. GitHub Repository Link & Actions */}
          <section className="pt-4 border-t border-dark-outline-variant flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-col gap-0.5">
              <span className="font-label text-label-sm text-dark-primary uppercase">
                11 · GitHub Repository Link
              </span>
              <span className="font-label text-label-sm text-dark-on-surface-variant break-all">
                {project.githubUrl}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-burgundy text-on-burgundy font-body text-label-lg hover:bg-burgundy-hover transition-colors duration-state-change whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  code
                </span>
                <span>Open GitHub Repository</span>
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  arrow_outward
                </span>
              </a>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-dark-outline-variant bg-dark-surface-container-low text-dark-on-surface font-body text-label-lg hover:border-dark-primary transition-colors duration-state-change whitespace-nowrap"
                >
                  <span>Live Demo</span>
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    arrow_outward
                  </span>
                </a>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
