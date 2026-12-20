import { CATEGORICAL } from '../theme';

const EVENT_ICON = {
  login_success: '🔑', login_failed: '⛔', process_start: '⚙️',
  network_connection: '🌐', file_access: '📄', privilege_change: '🛡️',
};

function platformOf(assets, assetId) {
  const a = assets.find((x) => x.id === assetId);
  return a ? a.platform : 'server';
}

export default function EventFeed({ events, assets }) {
  return (
    <div className="bg-panel border border-white/10 rounded-xl flex flex-col h-full">
      <div className="px-4 py-3 border-b border-white/10 text-sm font-medium flex items-center justify-between">
        <span>Live telemetry feed</span>
        <span className="text-xs text-inksec font-normal">{events.length} recent events</span>
      </div>
      <div className="flex-1 overflow-y-auto divide-y divide-white/5">
        {events.map((ev) => {
          const platform = platformOf(assets, ev.assetId);
          const dotColor = CATEGORICAL[platform] || '#9c9c9c';
          const isAlert = ev.severity === 'high' || ev.severity === 'medium';
          return (
            <div key={ev.id} className="px-4 py-2 text-xs flex items-start gap-2 event-row-new">
              <span className="mt-1 w-2 h-2 rounded-full shrink-0" style={{ background: dotColor }} />
              <div className="flex-1 min-w-0">
                <div className={`truncate ${isAlert ? 'text-[#f18a59]' : 'text-ink'}`}>
                  {EVENT_ICON[ev.type] || '•'} {ev.message}
                </div>
                <div className="text-inksec mt-0.5">
                  {new Date(ev.ts).toLocaleTimeString()} · {ev.type.replace('_', ' ')}
                </div>
              </div>
            </div>
          );
        })}
        {events.length === 0 && (
          <div className="px-4 py-6 text-xs text-inksec text-center">Waiting for telemetry…</div>
        )}
      </div>
    </div>
  );
}
