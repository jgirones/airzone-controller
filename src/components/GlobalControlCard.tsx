import { AngleSelector } from './AngleSelector';
import { PowerButton } from './PowerButton';
import { SleepSelector } from './SleepSelector';
import { TemperatureSlider } from './TemperatureSlider';
import type { Zone, ZoneUpdatePayload } from '../types/airzone';

interface GlobalControlCardProps {
  zones: Zone[];
  onUpdate: (payload: ZoneUpdatePayload) => void;
}

export function GlobalControlCard({ zones, onUpdate }: GlobalControlCardProps) {
  if (zones.length === 0) return null;

  const template = zones[0];
  const systemID = template.systemID;
  const onZones = zones.filter((z) => z.on === 1);
  const anyOn = onZones.length > 0;
  const allOn = onZones.length === zones.length;

  const avgRoomTemp =
    zones.reduce((sum, z) => sum + z.roomTemp, 0) / zones.length;

  const minTemp = Math.max(...zones.map((z) => z.minTemp));
  const maxTemp = Math.min(...zones.map((z) => z.maxTemp));

  const allHaveColdAngles = zones.every(
    (z) =>
      Array.isArray(z.cold_angle_values) &&
      z.cold_angle_values.length > 0 &&
      typeof z.coldangle === 'number',
  );
  const allHaveHeatAngles = zones.every(
    (z) =>
      Array.isArray(z.heat_angle_values) &&
      z.heat_angle_values.length > 0 &&
      typeof z.heatangle === 'number',
  );

  const anyColdDemand = zones.some((z) => z.cold_demand === 1);
  const anyHeatDemand = zones.some((z) => z.heat_demand === 1);

  const update = (changes: Partial<ZoneUpdatePayload>) => {
    onUpdate({ systemID, zoneID: 0, ...changes });
  };

  return (
    <article className="relative bg-purple-950/70 backdrop-blur border-2 border-purple-500/40 rounded-2xl p-5 shadow-lg shadow-purple-500/10 transition">
      <header className="flex items-start justify-between gap-3 mb-2">
        <div className="min-w-0">
          <h3 className="text-lg font-semibold text-white truncate">
            Todas las zonas
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Sistema {systemID} · {zones.length}{' '}
            {zones.length === 1 ? 'zona' : 'zonas'} ·{' '}
            {onZones.length} encendida{onZones.length === 1 ? '' : 's'}
          </p>
        </div>
        <div className="text-right shrink-0">
          <div className="text-3xl font-semibold text-white tabular-nums">
            {avgRoomTemp.toFixed(1)}
            <span className="text-base text-slate-400 ml-0.5">°C</span>
          </div>
          <div className="text-xs text-slate-400 mt-0.5">Media</div>
        </div>
      </header>

      <div className="mb-5">
        <TemperatureSlider
          value={template.setpoint}
          min={minTemp}
          max={maxTemp}
          step={template.temp_step}
          disabled={!anyOn}
          onChange={(value) => update({ setpoint: value })}
        />
      </div>

      {(allHaveColdAngles || allHaveHeatAngles) && (
        <div className="mb-5 space-y-2">
          <div className="text-xs uppercase tracking-wide text-slate-400">
            Ángulo de salida
          </div>
          {allHaveColdAngles && (
            <AngleSelector
              label="Frío"
              accent="sky"
              active={anyColdDemand}
              values={template.cold_angle_values!}
              selectedIndex={template.coldangle!}
              disabled={!anyOn}
              onChange={(index) => update({ coldangle: index })}
            />
          )}
          {allHaveHeatAngles && (
            <AngleSelector
              label="Calor"
              accent="orange"
              active={anyHeatDemand}
              values={template.heat_angle_values!}
              selectedIndex={template.heatangle!}
              disabled={!anyOn}
              onChange={(index) => update({ heatangle: index })}
            />
          )}
        </div>
      )}

      <div className="mb-5">
        <SleepSelector
          value={template.sleep}
          disabled={!anyOn}
          onChange={(value) => update({ sleep: value })}
        />
      </div>

      <footer className="flex items-center justify-between">
        <span className="text-xs text-slate-400">
          {allOn
            ? 'Todas encendidas'
            : anyOn
              ? `${onZones.length} de ${zones.length} encendidas`
              : 'Todas apagadas'}
        </span>
        <PowerButton
          on={anyOn}
          onToggle={() => update({ on: anyOn ? 0 : 1 })}
        />
      </footer>
    </article>
  );
}
