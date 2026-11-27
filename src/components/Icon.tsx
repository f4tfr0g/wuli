import type { ReactNode, SVGProps } from 'react';

interface IconProps extends SVGProps<SVGSVGElement> {
  name: string;
  size?: number;
}

export function Icon({ name, size = 22, ...props }: IconProps) {
  const paths: Record<string, ReactNode> = {
    atom: <><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/><ellipse cx="12" cy="12" rx="10" ry="4.2"/><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)"/></>,
    arrowRight: <><path d="M4 12h16m-6-6 6 6-6 6"/></>,
    arrowLeft: <><path d="M20 12H4m6-6-6 6 6 6"/></>,
    chevronRight: <path d="m9 5 7 7-7 7" />,
    search: <><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></>,
    close: <path d="m5 5 14 14M19 5 5 19" />,
    check: <path d="m4 12 5 5L20 6" />,
    reset: <><path d="M3 11a9 9 0 1 1 2.6 7.4"/><path d="M3 4v7h7"/></>,
    maximize: <path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5" />,
    minimize: <path d="M3 8h5V3m8 0v5h5M8 21v-5H3m13 5v-5h5" />,
    external: <><path d="M14 3h7v7M21 3l-9 9"/><path d="M19 13v7H4V5h7"/></>,
    grid: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
    ruler: <><path d="M3 17 17 3l4 4L7 21z"/><path d="m8 12 2 2m1-5 2 2m1-5 2 2"/></>,
    motion: <><path d="M3 17c3-10 6 10 9 0s6 10 9 0"/><path d="M3 7h4m10 0h4"/></>,
    sound: <><path d="m11 5-6 4H2v6h3l6 4z"/><path d="M15 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/></>,
    thermometer: <><path d="M14 14.8V5a4 4 0 0 0-8 0v9.8a6 6 0 1 0 8 0Z"/><path d="M10 9v8"/><circle cx="10" cy="18" r="2"/></>,
    light: <><path d="M9 18h6m-5 3h4M8 14a6 6 0 1 1 8 0c-1 1-1 2-1 2H9s0-1-1-2Z"/><path d="M12 2V1M3 7l-1-1m19 1 1-1"/></>,
    lens: <><path d="M12 2c7 5 7 15 0 20-7-5-7-15 0-20Z"/><path d="M2 12h6m8 0h6"/></>,
    scale: <><path d="M12 3v18M5 21h14M4 7h16M7 7l-4 8h8zm10 0-4 8h8z"/></>,
    force: <><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></>,
    pressure: <><path d="M12 3v8"/><path d="m8 7 4 4 4-4"/><path d="M3 16h18l-3 5H6z"/></>,
    buoyancy: <><path d="M3 15c3-4 6 4 9 0s6 4 9 0M3 20c3-4 6 4 9 0s6 4 9 0"/><circle cx="12" cy="6" r="4"/></>,
    energy: <><path d="m13 2-9 12h7l-1 8 10-12h-7z"/><path d="M3 3h3m12 18h3"/></>,
    machine: <><circle cx="8" cy="16" r="4"/><circle cx="18" cy="7" r="3"/><path d="m11 13 5-4M4 20h8"/></>,
    heat: <><path d="M12 3c2 5-3 5 0 10 3-1 4-3 4-6 4 5 4 14-4 14S4 12 8 7c0 4 3 4 4-4Z"/></>,
    engine: <><path d="M5 8h11l3 3v7H5zM2 11v5h3m4-11V5h5v3"/><path d="m11 11-2 3h4l-2 3"/></>,
    circuit: <><path d="M3 12h4m10 0h4M7 12V5h10v7M7 12v7h10v-7"/><circle cx="12" cy="12" r="3"/></>,
    resistor: <><path d="M2 12h4l2-5 4 10 4-10 2 5h4"/></>,
    ohm: <><path d="M4 18a8 8 0 1 1 16 0"/><path d="M12 18h8M8 8l4 10"/></>,
    bolt: <><path d="m13 2-9 12h7l-1 8 10-12h-7z"/></>,
    home: <><path d="m3 10 9-7 9 7v11H3z"/><path d="M9 21v-8h6v8"/></>,
    magnet: <><path d="M5 4v9a7 7 0 0 0 14 0V4h-5v9a2 2 0 0 1-4 0V4z"/><path d="M5 8h5m4 0h5"/></>,
    wave: <><path d="M2 12c3-8 5-8 8 0s5 8 8 0l4-8"/><path d="M2 20c3-8 5-8 8 0s5 8 8 0"/></>,
    leaf: <><path d="M20 3C9 2 3 7 5 14c2 7 14 7 15-11Z"/><path d="M4 21c2-6 7-10 12-13"/></>,
  };

  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      {paths[name] ?? paths.energy}
    </svg>
  );
}
