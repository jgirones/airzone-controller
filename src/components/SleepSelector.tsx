const SLEEP_OPTIONS = [
  { value: 0, label: 'Off' },
  { value: 30, label: '30 min' },
  { value: 60, label: '60 min' },
  { value: 90, label: '90 min' },
] as const;

interface SleepSelectorProps {
  value: number;
  disabled?: boolean;
  onChange: (value: number) => void;
}

export function SleepSelector({ value, disabled, onChange }: SleepSelectorProps) {
  return (
    <div>
      <div className="text-xs uppercase tracking-wide text-slate-400 mb-2">
        Apagado automático
      </div>
      <div
        role="radiogroup"
        aria-label="Apagado automático"
        className={[
          'flex gap-1',
          disabled ? 'opacity-50 pointer-events-none' : '',
        ].join(' ')}
      >
        {SLEEP_OPTIONS.map((option) => {
          const isSelected = option.value === value;
          return (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={disabled}
              onClick={() => onChange(option.value)}
              className={[
                'flex-1 px-2 py-1.5 rounded-md text-xs font-medium border tabular-nums transition',
                isSelected
                  ? 'bg-indigo-500 text-white border-indigo-400'
                  : 'bg-slate-700/40 text-slate-300 border-slate-700 hover:bg-slate-700',
              ].join(' ')}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
