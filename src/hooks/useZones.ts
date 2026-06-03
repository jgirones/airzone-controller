import { useCallback, useEffect, useState } from 'react';
import { fetchZones, updateZone } from '../services/airzoneApi';
import type { Zone, ZoneUpdatePayload } from '../types/airzone';

const DEFAULT_POLL_INTERVAL_MS = 5000;

interface UseZonesResult {
  zones: Zone[];
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
  patchZone: (payload: ZoneUpdatePayload) => Promise<void>;
}

export function useZones(
  ip: string | null,
  pollIntervalMs: number = DEFAULT_POLL_INTERVAL_MS,
): UseZonesResult {
  const [zones, setZones] = useState<Zone[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    if (!ip) return;
    setLoading(true);
    try {
      const data = await fetchZones(ip);
      setZones(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  }, [ip]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  useEffect(() => {
    if (!ip || pollIntervalMs <= 0) return;
    const id = window.setInterval(() => {
      void refresh();
    }, pollIntervalMs);
    return () => window.clearInterval(id);
  }, [ip, pollIntervalMs, refresh]);

  const patchZone = useCallback(
    async (payload: ZoneUpdatePayload) => {
      if (!ip) return;

      const { systemID, zoneID, ...changes } = payload;
      const broadcast = zoneID === 0;

      setZones((prev) =>
        prev.map((zone) => {
          const matches = broadcast
            ? zone.systemID === systemID
            : zone.systemID === systemID && zone.zoneID === zoneID;
          return matches ? { ...zone, ...changes } : zone;
        }),
      );

      try {
        await updateZone(ip, payload);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Update failed');
        await refresh();
      }
    },
    [ip, refresh],
  );

  return { zones, loading, error, refresh, patchZone };
}
