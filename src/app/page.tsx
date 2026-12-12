'use client';
import { useSecurityStore } from '@/store/useSecurityStore';

export default function Dashboard() {
  const { isLocked, unlockOwner, lockGuardrails } = useSecurityStore();

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-8 text-cyan-400 tracking-tighter">TACTICAL COMMAND CENTER</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-900 p-6 rounded-lg border border-slate-700 shadow-xl">
          <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Security Protocol</h2>
          <div className="flex items-center gap-4">
            <span className={`px-4 py-2 rounded font-mono text-sm ${isLocked ? 'bg-red-950 text-red-400' : 'bg-cyan-950 text-cyan-400'}`}>
              {isLocked ? 'SYSTEM LOCKED' : 'SYSTEM UNLOCKED'}
            </span>
            <button 
              onClick={isLocked ? unlockOwner : lockGuardrails}
              className="bg-slate-800 border border-slate-600 px-4 py-2 rounded hover:bg-slate-700 text-sm font-mono"
            >
              {isLocked ? '/unlock-owner' : '/lock-guardrails'}
            </button>
          </div>
        </div>

        <div className="bg-slate-900 p-6 rounded-lg border border-slate-700 shadow-xl">
          <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">GPU/Backend Status</h2>
          <div className="flex items-center gap-4">
            <span className="px-4 py-2 rounded bg-emerald-950 text-emerald-400 font-mono text-sm">
               SNRB-VANGUARD-7B: ONLINE
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
