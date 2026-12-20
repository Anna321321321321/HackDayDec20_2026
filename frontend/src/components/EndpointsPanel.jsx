import { useState } from 'react';
import { CATEGORICAL, PLATFORM_LABEL, STATUS } from '../theme';

const PLATFORM_OPTIONS = ['windows', 'linux', 'server', 'cloud'];
const CRITICALITY_OPTIONS = ['low', 'medium', 'high', 'critical'];

function AddEndpointModal({ onClose, onSubmit }) {
  const [form, setForm] = useState({
    hostname: '', platform: 'linux', role: '', sector: '', criticality: 'medium', ip: '',
  });
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  function set(key) {
    return (e) => setForm((f) => ({ ...f, [key]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.hostname.trim()) {
      setError('Hostname is required.');
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      await onSubmit(form);
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to add endpoint.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50" onClick={onClose}>
      <form
        onSubmit={handleSubmit}
        className="bg-panel border border-white/10 rounded-xl w-full max-w-md p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold">Add Endpoint</h2>
          <button type="button" onClick={onClose} className="text-inksec hover:text-ink text-xl leading-none">×</button>
        </div>

        <div className="space-y-3">
          <div>
            <label className="block text-xs text-inksec mb-1">Hostname *</label>
            <input
              autoFocus
              value={form.hostname}
              onChange={set('hostname')}
              placeholder="e.g. srv-prod-db05"
              className="w-full bg-panel2 border border-white/10 rounded-md px-3 py-1.5 text-sm outline-none focus:border-[#338ced]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-inksec mb-1">Platform</label>
              <select
                value={form.platform}
                onChange={set('platform')}
                className="w-full bg-panel2 border border-white/10 rounded-md px-3 py-1.5 text-sm outline-none focus:border-[#338ced]"
              >
                {PLATFORM_OPTIONS.map((p) => (
                  <option key={p} value={p}>{PLATFORM_LABEL[p]}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs text-inksec mb-1">Criticality</label>
              <select
                value={form.criticality}
                onChange={set('criticality')}
                className="w-full bg-panel2 border border-white/10 rounded-md px-3 py-1.5 text-sm outline-none focus:border-[#338ced]"
              >
                {CRITICALITY_OPTIONS.map((c) => (
                  <option key={c} value={c}>{c[0].toUpperCase() + c.slice(1)}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs text-inksec mb-1">Role / description</label>
            <input
              value={form.role}
              onChange={set('role')}
              placeholder="e.g. Payments API Server"
              className="w-full bg-panel2 border border-white/10 rounded-md px-3 py-1.5 text-sm outline-none focus:border-[#338ced]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-inksec mb-1">Sector</label>
              <input
                value={form.sector}
                onChange={set('sector')}
                placeholder="e.g. Banking"
                className="w-full bg-panel2 border border-white/10 rounded-md px-3 py-1.5 text-sm outline-none focus:border-[#338ced]"
              />
            </div>
            <div>
              <label className="block text-xs text-inksec mb-1">IP (optional)</label>
              <input
                value={form.ip}
                onChange={set('ip')}
                placeholder="auto-assigned"
                className="w-full bg-panel2 border border-white/10 rounded-md px-3 py-1.5 text-sm outline-none focus:border-[#338ced]"
              />
            </div>
          </div>

          {error && <p className="text-xs text-[#dc3c3d]">{error}</p>}
        </div>

        <div className="flex justify-end gap-2 mt-5">
          <button type="button" onClick={onClose} className="px-3 py-1.5 text-xs rounded-md border border-white/10 hover:border-white/20">
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="px-3 py-1.5 text-xs rounded-md bg-[#338ced] text-[#0b0b0b] font-medium hover:opacity-90 disabled:opacity-50"
          >
            {submitting ? 'Adding…' : 'Add Endpoint'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default function EndpointsPanel({ assets, onAdd, onRemove }) {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="bg-panel border border-white/10 rounded-xl p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="text-sm font-medium">Protected Endpoints <span className="text-inksec font-normal">({assets.length})</span></div>
        <button
          onClick={() => setShowModal(true)}
          className="px-3 py-1.5 text-xs rounded-md bg-[#338ced] text-[#0b0b0b] font-medium hover:opacity-90"
        >
          + Add Endpoint
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {assets.map((a) => (
          <div
            key={a.id}
            className="group flex items-center gap-2 bg-panel2 border border-white/10 rounded-full pl-3 pr-2 py-1 text-xs"
          >
            <span className="w-2 h-2 rounded-full" style={{ background: CATEGORICAL[a.platform] }} />
            <span className="text-ink">{a.hostname}</span>
            <span className="text-inksec">· {a.role}</span>
            <span
              className="text-[10px] px-1.5 py-0.5 rounded-full"
              style={{ background: `${STATUS[a.criticality] || STATUS.medium}22`, color: STATUS[a.criticality] || STATUS.medium }}
            >
              {a.criticality}
            </span>
            <button
              onClick={() => onRemove(a.id)}
              title="Remove endpoint"
              className="text-inksec hover:text-[#dc3c3d] opacity-0 group-hover:opacity-100 transition-opacity"
            >
              ×
            </button>
          </div>
        ))}
        {assets.length === 0 && <div className="text-xs text-inksec">No endpoints yet.</div>}
      </div>

      {showModal && (
        <AddEndpointModal onClose={() => setShowModal(false)} onSubmit={onAdd} />
      )}
    </div>
  );
}
