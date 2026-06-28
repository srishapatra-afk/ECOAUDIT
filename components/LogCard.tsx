'use client';

import type { WasteLog } from '@/lib/types';
import { CATEGORY_COLORS, CATEGORY_ICONS } from '@/lib/types';

interface LogCardProps {
  log: WasteLog;
  index: number;
}

function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}

export default function LogCard({ log, index }: LogCardProps) {
  const colorClass = CATEGORY_COLORS[log.category];
  const icon = CATEGORY_ICONS[log.category];

  return (
    <div
      className="glass-card-light p-4 flex flex-col sm:flex-row sm:items-center gap-3 fade-in-up"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      {/* Category badge */}
      <span
        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border shrink-0 ${colorClass}`}
      >
        {icon} {log.category}
      </span>

      {/* Weight */}
      <div className="flex items-baseline gap-1 shrink-0">
        <span className="text-xl font-bold text-eco-100">{log.weight.toFixed(2)}</span>
        <span className="text-sm text-eco-400">kg</span>
      </div>

      {/* Separator */}
      <div className="hidden sm:block flex-1 h-px bg-eco-700/50" />

      {/* Coordinates */}
      <div className="flex items-center gap-1.5 text-xs text-eco-400 shrink-0">
        <svg className="w-3.5 h-3.5 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        <span className="font-mono">
          {log.lat.toFixed(5)}°, {log.lng.toFixed(5)}°
        </span>
      </div>

      {/* Timestamp */}
      <span className="text-xs text-eco-500 shrink-0">{timeAgo(log.createdAt)}</span>
    </div>
  );
}
