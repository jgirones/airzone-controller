import type { HvacApiResponse, Zone, ZoneUpdatePayload } from '../types/airzone';

const AIRZONE_PORT = 3000;
const BASE_PATH = '/api/v1/hvac';
const PROXY_PREFIX = '/airzone-api';

interface RequestTarget {
  url: string;
  extraHeaders: Record<string, string>;
}

function resolveTarget(ip: string, path: string): RequestTarget {
  const trimmed = ip.trim().replace(/\/$/, '');

  if (import.meta.env.DEV) {
    return {
      url: `${PROXY_PREFIX}${path}`,
      extraHeaders: { 'x-airzone-ip': trimmed },
    };
  }

  const base =
    trimmed.startsWith('http://') || trimmed.startsWith('https://')
      ? trimmed
      : `http://${trimmed}:${AIRZONE_PORT}`;

  return { url: `${base}${path}`, extraHeaders: {} };
}

export async function fetchZones(ip: string, systemId = 1): Promise<Zone[]> {
  const { url, extraHeaders } = resolveTarget(
    ip,
    `${BASE_PATH}?systemid=${systemId}&zoneid=0`,
  );

  const response = await fetch(url, {
    method: 'GET',
    headers: { Accept: 'application/json', ...extraHeaders },
  });

  if (!response.ok) {
    throw new Error(`AirZone API responded with status ${response.status}`);
  }

  const payload: HvacApiResponse = await response.json();
  return payload.data ?? [];
}

export async function updateZone(
  ip: string,
  payload: ZoneUpdatePayload,
): Promise<Zone | null> {
  const { url, extraHeaders } = resolveTarget(ip, BASE_PATH);

  const response = await fetch(url, {
    method: 'PUT',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      ...extraHeaders,
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`AirZone API responded with status ${response.status}`);
  }

  const text = await response.text();
  if (!text) return null;
  try {
    const parsed = JSON.parse(text) as HvacApiResponse | Zone;
    if ('data' in parsed && Array.isArray(parsed.data)) {
      return parsed.data[0] ?? null;
    }
    return parsed as Zone;
  } catch {
    return null;
  }
}
