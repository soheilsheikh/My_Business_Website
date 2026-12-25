'use client';

import React, { useEffect, useState } from 'react';
import { MapPin, Search, Droplets, Wind } from 'lucide-react';
import {
  DEFAULT_WEATHER_CITY,
  WeatherPayload,
} from '@/lib/weather';

function dayLabel(dateStr: string) {
  const date = new Date(`${dateStr}T00:00:00`);
  return date.toLocaleDateString('en-US', { weekday: 'short' });
}

export default function WeatherStatus({
  initialCity = DEFAULT_WEATHER_CITY,
}: {
  initialCity?: string;
}) {
  const [city, setCity] = useState(initialCity);
  const [cityInput, setCityInput] = useState(initialCity);
  const [data, setData] = useState<WeatherPayload | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>(
    'loading'
  );

  useEffect(() => {
    const controller = new AbortController();

    fetch(`/api/weather?city=${encodeURIComponent(city)}`, {
      signal: controller.signal,
    })
      .then((res) => {
        if (!res.ok) throw new Error('Weather request failed');
        return res.json() as Promise<WeatherPayload>;
      })
      .then((payload) => {
        setData(payload);
        setStatus('ready');
      })
      .catch(() => {
        if (controller.signal.aborted) return;
        setStatus('error');
      });

    return () => controller.abort();
  }, [city]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextCity = cityInput.trim() || initialCity;
    if (status === 'error' || nextCity === city) {
      setStatus('loading');
    }
    setCity(nextCity);
  };

  // Keep the hero clean if weather cannot load.
  if (status === 'error') return null;

  return (
    <div className="rounded-xl bg-[#162740]/70 border border-slate-800 px-4 py-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-[11px] font-mono text-[#06BCCD]">
          LIVE OPERATIONS WEATHER
          {data ? ` · ${data.location.toUpperCase()}` : ''}
        </p>
        <form onSubmit={handleSubmit} className="flex items-center gap-1.5">
          <label htmlFor="weather-city" className="sr-only">
            Change weather city
          </label>
          <input
            id="weather-city"
            type="text"
            value={cityInput}
            onChange={(e) => setCityInput(e.target.value)}
            placeholder="Change city"
            maxLength={80}
            className="w-28 px-2 py-1 rounded-md bg-[#0F1D31] border border-slate-700 text-[11px] text-white placeholder:text-slate-500 focus:outline-none focus:border-[#06BCCD]"
          />
          <button
            type="submit"
            aria-label="Load weather for this city"
            className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-[#0F1D31] border border-slate-700 text-[#06BCCD] hover:border-[#06BCCD] transition-colors cursor-pointer"
          >
            <Search className="w-3 h-3" />
          </button>
        </form>
      </div>

      {status === 'loading' || !data ? (
        <div
          aria-hidden="true"
          className="mt-3 flex items-center gap-4 animate-pulse"
        >
          <div className="w-11 h-11 rounded-full bg-slate-700/60" />
          <div className="space-y-2">
            <div className="h-4 w-16 rounded bg-slate-700/60" />
            <div className="h-3 w-24 rounded bg-slate-700/60" />
          </div>
        </div>
      ) : (
        <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-3">
          <div className="flex items-center gap-3">
            <img
              src={data.icon}
              alt=""
              width={44}
              height={44}
              className="w-11 h-11"
            />
            <div>
              <p className="font-mono text-2xl font-bold text-white leading-none">
                {Math.round(data.tempC)}°C
              </p>
              <p className="mt-1 text-xs text-slate-300">
                {data.condition} · Feels like {Math.round(data.feelsLikeC)}°C
              </p>
            </div>
          </div>

          <div className="text-[11px] font-mono text-slate-300 space-y-1.5">
            <p className="flex items-center gap-1.5">
              <MapPin className="w-3 h-3 text-[#06BCCD]" />
              {data.location}
            </p>
            <p className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1">
                <Droplets className="w-3 h-3 text-[#06BCCD]" />
                {data.humidity}% humidity
              </span>
              <span className="inline-flex items-center gap-1">
                <Wind className="w-3 h-3 text-[#06BCCD]" />
                {Math.round(data.windKph)} km/h
              </span>
            </p>
          </div>

          <div className="sm:ml-auto flex items-center gap-3">
            {data.forecast.map((day) => (
              <div
                key={day.date}
                className="text-center text-[11px] font-mono text-slate-300"
                title={day.condition}
              >
                <p className="text-slate-400">{dayLabel(day.date)}</p>
                <img
                  src={day.icon}
                  alt={day.condition}
                  width={28}
                  height={28}
                  className="w-7 h-7 mx-auto"
                />
                <p className="text-white">
                  {Math.round(day.maxC)}°{' '}
                  <span className="text-slate-400">
                    {Math.round(day.minC)}°
                  </span>
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
