import { useMemo } from 'react';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell, LabelList,
} from 'recharts';
import { CATEGORICAL, STATUS, SEVERITY_LABEL, PLATFORM_LABEL, INK, CHROME } from '../theme';

const tooltipStyle = {
  background: CHROME.surface,
  border: `1px solid ${CHROME.grid}`,
  borderRadius: 8,
  fontSize: 12,
  color: INK.primary,
};

function ChartCard({ title, children, className = '' }) {
  return (
    <div className={`bg-panel border border-white/10 rounded-xl p-4 ${className}`}>
      <div className="text-sm font-medium text-ink mb-2">{title}</div>
      {children}
    </div>
  );
}

export function IncidentsOverTime({ incidents }) {
  const data = useMemo(() => {
    const now = Date.now();
    const bucketMs = 60 * 1000;
    const buckets = 15;
    const counts = Array.from({ length: buckets }, (_, i) => {
      const start = now - (buckets - i) * bucketMs;
      return { t: start, label: new Date(start).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), count: 0 };
    });
    for (const inc of incidents) {
      const idx = Math.floor((inc.createdAt - (now - buckets * bucketMs)) / bucketMs);
      if (idx >= 0 && idx < buckets) counts[idx].count += 1;
    }
    return counts;
  }, [incidents]);

  return (
    <ChartCard title="Incidents detected over time" className="flex-1 min-w-[320px]">
      <ResponsiveContainer width="100%" height={180}>
        <AreaChart data={data} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="seqBlue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#338ced" stopOpacity={0.5} />
              <stop offset="100%" stopColor="#338ced" stopOpacity={0.03} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke={CHROME.grid} vertical={false} />
          <XAxis dataKey="label" tick={{ fill: INK.secondary, fontSize: 11 }} axisLine={{ stroke: CHROME.baseline }} tickLine={false} interval={2} />
          <YAxis allowDecimals={false} tick={{ fill: INK.secondary, fontSize: 11 }} axisLine={false} tickLine={false} width={28} />
          <Tooltip contentStyle={tooltipStyle} labelStyle={{ color: INK.secondary }} />
          <Area type="monotone" dataKey="count" name="Incidents" stroke="#338ced" strokeWidth={2} fill="url(#seqBlue)" />
        </AreaChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

export function SeverityBreakdown({ bySeverity }) {
  const data = ['low', 'medium', 'high', 'critical'].map((k) => ({
    key: k, label: SEVERITY_LABEL[k], count: bySeverity?.[k] || 0,
  }));
  return (
    <ChartCard title="Open incidents by severity" className="flex-1 min-w-[260px]">
      <ResponsiveContainer width="100%" height={180}>
        <BarChart data={data} margin={{ top: 4, right: 8, left: -20, bottom: 0 }} barCategoryGap="30%">
          <CartesianGrid stroke={CHROME.grid} vertical={false} />
          <XAxis dataKey="label" tick={{ fill: INK.secondary, fontSize: 11 }} axisLine={{ stroke: CHROME.baseline }} tickLine={false} />
          <YAxis allowDecimals={false} tick={{ fill: INK.secondary, fontSize: 11 }} axisLine={false} tickLine={false} width={28} />
          <Tooltip contentStyle={tooltipStyle} cursor={{ fill: 'rgba(255,255,255,0.04)' }} />
          <Bar dataKey="count" radius={[4, 4, 0, 0]} maxBarSize={48}>
            {data.map((d) => <Cell key={d.key} fill={STATUS[d.key]} />)}
            <LabelList dataKey="count" position="top" fill={INK.secondary} fontSize={11} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

export function PlatformBreakdown({ byPlatform }) {
  const data = ['windows', 'linux', 'server', 'cloud'].map((k) => ({
    key: k, label: PLATFORM_LABEL[k], count: byPlatform?.[k] || 0,
  }));
  return (
    <ChartCard title="Protected assets by platform" className="flex-1 min-w-[260px]">
      <ResponsiveContainer width="100%" height={180}>
        <BarChart data={data} layout="vertical" margin={{ top: 4, right: 24, left: 8, bottom: 0 }} barCategoryGap="30%">
          <CartesianGrid stroke={CHROME.grid} horizontal={false} />
          <XAxis type="number" allowDecimals={false} tick={{ fill: INK.secondary, fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis type="category" dataKey="label" tick={{ fill: INK.secondary, fontSize: 11 }} axisLine={false} tickLine={false} width={70} />
          <Tooltip contentStyle={tooltipStyle} cursor={{ fill: 'rgba(255,255,255,0.04)' }} />
          <Bar dataKey="count" radius={[0, 4, 4, 0]} maxBarSize={22}>
            {data.map((d) => <Cell key={d.key} fill={CATEGORICAL[d.key]} />)}
            <LabelList dataKey="count" position="right" fill={INK.secondary} fontSize={11} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
