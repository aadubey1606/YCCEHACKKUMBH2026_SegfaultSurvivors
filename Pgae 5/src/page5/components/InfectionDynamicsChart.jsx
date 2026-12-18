import React, { useState, useMemo } from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
} from 'recharts';
import { COMPARTMENT_META } from '../data/demoSimulationProfiles';
import { formatSciLoad } from '../services/odeSolver';
import { ClinicalCard, DemoDataBadge } from '../../components/common/ClinicalCard';

function DynamicsTooltip({ active, payload, unitMode }) {
  if (!active || !payload || !payload.length) return null;
  const pt = payload[0]?.payload;
  if (!pt) return null;

  return (
    <div className="rounded-xl border border-clinical-border bg-white p-3 text-xs shadow-clinical">
      <div className="font-bold text-clinical-tealDark mb-1.5">
        {unitMode === 'days'
          ? `Day ${pt.timeDays} (${pt.timeHours} h)`
          : `t = ${pt.timeHours} hours`}
      </div>
      <div className="space-y-1">
        {payload.map((entry) => (
          <div key={entry.dataKey} className="flex items-center justify-between gap-4">
            <span className="inline-flex items-center gap-1.5 text-clinical-ink">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: entry.color }}
              />
              {entry.name}
            </span>
            <span className="font-bold text-clinical-ink">
              {formatSciLoad(pt[entry.dataKey])}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function InfectionDynamicsChart({
  simResult,
  selectedOrgan,
  playbackHour,
  isDemoData,
  dataSourceLabel,
}) {
  const [unitMode, setUnitMode] = useState('hours');
  const [timeWindow, setTimeWindow] = useState('ALL');
  const [yScale, setYScale] = useState('linear');

  const rawSeries = simResult?.series || [];
  const duration = simResult?.summary?.durationHours || 168;

  const visibleData = useMemo(() => {
    let sliced = rawSeries;
    if (timeWindow === 'EARLY') {
      sliced = rawSeries.filter((p) => p.timeHours <= Math.min(48, duration));
    } else if (timeWindow === 'PEAK') {
      const peakH = simResult?.summary?.timeOfPeakHours || 72;
      const start = Math.max(0, peakH - 36);
      const end = Math.min(duration, peakH + 48);
      sliced = rawSeries.filter((p) => p.timeHours >= start && p.timeHours <= end);
    }

    if (yScale === 'log') {
      return sliced.map((pt) => ({
        ...pt,
        lungPlot: Math.max(1, pt.lung),
        bloodstreamPlot: Math.max(1, pt.bloodstream),
        liverPlot: Math.max(1, pt.liver),
        kidneyPlot: Math.max(1, pt.kidney),
      }));
    }
    return sliced;
  }, [rawSeries, timeWindow, duration, simResult, yScale]);

  const seriesMeta = [
    { key: 'lung', dataKey: yScale === 'log' ? 'lungPlot' : 'lung', ...COMPARTMENT_META.lung },
    {
      key: 'bloodstream',
      dataKey: yScale === 'log' ? 'bloodstreamPlot' : 'bloodstream',
      ...COMPARTMENT_META.bloodstream,
    },
    { key: 'liver', dataKey: yScale === 'log' ? 'liverPlot' : 'liver', ...COMPARTMENT_META.liver },
    { key: 'kidney', dataKey: yScale === 'log' ? 'kidneyPlot' : 'kidney', ...COMPARTMENT_META.kidney },
  ];

  const xKey = unitMode === 'days' ? 'timeDays' : 'timeHours';
  const playbackX =
    playbackHour !== null
      ? unitMode === 'days'
        ? Number((playbackHour / 24).toFixed(2))
        : playbackHour
      : null;

  return (
    <ClinicalCard className="flex flex-col h-full">
      {/* Header & Controls */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2.5">
          <h2 className="text-lg font-bold text-clinical-ink">
            Infection Dynamics Graph (RK4 ODE Solver)
          </h2>
          <DemoDataBadge isDemoData={isDemoData} label={dataSourceLabel} />
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          {/* Time Range Selector */}
          <select
            value={timeWindow}
            onChange={(e) => setTimeWindow(e.target.value)}
            aria-label="Select chart time range"
            className="rounded-full border border-clinical-border bg-clinical-canvas px-3 py-1.5 font-semibold text-clinical-ink focus:border-clinical-tealButton focus:outline-none"
          >
            <option value="ALL">Full Duration (0–{duration} h)</option>
            <option value="EARLY">Early Invasion (0–48 h)</option>
            <option value="PEAK">Peak Window</option>
          </select>

          {/* Hours / Days Switch */}
          <div className="inline-flex rounded-full bg-clinical-canvas p-0.5 border border-clinical-border">
            <button
              type="button"
              onClick={() => setUnitMode('hours')}
              className={`rounded-full px-2.5 py-1 font-semibold transition ${
                unitMode === 'hours'
                  ? 'bg-clinical-tealDark text-white'
                  : 'text-clinical-muted hover:text-clinical-ink'
              }`}
            >
              Hours
            </button>
            <button
              type="button"
              onClick={() => setUnitMode('days')}
              className={`rounded-full px-2.5 py-1 font-semibold transition ${
                unitMode === 'days'
                  ? 'bg-clinical-tealDark text-white'
                  : 'text-clinical-muted hover:text-clinical-ink'
              }`}
            >
              Days
            </button>
          </div>

          {/* Linear / Log Switch */}
          <div className="inline-flex rounded-full bg-clinical-canvas p-0.5 border border-clinical-border">
            <button
              type="button"
              onClick={() => setYScale('linear')}
              className={`rounded-full px-2.5 py-1 font-semibold transition ${
                yScale === 'linear'
                  ? 'bg-clinical-tealDark text-white'
                  : 'text-clinical-muted hover:text-clinical-ink'
              }`}
            >
              Linear
            </button>
            <button
              type="button"
              onClick={() => setYScale('log')}
              className={`rounded-full px-2.5 py-1 font-semibold transition ${
                yScale === 'log'
                  ? 'bg-clinical-tealDark text-white'
                  : 'text-clinical-muted hover:text-clinical-ink'
              }`}
            >
              Log₁₀
            </button>
          </div>
        </div>
      </div>

      {/* Main Chart */}
      <div className="mt-4 h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={visibleData}
            margin={{ top: 10, right: 18, left: 10, bottom: 20 }}
          >
            <CartesianGrid stroke="#E1ECEB" strokeDasharray="3 3" />

            <XAxis
              dataKey={xKey}
              tick={{ fontSize: 11, fill: '#566B6E' }}
              label={{
                value: unitMode === 'days' ? 'Time (days)' : 'Time (hours)',
                position: 'insideBottom',
                offset: -12,
                fontSize: 12,
                fill: '#566B6E',
              }}
            />

            <YAxis
              scale={yScale === 'log' ? 'log' : 'auto'}
              domain={yScale === 'log' ? [1, 'auto'] : [0, 'auto']}
              allowDataOverflow={yScale === 'log'}
              tickFormatter={(v) => formatSciLoad(v)}
              tick={{ fontSize: 11, fill: '#566B6E' }}
              width={64}
              label={{
                value:
                  yScale === 'log'
                    ? 'Pathogen Load (log₁₀)'
                    : 'Simulated Pathogen Load',
                angle: -90,
                position: 'insideLeft',
                offset: -2,
                fontSize: 12,
                fill: '#566B6E',
              }}
            />

            <Tooltip content={<DynamicsTooltip unitMode={unitMode} />} />
            <Legend
              verticalAlign="top"
              height={32}
              wrapperStyle={{ fontSize: '12px' }}
            />

            {playbackX !== null && (
              <ReferenceLine
                x={playbackX}
                stroke="#1CB5A3"
                strokeWidth={2}
                strokeDasharray="4 4"
              />
            )}

            {seriesMeta.map((s) => (
              <Line
                key={s.key}
                type="monotone"
                dataKey={s.dataKey}
                name={`${s.name} (${s.symbol})`}
                stroke={s.color}
                strokeWidth={selectedOrgan === s.key ? 3.5 : 2}
                strokeOpacity={
                  !selectedOrgan || selectedOrgan === s.key ? 1 : 0.65
                }
                dot={false}
                activeDot={{ r: 5 }}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </ClinicalCard>
  );
}
