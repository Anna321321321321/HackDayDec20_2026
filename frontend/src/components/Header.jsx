import { useState } from 'react';

function AboutModal({ onClose }) {
  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50" onClick={onClose}>
      <div
        className="bg-panel border border-white/10 rounded-xl w-full max-w-lg p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between mb-3">
          <div>
            <h2 className="text-lg font-semibold">SafeGuard AI</h2>
            <p className="text-xs text-inksec">Detect. Investigate. Prevent. Protect.</p>
          </div>
          <button onClick={onClose} className="text-inksec hover:text-ink text-xl leading-none">×</button>
        </div>

        <p className="text-sm text-ink leading-relaxed mb-3">
          SafeGuard AI is an AI-powered cybersecurity platform designed to protect Windows, Linux,
          enterprise servers, and cloud infrastructure across banks, hospitals, government agencies,
          and other organizations. It continuously monitors system activity, detects suspicious
          behavior and potential security breaches, and uses autonomous AI agents to investigate
          threats, correlate security events, and recommend preventive actions. By combining
          real-time monitoring, intelligent threat detection, and automated investigation, SafeGuard
          AI aims to make enterprise cybersecurity smarter, faster, and more proactive.
        </p>

        <div className="bg-panel2 border border-white/10 rounded-lg p-3 text-xs text-inksec leading-relaxed">
          SafeGuard AI is presented here as a proposed product. The capabilities above describe the
          intended roadmap, not an already-implemented or independently validated security solution.
          Everything in this dashboard — telemetry, incidents, and investigation narratives — is
          synthetically generated for demonstration.
        </div>
      </div>
    </div>
  );
}

export default function Header({ connected }) {
  const [showAbout, setShowAbout] = useState(false);

  return (
    <header className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-panel">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-[#338ced] flex items-center justify-center font-bold text-[#0b0b0b]">
          SG
        </div>
        <div>
          <h1 className="text-lg font-semibold leading-tight text-ink">SafeGuard AI</h1>
          <p className="text-xs text-inksec leading-tight">Detect. Investigate. Prevent. Protect.</p>
        </div>
        <button
          onClick={() => setShowAbout(true)}
          title="About SafeGuard AI"
          className="ml-1 w-5 h-5 rounded-full border border-white/20 text-inksec hover:text-ink hover:border-white/40 text-[11px] leading-none flex items-center justify-center"
        >
          i
        </button>
      </div>
      <div className="flex items-center gap-2 text-sm">
        <span
          className={`w-2 h-2 rounded-full ${connected ? 'bg-[#0aac23] live-dot' : 'bg-[#dc3c3d]'}`}
        />
        <span className="text-inksec">{connected ? 'Live telemetry stream' : 'Reconnecting…'}</span>
      </div>

      {showAbout && <AboutModal onClose={() => setShowAbout(false)} />}
    </header>
  );
}
