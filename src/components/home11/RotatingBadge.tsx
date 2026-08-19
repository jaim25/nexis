'use client';

import { useId } from 'react';
import type { LucideIcon } from 'lucide-react';

interface RotatingBadgeProps {
  text: string;
  icon: LucideIcon;
  bg?: string;
  fg?: string;
  size?: number;
  className?: string;
}

export default function RotatingBadge({
  text,
  icon: Icon,
  bg = '#C9A227',
  fg = '#121417',
  size = 110,
  className = '',
}: RotatingBadgeProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '');
  const label = `${text} • `;

  return (
    <div
      className={`relative inline-block shrink-0 animate-[spin_20s_linear_infinite] ${className}`}
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <defs>
          <path id={id} d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0" />
        </defs>
        <circle cx="50" cy="50" r="49" fill={bg} />
        <text fontSize="7.2" fontWeight="700" letterSpacing="1.8" fill={fg}>
          <textPath href={`#${id}`}>{label.repeat(2)}</textPath>
        </text>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <span
          className="w-9 h-9 rounded-full flex items-center justify-center shadow-md"
          style={{ background: fg }}
        >
          <Icon className="w-4 h-4" style={{ color: bg }} />
        </span>
      </div>
    </div>
  );
}
