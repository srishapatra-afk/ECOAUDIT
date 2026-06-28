'use client';

import type { WasteLog, WasteCategory } from '@/lib/types';
import { CATEGORY_ICONS } from '@/lib/types';

interface MetricsBarProps {
  logs: WasteLog[];
}

const METRICS: { key: WasteCategory | 'Total'; label: string; icon: string }[] = [
  { key: 'Total',   label: 'Total Waste',  icon: '🌍' },
  { key: 'Plastic', label: 'Plastic',      icon: '🧴' },
  { key: 'E-Waste', label: 'E-Waste',      icon: '💻' },
  { key: 'Organic', label: 'Organic',      icon: '🌿' },
  { key: 'Metal',   label: 'Metal',        icon: '⚙️' },
  { key: 'Glass',   label: 'Glass',        icon: '🫙' },
  { key: 'Other',   label: 'Other',        icon: '🗑️' },
];

export default function MetricsBar({ logs }: MetricsBarProps) {
  const totals = logs.reduce<Record<string, number>>(
    (acc, log) => {
      acc['Total'] = (acc['Total'] || 0) + log.weight;
      acc[log.category] = (acc[log.category] || 0) + log.weight;
      return acc;
    },
    {}
  );

  return (
    <div>
      <h2 className="text-lg font-bold text-eco-100 mb-4 flex items-center gap-2">
        <span className="pulse-dot" />
        Live Totals
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
        {METRICS.map(({ key, label, icon }) => {
          const value = totals[key] || 0;
          const isTotal = key === 'Total';
          return (
            <div
              key={key}
              className={`glass-card-light p-4 flex flex-col items-center text-center transition-transform hover:-translate-y-0.5 ${
                isTotal ? 'border-eco-400/30 glow-green' : ''
              }`}
            >
              <span className="text-2xl mb-1">{icon}</span>
              <span className={`text-lg font-bold ${isTotal ? 'gradient-text' : 'text-eco-200'}`}>
                {value.toFixed(2)}
                <span className="text-xs font-normal text-eco-400 ml-0.5">kg</span>
              </span>
              <span className="text-xs text-eco-400 mt-0.5">{label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
