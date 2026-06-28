'use client';

import { useState, useCallback, forwardRef, useImperativeHandle, useEffect } from 'react';
import type { WasteLog } from '@/lib/types';
import MetricsBar from './MetricsBar';
import LogCard from './LogCard';

export interface DashboardHandle {
  refresh: () => void;
}

const Dashboard = forwardRef<DashboardHandle>(function Dashboard(_, ref) {
  const [logs, setLogs] = useState<WasteLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchLogs = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/logs');
      if (!res.ok) throw new Error('Failed to fetch logs');
      const data: WasteLog[] = await res.json();
      setLogs(data);
    } catch {
      setError('Could not load waste logs. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  useImperativeHandle(ref, () => ({ refresh: fetchLogs }));

  useEffect(() => {
    fetchLogs();
  }, [fetchLogs]);

  const SkeletonCard = () => (
    <div className="glass-card-light p-4 flex items-center gap-3">
      <div className="skeleton h-6 w-24 rounded-full" />
      <div className="skeleton h-6 w-16" />
      <div className="flex-1 hidden sm:block" />
      <div className="skeleton h-4 w-32" />
      <div className="skeleton h-4 w-16" />
    </div>
  );

  return (
    <div className="space-y-8">
      {/* Metrics */}
      {loading ? (
        <div>
          <div className="skeleton h-6 w-36 mb-4 rounded" />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
            {Array.from({ length: 7 }).map((_, i) => (
              <div key={i} className="glass-card-light p-4 flex flex-col items-center gap-2">
                <div className="skeleton h-8 w-8 rounded-full" />
                <div className="skeleton h-5 w-14" />
                <div className="skeleton h-3 w-12" />
              </div>
            ))}
          </div>
        </div>
      ) : (
        <MetricsBar logs={logs} />
      )}

      {/* Log feed */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-eco-100">Audit Feed</h2>
          <span className="text-sm text-eco-400">
            {loading ? '…' : `${logs.length} entr${logs.length === 1 ? 'y' : 'ies'}`}
          </span>
        </div>

        {error && (
          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-300 text-sm">
            {error}
          </div>
        )}

        {loading ? (
          <div className="space-y-3">
            {Array.from({ length: 5 }).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : logs.length === 0 ? (
          <div className="glass-card-light p-12 text-center">
            <div className="text-5xl mb-3">♻️</div>
            <p className="text-eco-300 font-medium">No waste logs yet.</p>
            <p className="text-eco-500 text-sm mt-1">Be the first to log a waste entry!</p>
          </div>
        ) : (
          <div className="space-y-3">
            {logs.map((log, i) => (
              <LogCard key={log._id} log={log} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
});

export default Dashboard;
