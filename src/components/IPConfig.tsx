import { useState, type FormEvent } from 'react';

interface IPConfigProps {
  initialIp?: string;
  onSave: (value: string) => void;
  variant?: 'fullscreen' | 'inline';
  onCancel?: () => void;
}

type Protocol = 'http' | 'https';

const DEFAULT_PORT = '3000';

interface ParsedTarget {
  protocol: Protocol;
  host: string;
  port: string;
}

function parseTarget(value: string): ParsedTarget {
  if (!value) {
    return { protocol: 'http', host: '', port: DEFAULT_PORT };
  }
  try {
    const url = new URL(value.includes('://') ? value : `http://${value}`);
    return {
      protocol: url.protocol === 'https:' ? 'https' : 'http',
      host: url.hostname,
      port: url.port || DEFAULT_PORT,
    };
  } catch {
    return { protocol: 'http', host: value, port: DEFAULT_PORT };
  }
}

export function IPConfig({
  initialIp = '',
  onSave,
  variant = 'fullscreen',
  onCancel,
}: IPConfigProps) {
  const initial = parseTarget(initialIp);
  const [protocol, setProtocol] = useState<Protocol>(initial.protocol);
  const [host, setHost] = useState(initial.host);
  const [port, setPort] = useState(initial.port);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmedHost = host.trim();
    if (!trimmedHost) {
      setError('Introduce una IP o dominio');
      return;
    }
    const portNum = Number.parseInt(port, 10);
    if (!portNum || portNum < 1 || portNum > 65535) {
      setError('Puerto no válido (1-65535)');
      return;
    }
    const finalUrl = `${protocol}://${trimmedHost}:${portNum}`;
    try {
      new URL(finalUrl);
    } catch {
      setError('URL no válida');
      return;
    }
    setError(null);
    onSave(finalUrl);
  };

  const isFullscreen = variant === 'fullscreen';

  return (
    <div
      className={
        isFullscreen
          ? 'min-h-screen flex items-center justify-center px-4 bg-slate-900'
          : ''
      }
    >
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-slate-800/60 backdrop-blur border border-slate-700 rounded-2xl shadow-xl p-6 space-y-4"
      >
        <div>
          <h2 className="text-2xl font-semibold text-white">
            Conexión con AirZone
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Introduce los datos del servidor que aloja la API de tu sistema AirZone.
          </p>
        </div>

        <div>
          <span className="text-sm text-slate-300 block mb-1">Servidor</span>
          <div className="flex items-center bg-slate-900 border border-slate-700 rounded-lg px-1 focus-within:ring-2 focus-within:ring-sky-500 focus-within:border-sky-500 transition">
            <select
              value={protocol}
              onChange={(e) => setProtocol(e.target.value as Protocol)}
              aria-label="Protocolo"
              className="bg-transparent text-white py-2.5 pl-2 pr-1 outline-none cursor-pointer text-sm"
            >
              <option value="http">http</option>
              <option value="https">https</option>
            </select>
            <span className="text-slate-500 select-none">://</span>
            <input
              type="text"
              placeholder="172.16.202.21 o midominio.com"
              value={host}
              onChange={(e) => setHost(e.target.value)}
              aria-label="Host (IP o dominio)"
              autoFocus
              className="flex-1 min-w-0 bg-transparent text-white py-2.5 px-2 outline-none placeholder:text-slate-500"
            />
            <span className="text-slate-500 select-none">:</span>
            <input
              type="number"
              min={1}
              max={65535}
              placeholder={DEFAULT_PORT}
              value={port}
              onChange={(e) => setPort(e.target.value)}
              aria-label="Puerto"
              className="w-16 bg-transparent text-white py-2.5 px-2 outline-none text-right tabular-nums [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
            />
          </div>
        </div>

        {error && (
          <p className="text-sm text-red-400" role="alert">
            {error}
          </p>
        )}

        <div className="flex gap-2">
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 px-4 py-2.5 rounded-lg border border-slate-600 text-slate-200 hover:bg-slate-700 transition"
            >
              Cancelar
            </button>
          )}
          <button
            type="submit"
            className="flex-1 px-4 py-2.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-white font-medium transition"
          >
            Guardar
          </button>
        </div>
      </form>
    </div>
  );
}
