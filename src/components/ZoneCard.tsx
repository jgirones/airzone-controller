import {AngleSelector} from './AngleSelector';
import {PowerButton} from './PowerButton';
import {SleepSelector} from './SleepSelector';
import {TemperatureSlider} from './TemperatureSlider';
import {ZoneStatusIcons} from './ZoneStatusIcons';
import type {Zone, ZoneUpdatePayload} from '../types/airzone';

interface ZoneCardProps {
    zone: Zone;
    onUpdate: (payload: ZoneUpdatePayload) => void;
}

export function ZoneCard({zone, onUpdate}: ZoneCardProps) {
    const isOn = zone.on === 1;

    const handleTogglePower = () => {
        onUpdate({
            systemID: zone.systemID,
            zoneID: zone.zoneID,
            on: isOn ? 0 : 1,
        });
    };

    const handleSetpointChange = (value: number) => {
        onUpdate({
            systemID: zone.systemID,
            zoneID: zone.zoneID,
            setpoint: value,
        });
    };

    const handleColdAngleChange = (index: number) => {
        onUpdate({
            systemID: zone.systemID,
            zoneID: zone.zoneID,
            coldangle: index,
        });
    };

    const handleHeatAngleChange = (index: number) => {
        onUpdate({
            systemID: zone.systemID,
            zoneID: zone.zoneID,
            heatangle: index,
        });
    };

    const handleSleepChange = (value: number) => {
        onUpdate({
            systemID: zone.systemID,
            zoneID: zone.zoneID,
            sleep: value,
        });
    };

    const hasColdAngles =
        Array.isArray(zone.cold_angle_values) &&
        zone.cold_angle_values.length > 0 &&
        typeof zone.coldangle === 'number';
    const hasHeatAngles =
        Array.isArray(zone.heat_angle_values) &&
        zone.heat_angle_values.length > 0 &&
        typeof zone.heatangle === 'number';

    return (
        <article
            className={[
                'relative bg-slate-800/60 backdrop-blur border rounded-2xl p-5 shadow-lg transition',
                isOn
                    ? 'border-sky-500/40 shadow-sky-500/10'
                    : 'border-slate-700 shadow-black/30',
            ].join(' ')}
        >
            <header className="flex items-start justify-between gap-3 mb-2">
                <div className="min-w-0">
                    <h3 className="text-lg font-semibold text-white truncate">
                        {zone.name}
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                        Sistema {zone.systemID} · Zona {zone.zoneID}
                    </p>
                </div>
                <div className="text-right shrink-0">
                    <div className="text-3xl font-semibold text-white tabular-nums">
                        {zone.roomTemp.toFixed(1)}
                        <span className="text-base text-slate-400 ml-0.5">°C</span>
                    </div>
                    {typeof zone.humidity === 'number' && (
                        <div className="text-xs text-slate-400 mt-0.5">
                            {zone.humidity}% HR
                        </div>
                    )}
                </div>
            </header>

            <div className="mb-5">
                <TemperatureSlider
                    value={zone.setpoint}
                    min={zone.minTemp}
                    max={zone.maxTemp}
                    step={zone.temp_step}
                    disabled={!isOn}
                    onChange={handleSetpointChange}
                />
            </div>

            {(hasColdAngles || hasHeatAngles) && (
                <div className="mb-5 space-y-2">
                    <div className="text-xs uppercase tracking-wide text-slate-400">
                        Ángulo de salida
                    </div>
                    {hasColdAngles && (
                        <AngleSelector
                            label="Frío"
                            accent="sky"
                            active={zone.cold_demand === 1}
                            values={zone.cold_angle_values!}
                            selectedIndex={zone.coldangle!}
                            disabled={!isOn}
                            onChange={handleColdAngleChange}
                        />
                    )}
                    {hasHeatAngles && (
                        <AngleSelector
                            label="Calor"
                            accent="orange"
                            active={zone.heat_demand === 1}
                            values={zone.heat_angle_values!}
                            selectedIndex={zone.heatangle!}
                            disabled={!isOn}
                            onChange={handleHeatAngleChange}
                        />
                    )}
                </div>
            )}

            <div className="mb-5">
                <SleepSelector
                    value={zone.sleep}
                    disabled={!isOn}
                    onChange={handleSleepChange}
                />
            </div>

            <footer className="flex items-center justify-between">
                <ZoneStatusIcons on={isOn} airDemand={zone.air_demand === 0}/>

                <PowerButton on={isOn} onToggle={handleTogglePower}/>
            </footer>
        </article>
    );
}
