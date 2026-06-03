interface PowerButtonProps {
  on: boolean;
  disabled?: boolean;
  onToggle: () => void;
}

export function PowerButton({ on, disabled, onToggle }: PowerButtonProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onToggle}
      aria-pressed={on}
      aria-label={on ? 'Apagar zona' : 'Encender zona'}
      className={[
        'inline-flex items-center justify-center w-12 h-12 rounded-full transition shadow-inner',
        on
          ? 'bg-sky-500 text-white hover:bg-sky-400'
          : 'bg-slate-700 text-slate-300 hover:bg-slate-600',
        disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer',
      ].join(' ')}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-5 h-5"
      >
        <path d="M18.36 6.64a9 9 0 1 1-12.73 0" />
        <line x1="12" y1="2" x2="12" y2="12" />
      </svg>
    </button>
  );
}
