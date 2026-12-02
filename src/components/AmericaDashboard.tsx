import React, { useEffect, useState } from 'react';
import { MARKET_EQUITIES } from '../data/citizenNewsData';

export function AmericaDashboard() {
  const [now, setNow] = useState(() => new Date());
  const [debtDollars, setDebtDollars] = useState(35100482910420);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
      setDebtDollars((prev) => prev + 58420);
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const debtTrillions = (debtDollars / 1e12).toFixed(4);
  const debtPerCitizen = Math.round(debtDollars / 335890000).toLocaleString('en-US');

  const formattedTime = now.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    timeZoneName: 'short',
  });

  const formattedDate = now.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <section
      aria-label="America Dashboard Telemetry"
      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] overflow-hidden"
    >
      {/* 4 Primary America Dashboard Ticker Modules */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 dark:divide-slate-800">
        {/* 1. National Clock & Debt */}
        <div className="p-4 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span className="font-medium text-slate-700 dark:text-slate-300">National Clock &amp; Debt</span>
            <span className="font-mono tabular-nums">{formattedDate}</span>
          </div>
          <div className="text-lg font-mono font-semibold text-slate-900 dark:text-white tabular-nums">
            ${debtTrillions} T
          </div>
          <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400 font-mono tabular-nums">
            <span>Debt/Citizen: ${debtPerCitizen}</span>
            <span>{formattedTime}</span>
          </div>
        </div>

        {/* 2. Economy Pulse */}
        <div className="p-4 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span className="font-medium text-slate-700 dark:text-slate-300">Economy Pulse</span>
            <span className="font-mono tabular-nums text-emerald-600 dark:text-emerald-400">2.9% CPI</span>
          </div>
          <div className="text-lg font-mono font-semibold text-slate-900 dark:text-white tabular-nums">
            $69,400 Avg Salary
          </div>
          <div className="text-xs text-slate-600 dark:text-slate-400 font-mono tabular-nums">
            Jobs Added (YTD): 1.6M · Manufacturing Rising
          </div>
        </div>

        {/* 3. Global Situation */}
        <div className="p-4 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span className="font-medium text-slate-700 dark:text-slate-300">Global Situation</span>
            <span className="font-mono tabular-nums text-amber-600 dark:text-amber-400">Elevated</span>
          </div>
          <div className="text-lg font-mono font-semibold text-slate-900 dark:text-white tabular-nums">
            17 Active Wars
          </div>
          <div className="text-xs text-slate-600 dark:text-slate-400 font-mono tabular-nums">
            Risk Temp: Elevated · Supply Chain: Stable
          </div>
        </div>

        {/* 4. Future Watch */}
        <div className="p-4 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span className="font-medium text-slate-700 dark:text-slate-300">Future Watch</span>
            <span className="font-mono tabular-nums text-sky-600 dark:text-sky-400">2028 Horizon</span>
          </div>
          <div className="text-lg font-mono font-semibold text-slate-900 dark:text-white tabular-nums">
            14% AGI Probability
          </div>
          <div className="text-xs text-slate-600 dark:text-slate-400 font-mono tabular-nums">
            Quantum Index: +5% · Fusion Sentiment: High
          </div>
        </div>
      </div>

      {/* Financial & Energy Firehose Strip */}
      <div className="border-t border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-[#090E1A] px-4 py-2.5 overflow-x-auto">
        <div className="flex items-center gap-6 min-w-max text-xs font-mono tabular-nums">
          <span className="text-slate-500 dark:text-slate-400 font-sans font-semibold">
            Markets &amp; Grid
          </span>
          {MARKET_EQUITIES.map((item) => (
            <div key={item.symbol} className="flex items-center gap-1.5">
              <span className="font-semibold text-slate-800 dark:text-slate-200">{item.symbol}</span>
              <span className="text-slate-600 dark:text-slate-300">{item.value}</span>
              <span
                className={
                  item.positive
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-rose-600 dark:text-rose-400'
                }
              >
                {item.change}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
