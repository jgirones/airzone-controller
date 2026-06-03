interface HeaderProps {
  ip: string;
  loading?: boolean;
  onChangeIp: () => void;
  onRefresh: () => void;
}

export function Header({ ip, loading, onChangeIp, onRefresh }: HeaderProps) {
  return (
    <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-xl font-semibold text-white truncate">
            AirZone Controller
          </h1>
          <button
            type="button"
            onClick={onChangeIp}
            className="text-xs text-slate-400 hover:text-sky-400 transition truncate"
            title="Cambiar IP"
          >
            {ip}
            <span className="ml-1 text-slate-500">· cambiar</span>
          </button>
        </div>
        <button
          type="button"
          onClick={onRefresh}
          disabled={loading}
          className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-700 text-slate-200 hover:bg-slate-800 transition disabled:opacity-50"
          aria-label="Actualizar"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`}
          >
            <polyline points="23 4 23 10 17 10" />
            <polyline points="1 20 1 14 7 14" />
            <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
          </svg>
          <span className="text-sm">Actualizar</span>
        </button>
      </div>
    </header>
  );
}
