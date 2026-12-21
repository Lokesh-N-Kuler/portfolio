export default function ProjectThumbnail({ project }) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={project.imageAlt}
        className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
      />
    );
  }

  if (project.visualType === 'citypilot') {
    return (
      <div
        aria-label={project.imageAlt}
        className="w-full h-full bg-dark-surface-container-lowest p-4 sm:p-5 flex flex-col justify-between gap-3 select-none"
      >
        <div className="flex items-center justify-between gap-2 border-b border-dark-outline-variant pb-2.5">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-status-available" aria-hidden="true" />
            <span className="font-label text-label-sm text-dark-on-surface">
              CITYPILOT AI · BENGALURU TWIN
            </span>
          </div>
          <span className="px-2 py-0.5 rounded-full bg-dark-primary-container text-dark-on-primary-container font-label text-label-sm">
            GEMINI 2.5 FLASH
          </span>
        </div>

        <div className="grid grid-cols-1 gap-2.5 flex-1 items-stretch">
          <img src="public/images/image.png"></img>
        </div>

        <div className="flex items-center justify-between gap-2 pt-1 text-[11px] font-label text-dark-on-surface-variant">
          <span>FastAPI · Recharts · Leaflet</span>
          <span className="text-dark-primary">7 Telemetry Modules</span>
        </div>
      </div>
    );
  }

  if (project.visualType === 'reviewmind') {
    return (
      <div
        aria-label={project.imageAlt}
        className="w-full h-full bg-dark-surface-container-lowest p-4 sm:p-5 flex flex-col justify-between gap-3 select-none"
      >
        <div className="flex items-center justify-between gap-2 border-b border-dark-outline-variant pb-2.5">
          <img src="public\images\Screenshot 2026-12-21 132744.png"></img>
        </div>

        <div className="flex items-center justify-between gap-2 pt-1 text-[11px] font-label text-dark-on-surface-variant">
          <span>Monaco Editor · FastAPI · SQLAlchemy</span>
          <span className="text-dark-primary">10-Step Orchestrator</span>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-label={project.imageAlt}
      className="w-full h-full bg-dark-surface-container-lowest p-4 sm:p-5 flex flex-col justify-between gap-3 select-none"
    >
      <div className="flex items-center justify-between gap-2 border-b border-dark-outline-variant pb-2.5">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-[15px] text-dark-primary" aria-hidden="true">
            terminal
          </span>
          <span className="font-label text-label-sm text-dark-on-surface">
            XTERM.JS · MULTI-SHELL SESSION
          </span>
        </div>
        <span className="px-2 py-0.5 rounded-full bg-dark-surface-container border border-dark-outline-variant font-label text-[11px] text-dark-on-surface">
          PowerShell | CMD | Bash
        </span>
      </div>

      <div className="rounded-sm bg-dark-surface-container-low border border-dark-outline-variant p-3 font-label text-[11px] text-dark-on-surface flex-1 flex flex-col justify-center gap-1.5 overflow-hidden">
        <img src="public\images\Screenshot 2026-12-21 133532.png"></img>
      </div>

      <div className="flex items-center justify-between gap-2 pt-1 text-[11px] font-label text-dark-on-surface-variant">
        <span>React · @xterm/xterm · FastAPI</span>
        <span className="text-dark-primary">Stateful CWD + History</span>
      </div>
    </div>
  );
}
