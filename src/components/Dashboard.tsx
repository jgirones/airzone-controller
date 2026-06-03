import { useMemo } from 'react';
import { GlobalControlCard } from './GlobalControlCard';
import { ZoneCard } from './ZoneCard';
import type { Zone, ZoneUpdatePayload } from '../types/airzone';

interface DashboardProps {
  zones: Zone[];
  loading: boolean;
  error: string | null;
  onUpdateZone: (payload: ZoneUpdatePayload) => void;
}

export function Dashboard({
  zones,
  loading,
  error,
  onUpdateZone,
}: DashboardProps) {
  const sortedZones = useMemo(
    () =>
      [...zones].sort((a, b) => {
        if (a.on !== b.on) return b.on - a.on;
        return a.zoneID - b.zoneID;
      }),
    [zones],
  );

  if (loading && zones.length === 0) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-12 text-center text-slate-400">
        Conectando con el sistema AirZone…
      </div>
    );
  }

  if (error && zones.length === 0) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="bg-red-500/10 border border-red-500/30 text-red-300 rounded-xl p-4 text-center">
          <p className="font-medium">No se pudo conectar con la API</p>
          <p className="text-sm mt-1 opacity-80">{error}</p>
        </div>
      </div>
    );
  }

  if (zones.length === 0) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-12 text-center text-slate-400">
        No se han encontrado zonas configuradas.
      </div>
    );
  }

  return (
    <main className="max-w-6xl mx-auto px-4 py-6">
      {error && (
        <div className="mb-4 bg-amber-500/10 border border-amber-500/30 text-amber-300 rounded-lg px-4 py-2 text-sm">
          {error}
        </div>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <GlobalControlCard zones={zones} onUpdate={onUpdateZone} />
        {sortedZones.map((zone) => (
          <ZoneCard
            key={`${zone.systemID}-${zone.zoneID}`}
            zone={zone}
            onUpdate={onUpdateZone}
          />
        ))}
      </div>
    </main>
  );
}
