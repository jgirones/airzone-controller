import { useEffect, useState } from 'react';

interface TemperatureSliderProps {
  value: number;
  min: number;
  max: number;
  step: number;
  disabled?: boolean;
  onChange: (value: number) => void;
}

export function TemperatureSlider({
  value,
  min,
  max,
  step,
  disabled,
  onChange,
}: TemperatureSliderProps) {
  const [localValue, setLocalValue] = useState(value);

  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  const percent = ((localValue - min) / (max - min)) * 100;
  const decimals = (step.toString().split('.')[1] ?? '').length;

  return (
    <div className={disabled ? 'opacity-50' : ''}>
      <div className="flex items-baseline justify-between mb-2">
        <span className="text-xs uppercase tracking-wide text-slate-400">
          Consigna
        </span>
        <span className="text-2xl font-semibold text-white tabular-nums">
          {localValue.toFixed(decimals)}
          <span className="text-sm text-slate-400 ml-1">°C</span>
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={localValue}
        disabled={disabled}
        onChange={(e) => setLocalValue(parseFloat(e.target.value))}
        onMouseUp={() => onChange(localValue)}
        onTouchEnd={() => onChange(localValue)}
        onKeyUp={(e) => {
          if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
            onChange(localValue);
          }
        }}
        className="w-full h-2 rounded-full appearance-none cursor-pointer bg-slate-700 accent-sky-500"
        style={{
          background: `linear-gradient(to right, #0ea5e9 0%, #0ea5e9 ${percent}%, #334155 ${percent}%, #334155 100%)`,
        }}
      />
      <div className="flex justify-between text-xs text-slate-500 mt-1 tabular-nums">
        <span>{min}°</span>
        <span>{max}°</span>
      </div>
    </div>
  );
}
