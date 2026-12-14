import React from 'react';

export const TacticalHUD: React.FC = () => {
  return (
    <div className="flex justify-between items-center bg-slate-950 border-b border-slate-800 px-4 py-2 text-[10px] font-mono tracking-widest text-slate-400 shadow-lg">
      <div className="flex gap-6">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>TARGET: <span className="text-emerald-400 font-bold">LOCKED</span></span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
          <span>GUARDRAILS: <span className="text-emerald-400 font-bold">ACTIVE</span></span>
        </div>
      </div>
      <div className="flex items-center gap-2 text-slate-600">
        <span>ICE-FLOWERS TACTICAL HUD v1.0</span>
      </div>
    </div>
  );
};
