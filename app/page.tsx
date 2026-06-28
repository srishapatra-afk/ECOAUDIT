'use client';

import { useRef } from 'react';
import LogForm from '@/components/LogForm';
import Dashboard, { DashboardHandle } from '@/components/Dashboard';

export default function Home() {
  const dashboardRef = useRef<DashboardHandle>(null);

  const handleNewLog = () => {
    dashboardRef.current?.refresh();
  };

  return (
    <main className="bg-grid min-h-screen">
      {/* ── Header ─────────────────────────────────────── */}
      <header className="sticky top-0 z-50 border-b border-eco-700/30 backdrop-blur-xl bg-eco-950/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-eco-400 to-teal-500 flex items-center justify-center text-lg">
              🌿
            </div>
            <div>
              <h1 className="text-lg font-bold gradient-text leading-tight">EcoAudit</h1>
              <p className="text-xs text-eco-400 leading-tight">Community Waste Logger</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-eco-400">
            <span className="pulse-dot" />
            Live Dashboard
          </div>
        </div>
      </header>

      {/* ── Hero ───────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 pb-10 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-eco-800/50 border border-eco-600/20 text-eco-300 text-xs font-medium mb-6">
          <span className="pulse-dot" /> Anti-Fraud Geolocation Enabled
        </div>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-4 tracking-tight">
          <span className="gradient-text">Track. Log.</span>
          <br />
          <span className="text-eco-100">Make It Count.</span>
        </h1>
        <p className="text-eco-300 text-lg max-w-xl mx-auto">
          Community-verified waste logging with automatic geolocation. Every entry is backed by real coordinates.
        </p>
      </section>

      {/* ── Content ────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form — sidebar on large screens */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <LogForm onSuccess={handleNewLog} />

              {/* Info card */}
              <div className="glass-card-light p-4 mt-4 text-xs text-eco-400 space-y-2">
                <p className="font-semibold text-eco-300">🔒 How anti-fraud works</p>
                <p>Your browser&apos;s native GPS captures real coordinates when you submit. There is no text field to enter a location manually.</p>
                <p>Coordinates are also validated server-side — entries without valid lat/lng are rejected.</p>
              </div>
            </div>
          </div>

          {/* Dashboard — main area */}
          <div className="lg:col-span-2">
            <Dashboard ref={dashboardRef} />
          </div>
        </div>
      </section>

      {/* ── Footer ─────────────────────────────────────── */}
      <footer className="border-t border-eco-700/20 py-6 text-center text-eco-600 text-xs">
        EcoAudit © {new Date().getFullYear()} — Built for a cleaner planet 🌍
      </footer>
    </main>
  );
}
