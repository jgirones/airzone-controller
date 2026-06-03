interface ZoneStatusIconsProps {
    on: boolean;
    airDemand: boolean;
}

export function ZoneStatusIcons({on, airDemand}: ZoneStatusIconsProps) {
    return (
        <div className="flex items-center gap-2">
            <FanIcon on={on} airDemand={airDemand}/>
        </div>
    );
}

function FanIcon({on, airDemand}: ZoneStatusIconsProps) {
    const spinning = on && !airDemand;
    return (
        <span
            className={[
                'inline-flex items-center justify-center w-12 h-12 rounded-full',
                on
                    ? airDemand ? 'text-blue-500 bg-blue-900' : 'text-green-500 bg-green-900'
                    : 'text-red-500 bg-red-900',
            ].join(' ')}
            aria-label={spinning ? 'Ventilador en marcha' : 'Ventilador parado'}
            title={spinning ? 'Ventilador en marcha' : 'Ventilador parado'}
        >
      <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={['w-5 h-5', spinning ? 'animate-spin' : ''].join(' ')}
          style={spinning ? {animationDuration: '2s'} : undefined}
      >
        <path
            d="M10.827 16.379a6.082 6.082 0 0 1-8.618-7.002l5.412 1.45a6.082 6.082 0 0 1 7.002-8.618l-1.45 5.412a6.082 6.082 0 0 1 8.618 7.002l-5.412-1.45a6.082 6.082 0 0 1-7.002 8.618l1.45-5.412Z"/>
        <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none"/>
      </svg>
    </span>
    );
}

