# SafeGuard AI — Prototype

A demo security console: a Node/Express backend simulates telemetry across 12
protected endpoints (Windows, Linux, servers, cloud) and detects attack
patterns (brute force, malicious tooling, exfiltration, ransomware-like file
activity, C2 beaconing, privilege escalation, impossible travel) with a
rule-based correlation engine. A React dashboard shows it live.

**Everything is simulated.** No real systems are monitored, no real attacks
occur, and the "AI investigation" narratives are templated, not model-generated.
This is a proposed-product demo, not a validated security tool.

## Requirements

- Node.js (tested on v16.16) and npm — already installed on this machine.
- No other setup. Dependencies are already installed in each folder's
  `node_modules`; if those are ever deleted, run `npm install` in that folder
  again before starting it.

## Start it

Open two terminals.

**Terminal 1 — backend** (must be running before the frontend loads):
```bash
cd /Users/yuansun/E/hackdayDec20/safeguard/backend
node server.js
```
Prints `SafeGuard AI backend (simulated) listening on http://localhost:8787`.

**Terminal 2 — frontend:**
```bash
cd /Users/yuansun/E/hackdayDec20/safeguard/frontend
npm run dev
```
Prints a `Local: http://localhost:5173/` URL — open that in your browser.

## Stop it

`Ctrl+C` in each terminal, or from anywhere:
```bash
pkill -f "node server.js"
pkill -f "vite --port 5173"
```

## Using it

- Dashboard auto-updates live over WebSocket: stat tiles, charts, a scrolling
  telemetry feed, and an incidents list.
- Click an incident to see its AI-style investigation write-up, MITRE ATT&CK
  tag, and recommended actions; Acknowledge or Mark Resolved from there.
- **Protected Endpoints** panel: click **+ Add Endpoint** to register a new
  simulated asset (hostname, platform, role, sector, criticality) — it
  immediately joins the simulation and starts generating its own telemetry
  and incidents. Hover a pill and click **×** to remove one.
- Restarting the backend resets all state (events, incidents, any endpoints
  you added) back to the original 12 — nothing is persisted to disk yet.

## Project layout

```
backend/
  data.js      static seed data (default 12 assets, users, known-bad IPs)
  engine.js    synthetic event generator + heuristic detection/correlation engine
  server.js    Express REST API + WebSocket broadcast
frontend/
  src/
    api.js             fetch/WS helpers
    useSafeGuard.js     React hook: loads state, keeps it live over WebSocket
    theme.js            validated color palette (categorical/status/sequential)
    components/         Header, StatTiles, Charts, EventFeed, Incidents, EndpointsPanel
```

## Known limitations

- In-memory only — no database, no persistence across restarts.
- Single machine, local only — not deployed anywhere, no auth on the API.
- All 12 default endpoints (and any you add) are simulated; this does not
  monitor your real computer. See conversation history for the scoped plan
  to add real local telemetry (Option A) if that's wanted next.
