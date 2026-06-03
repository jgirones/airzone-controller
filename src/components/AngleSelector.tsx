interface AngleSelectorProps {
  label: string;
  accent: 'sky' | 'orange';
  active?: boolean;
  values: number[];
  selectedIndex: number;
  disabled?: boolean;
  onChange: (index: number) => void;
}

const accentClasses = {
  sky: 'bg-sky-500 text-white border-sky-400',
  orange: 'bg-orange-500 text-white border-orange-400',
} as const;

const activeLabelClasses = {
  sky: 'text-sky-400 font-bold',
  orange: 'text-orange-400 font-bold',
} as const;

export function AngleSelector({
  label,
  accent,
  active,
  values,
  selectedIndex,
  disabled,
  onChange,
}: AngleSelectorProps) {
  return (
    <div className="flex items-center gap-2">
      <span
        className={[
          'text-[10px] uppercase tracking-wide w-10 shrink-0 transition-colors',
          active ? activeLabelClasses[accent] : 'text-slate-400',
        ].join(' ')}
      >
        {label}
      </span>
      <div
        className={[
          'flex gap-1 flex-1',
          disabled ? 'opacity-50 pointer-events-none' : '',
        ].join(' ')}
        role="radiogroup"
        aria-label={`Ángulo ${label}`}
      >
        {values.map((value, index) => {
          const isSelected = index === selectedIndex;
          return (
            <button
              key={`${value}-${index}`}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onChange(index)}
              disabled={disabled}
              className={[
                'flex-1 px-1.5 py-1 rounded-md text-xs font-medium border tabular-nums transition',
                isSelected
                  ? accentClasses[accent]
                  : 'bg-slate-700/40 text-slate-300 border-slate-700 hover:bg-slate-700',
              ].join(' ')}
            >
              {value}°
            </button>
          );
        })}
      </div>
    </div>
  );
}
