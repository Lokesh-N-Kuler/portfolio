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

        <div className="grid grid-cols-3 gap-2.5 flex-1 items-stretch">
          <div className="rounded-sm bg-dark-surface-container-low border border-dark-outline-variant p-2.5 flex flex-col justify-between">
            <span className="font-label text-[11px] text-dark-primary uppercase">Traffic</span>
            <span className="font-headline text-title-md text-dark-on-surface tabular-nums">
              TomTom Flow
            </span>
            <span className="font-body text-[11px] text-dark-on-surface-variant">
              Congestion &amp; Routes
            </span>
          </div>
          <div className="rounded-sm bg-dark-surface-container-low border border-dark-outline-variant p-2.5 flex flex-col justify-between">
            <span className="font-label text-[11px] text-dark-primary uppercase">Flood Risk</span>
            <span className="font-headline text-title-md text-dark-on-surface tabular-nums">
              8 Zones
            </span>
            <span className="font-body text-[11px] text-dark-on-surface-variant">
              GloFAS v4 + Rain
            </span>
          </div>
          <div className="rounded-sm bg-dark-surface-container-low border border-dark-outline-variant p-2.5 flex flex-col justify-between">
            <span className="font-label text-[11px] text-dark-primary uppercase">CPCB AQI</span>
            <span className="font-headline text-title-md text-dark-on-surface tabular-nums">
              6 Pollutants
            </span>
            <span className="font-body text-[11px] text-dark-on-surface-variant">
              Open-Meteo CAMS
            </span>
          </div>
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
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[15px] text-dark-primary" aria-hidden="true">
              psychology
            </span>
            <span className="font-label text-label-sm text-dark-on-surface">
              REVIEWMIND · AST + MEMORY + GROQ
            </span>
          </div>
          <span className="px-2 py-0.5 rounded-full bg-dark-primary-container text-dark-on-primary-container font-label text-label-sm">
            HINDSIGHT BANK
          </span>
        </div>

        <div className="grid grid-cols-12 gap-2.5 flex-1 items-stretch">
          <div className="col-span-7 rounded-sm bg-dark-surface-container-low border border-dark-outline-variant p-2.5 font-label text-[11px] text-dark-on-surface-variant flex flex-col justify-center gap-1 overflow-hidden">
            <div className="text-dark-primary">1  def fetch_user(user_id):</div>
            <div className="bg-dark-primary-container/40 text-dark-on-surface px-1 rounded">
              {"2    sql = f\"SELECT * WHERE id='{user_id}'\""}
            </div>
            <div>3    return db.execute(sql)</div>
          </div>
          <div className="col-span-5 rounded-sm bg-dark-surface-container-low border border-dark-outline-variant p-2.5 flex flex-col justify-between">
            <span className="px-2 py-0.5 self-start rounded-full bg-burgundy text-on-burgundy font-label text-[10px]">
              CRITICAL · AST
            </span>
            <span className="font-body text-[11px] text-dark-on-surface font-medium leading-snug">
              SQL Injection matched recalled project rule
            </span>
            <span className="font-label text-[10px] text-dark-primary truncate">
              recall() → retain()
            </span>
          </div>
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
        <div className="text-dark-on-surface-variant">AI-Powered Terminal</div>
        <div>
          <span className="text-dark-primary">PS&gt;</span> git status
        </div>
        <div className="text-dark-on-surface-variant">
          POST /api/terminal/execute · exit_code: 0
        </div>
        <div className="text-status-available text-[10px]">
          Logged to SQLite (terminal.db · command_history)
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 pt-1 text-[11px] font-label text-dark-on-surface-variant">
        <span>React · @xterm/xterm · FastAPI</span>
        <span className="text-dark-primary">Stateful CWD + History</span>
      </div>
    </div>
  );
}
