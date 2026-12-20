import Header from './components/Header';
import StatTiles from './components/StatTiles';
import { IncidentsOverTime, SeverityBreakdown, PlatformBreakdown } from './components/Charts';
import EventFeed from './components/EventFeed';
import Incidents from './components/Incidents';
import EndpointsPanel from './components/EndpointsPanel';
import { useSafeGuard } from './useSafeGuard';

export default function App() {
  const {
    connected, stats, assets, events, incidents,
    resolveIncident, acknowledgeIncident, addAsset, removeAsset,
  } = useSafeGuard();

  return (
    <div className="min-h-screen bg-surface text-ink">
      <Header connected={connected} />

      <main className="max-w-[1400px] mx-auto px-6 py-6 flex flex-col gap-6">
        <StatTiles stats={stats} />

        <EndpointsPanel assets={assets} onAdd={addAsset} onRemove={removeAsset} />

        <div className="flex flex-wrap gap-4">
          <IncidentsOverTime incidents={incidents} />
          <SeverityBreakdown bySeverity={stats?.bySeverity} />
          <PlatformBreakdown byPlatform={stats?.byPlatform} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4" style={{ minHeight: 480 }}>
          <EventFeed events={events} assets={assets} />
          <Incidents incidents={incidents} onAck={acknowledgeIncident} onResolve={resolveIncident} />
        </div>

        <footer className="text-[11px] text-inksec text-center pb-4">
          SafeGuard AI is a proposed product demo. All telemetry, incidents and investigation narratives on this
          page are synthetically generated for demonstration — no real systems are being monitored.
        </footer>
      </main>
    </div>
  );
}
