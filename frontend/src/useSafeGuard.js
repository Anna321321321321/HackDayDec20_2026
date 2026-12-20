import { useEffect, useRef, useState, useCallback } from 'react';
import { API_BASE, WS_URL, getJSON, postJSON, deleteJSON } from './api';

const MAX_EVENTS_SHOWN = 80;

export function useSafeGuard() {
  const [connected, setConnected] = useState(false);
  const [stats, setStats] = useState(null);
  const [assets, setAssets] = useState([]);
  const [events, setEvents] = useState([]);
  const [incidents, setIncidents] = useState([]);
  const wsRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    Promise.all([
      getJSON('/api/stats'),
      getJSON('/api/assets'),
      getJSON('/api/events?limit=60'),
      getJSON('/api/incidents'),
    ]).then(([s, a, e, i]) => {
      if (cancelled) return;
      setStats(s);
      setAssets(a);
      setEvents(e);
      setIncidents(i);
    }).catch((err) => console.error('initial load failed', err));
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    let retryTimer;
    function connect() {
      const ws = new WebSocket(WS_URL);
      wsRef.current = ws;
      ws.onopen = () => setConnected(true);
      ws.onclose = () => {
        setConnected(false);
        retryTimer = setTimeout(connect, 2000);
      };
      ws.onerror = () => ws.close();
      ws.onmessage = (msg) => {
        const { type, data } = JSON.parse(msg.data);
        if (type === 'stats') setStats(data);
        else if (type === 'event') {
          setEvents((prev) => [data, ...prev].slice(0, MAX_EVENTS_SHOWN));
        } else if (type === 'incident') {
          setIncidents((prev) => [data, ...prev]);
        } else if (type === 'incident_update') {
          setIncidents((prev) => prev.map((i) => (i.id === data.id ? data : i)));
        } else if (type === 'asset') {
          setAssets((prev) => (prev.some((a) => a.id === data.id) ? prev : [...prev, data]));
        } else if (type === 'asset_removed') {
          setAssets((prev) => prev.filter((a) => a.id !== data.id));
        }
      };
    }
    connect();
    return () => {
      clearTimeout(retryTimer);
      wsRef.current && wsRef.current.close();
    };
  }, []);

  const resolveIncident = useCallback((id) => {
    postJSON(`/api/incidents/${id}/resolve`).catch((e) => console.error(e));
  }, []);
  const acknowledgeIncident = useCallback((id) => {
    postJSON(`/api/incidents/${id}/acknowledge`).catch((e) => console.error(e));
  }, []);

  const addAsset = useCallback(async (payload) => {
    const asset = await postJSON('/api/assets', payload);
    setAssets((prev) => (prev.some((a) => a.id === asset.id) ? prev : [...prev, asset]));
    return asset;
  }, []);

  const removeAsset = useCallback((id) => {
    deleteJSON(`/api/assets/${id}`).then(() => {
      setAssets((prev) => prev.filter((a) => a.id !== id));
    }).catch((e) => console.error(e));
  }, []);

  return {
    connected, stats, assets, events, incidents,
    resolveIncident, acknowledgeIncident, addAsset, removeAsset,
  };
}

export { API_BASE };
