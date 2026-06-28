'use client';

import { useState, useCallback } from 'react';
import { WASTE_CATEGORIES, CATEGORY_ICONS } from '@/lib/types';
import type { WasteCategory } from '@/lib/types';

type GeoStatus = 'idle' | 'fetching' | 'captured' | 'denied';

interface LogFormProps {
  onSuccess: () => void;
}

export default function LogForm({ onSuccess }: LogFormProps) {
  const [category, setCategory] = useState<WasteCategory>('Plastic');
  const [weight, setWeight] = useState('');
  const [geoStatus, setGeoStatus] = useState<GeoStatus>('idle');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const getStatusBadge = () => {
    switch (geoStatus) {
      case 'idle':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-gray-700/50 text-gray-400 border border-gray-600/30">
            📍 Location auto-captured on submit
          </span>
        );
      case 'fetching':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-yellow-500/10 text-yellow-300 border border-yellow-500/20">
            <span className="pulse-dot !bg-yellow-400" /> Detecting location…
          </span>
        );
      case 'captured':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-green-500/10 text-green-300 border border-green-500/20">
            <span className="pulse-dot" /> Location captured
          </span>
        );
      case 'denied':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-red-500/10 text-red-300 border border-red-500/20">
            ❌ Location denied — please allow access
          </span>
        );
    }
  };

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setError('');
      setSuccess(false);

      if (!weight || parseFloat(weight) <= 0) {
        setError('Please enter a valid weight greater than 0.');
        return;
      }

      if (!('geolocation' in navigator)) {
        setError('Geolocation is not supported by your browser.');
        return;
      }

      setGeoStatus('fetching');
      setSubmitting(true);

      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          setGeoStatus('captured');
          const { latitude: lat, longitude: lng } = pos.coords;

          try {
            const res = await fetch('/api/logs', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                category,
                weight: parseFloat(weight),
                lat,
                lng,
              }),
            });

            if (!res.ok) {
              const data = await res.json();
              throw new Error(data.error || 'Submission failed');
            }

            setSuccess(true);
            setWeight('');
            setCategory('Plastic');
            setGeoStatus('idle');
            onSuccess();

            setTimeout(() => setSuccess(false), 3000);
          } catch (err) {
            setError(err instanceof Error ? err.message : 'Something went wrong.');
          } finally {
            setSubmitting(false);
          }
        },
        (err) => {
          console.error('Geolocation error:', err);
          setGeoStatus('denied');
          setSubmitting(false);
          setError(
            'Location access was denied. Please allow location permission and try again.'
          );
        },
        { timeout: 10000, maximumAge: 0, enableHighAccuracy: true }
      );
    },
    [category, weight, onSuccess]
  );

  return (
    <div className="glass-card glow-green p-6 md:p-8">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-eco-100 mb-1">Log a Waste Entry</h2>
        <p className="text-eco-300 text-sm">
          Select a category, enter weight, and your location will be captured automatically.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5" id="waste-log-form">
        {/* Category */}
        <div>
          <label htmlFor="category" className="block text-sm font-medium text-eco-200 mb-2">
            Waste Category
          </label>
          <div className="relative">
            <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value as WasteCategory)}
              className="eco-input pr-10"
              disabled={submitting}
            >
              {WASTE_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {CATEGORY_ICONS[cat]} {cat}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
              <svg className="w-4 h-4 text-eco-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>

        {/* Weight */}
        <div>
          <label htmlFor="weight" className="block text-sm font-medium text-eco-200 mb-2">
            Weight (kg)
          </label>
          <input
            id="weight"
            type="number"
            min="0.01"
            step="0.01"
            placeholder="e.g. 2.5"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className="eco-input"
            disabled={submitting}
          />
        </div>

        {/* Geo status badge — read-only */}
        <div>
          <label className="block text-sm font-medium text-eco-200 mb-2">
            Location (Anti-Fraud)
          </label>
          {getStatusBadge()}
        </div>

        {/* Error */}
        {error && (
          <div className="fade-in-up p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-300 text-sm">
            {error}
          </div>
        )}

        {/* Success */}
        {success && (
          <div className="fade-in-up p-3 rounded-lg bg-green-500/10 border border-green-500/20 text-green-300 text-sm">
            ✅ Waste entry logged successfully!
          </div>
        )}

        {/* Submit */}
        <button
          id="submit-log-btn"
          type="submit"
          className="btn-primary"
          disabled={submitting}
        >
          {submitting ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
              </svg>
              Capturing Location &amp; Submitting…
            </span>
          ) : (
            '📍 Submit Waste Log'
          )}
        </button>
      </form>
    </div>
  );
}
