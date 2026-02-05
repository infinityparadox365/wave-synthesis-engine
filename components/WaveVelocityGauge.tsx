
import React from 'react';

interface Props {
  velocity: number; // 1-10 scale
}

const WaveVelocityGauge: React.FC<Props> = ({ velocity }) => {
  const normalized = Math.min(10, Math.max(1, velocity));
  const percentage = ((normalized - 1) / 9) * 100;

  return (
    <div className="glass p-6 md:p-10 rounded-[2rem] border border-white/5 relative overflow-hidden group shadow-3xl">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h4 className="text-[10px] font-mono text-slate-500 uppercase tracking-[0.4em]">Wave Velocity</h4>
          <p className="text-xs font-light text-sky-400 italic">Displacement Intensity</p>
        </div>
        <div className="text-4xl font-bold font-mono text-white tracking-tighter">
          {normalized.toFixed(1)}
        </div>
      </div>
      
      <div className="relative h-4 bg-white/5 rounded-full overflow-hidden border border-white/5">
        <div 
          className="h-full bg-gradient-to-r from-sky-400 via-indigo-500 to-rose-500 shadow-[0_0_20px_rgba(14,165,233,0.5)] transition-all duration-1000 ease-out"
          style={{ width: `${percentage}%` }}
        />
        <div className="absolute inset-0 flex justify-between px-2 pointer-events-none">
          {[...Array(11)].map((_, i) => (
            <div key={i} className="w-px h-full bg-white/10" />
          ))}
        </div>
      </div>
      
      <div className="flex justify-between mt-3 text-[8px] font-mono text-slate-700 uppercase tracking-widest italic">
        <span>Stasis</span>
        <span>Transition</span>
        <span>Singularity</span>
      </div>
    </div>
  );
};

export default WaveVelocityGauge;
