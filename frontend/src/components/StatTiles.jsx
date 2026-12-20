import { STATUS } from '../theme';

function Tile({ label, value, accent, sub }) {
  return (
    <div className="bg-panel border border-white/10 rounded-xl px-5 py-4 flex-1 min-w-[160px]">
      <div className="text-xs text-inksec mb-1">{label}</div>
      <div className="text-3xl font-semibold" style={accent ? { color: accent } : undefined}>
        {value}
      </div>
      {sub && <div className="text-xs text-inksec mt-1">{sub}</div>}
    </div>
  );
}

export default function StatTiles({ stats }) {
  if (!stats) return null;
  return (
    <div className="flex flex-wrap gap-3">
      <Tile label="Protected Assets" value={stats.protectedAssets} sub="Windows · Linux · Servers · Cloud" />
      <Tile label="Events (24h)" value={stats.events24h.toLocaleString()} sub="Telemetry events ingested" />
      <Tile label="Open Incidents" value={stats.openIncidents} sub="Awaiting review or action" />
      <Tile
        label="Critical Incidents"
        value={stats.criticalIncidents}
        accent={stats.criticalIncidents > 0 ? STATUS.critical : undefined}
        sub="Require immediate attention"
      />
    </div>
  );
}
