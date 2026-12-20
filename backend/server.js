const express = require('express');
const cors = require('cors');
const http = require('http');
const { WebSocketServer } = require('ws');
const engine = require('./engine');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/assets', (req, res) => res.json(engine.ASSETS));

app.post('/api/assets', (req, res) => {
  const { hostname, platform, role, sector, criticality, ip } = req.body || {};
  if (!hostname || typeof hostname !== 'string' || !hostname.trim()) {
    return res.status(400).json({ error: 'hostname is required' });
  }
  if (!engine.PLATFORMS.includes(platform)) {
    return res.status(400).json({ error: `platform must be one of: ${engine.PLATFORMS.join(', ')}` });
  }
  const asset = engine.addAsset({ hostname, platform, role, sector, criticality, ip });
  broadcast({ type: 'asset', data: asset });
  broadcast({ type: 'stats', data: engine.stats() });
  res.status(201).json(asset);
});

app.delete('/api/assets/:id', (req, res) => {
  const ok = engine.removeAsset(req.params.id);
  if (!ok) return res.status(404).json({ error: 'not found' });
  broadcast({ type: 'asset_removed', data: { id: req.params.id } });
  broadcast({ type: 'stats', data: engine.stats() });
  res.json({ ok: true });
});

app.get('/api/stats', (req, res) => res.json(engine.stats()));

app.get('/api/events', (req, res) => {
  const limit = Math.min(parseInt(req.query.limit) || 100, 1000);
  res.json(engine.EVENTS.slice(-limit).reverse());
});

app.get('/api/incidents', (req, res) => {
  res.json(engine.INCIDENTS);
});

app.get('/api/incidents/:id', (req, res) => {
  const inc = engine.INCIDENTS.find(i => i.id === req.params.id);
  if (!inc) return res.status(404).json({ error: 'not found' });
  const related = engine.EVENTS.filter(e => inc.relatedEventIds.includes(e.id));
  res.json({ ...inc, relatedEvents: related });
});

app.post('/api/incidents/:id/resolve', (req, res) => {
  const inc = engine.resolveIncident(req.params.id);
  if (!inc) return res.status(404).json({ error: 'not found' });
  broadcast({ type: 'incident_update', data: inc });
  res.json(inc);
});

app.post('/api/incidents/:id/acknowledge', (req, res) => {
  const inc = engine.acknowledgeIncident(req.params.id);
  if (!inc) return res.status(404).json({ error: 'not found' });
  broadcast({ type: 'incident_update', data: inc });
  res.json(inc);
});

const server = http.createServer(app);
const wss = new WebSocketServer({ server, path: '/ws' });

function broadcast(msg) {
  const payload = JSON.stringify(msg);
  for (const client of wss.clients) {
    if (client.readyState === 1) client.send(payload);
  }
}

wss.on('connection', (ws) => {
  ws.send(JSON.stringify({ type: 'hello', data: { stats: engine.stats() } }));
});

engine.onEvent((ev) => broadcast({ type: 'event', data: ev }));
engine.onIncident((inc) => broadcast({ type: 'incident', data: inc }));

// push fresh stats periodically so the dashboard KPIs stay live
setInterval(() => broadcast({ type: 'stats', data: engine.stats() }), 3000);

engine.start();

const PORT = process.env.PORT || 8787;
server.listen(PORT, () => {
  console.log(`SafeGuard AI backend (simulated) listening on http://localhost:${PORT}`);
});
