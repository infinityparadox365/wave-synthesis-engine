
import React from 'react';
import { IngestionSignal } from '../types';

interface Props {
  signals: IngestionSignal[];
}

const IngestionMonitor: React.FC<Props> = ({ signals }) => {
  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-10 duration-1000">
      <div className="flex items-center justify-between border-b border-white/5 pb-8 mb-16">
        <div>
          <h2 className="text-4xl font-light italic tracking-tight gradient-text">Omni-Ingestion Monitor</h2>
          <p className="text-gray-500 font-mono text-[10px] uppercase tracking-widest mt-2">Heterogeneous Source Normalization Layer</p>
        </div>
        <div className="text-right">
           <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Global Sync Status</div>
           <div className="text-cyan-400 font-mono text-sm uppercase tracking-tighter">Synchronized V15.0</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {signals.map((signal, i) => (
          <div key={i} className="glass p-10 rounded-[3.5rem] border border-white/5 hover:border-cyan-500/20 transition-all group relative overflow-hidden shadow-3xl">
            <div className="flex justify-between items-start mb-8 relative z-10">
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 rounded-3xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-cyan-500/40 transition-all shadow-xl">
                  <span className="text-2xl">{getSourceEmoji(signal.source)}</span>
                </div>
                <div>
                  <h4 className="font-bold text-white tracking-widest uppercase text-xs">{signal.source}</h4>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`text-[9px] font-mono px-2 py-0.5 rounded border ${
                      signal.status === 'SYNCED' ? 'border-cyan-500/40 text-cyan-400' : 'border-red-500/40 text-red-400'
                    }`}>
                      {signal.status}
                    </span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-[10px] text-gray-600 font-mono uppercase tracking-tighter">Signal Volume</div>
                <div className="text-lg font-mono text-white tracking-tighter">{signal.volume}</div>
              </div>
            </div>

            <div className="space-y-6 relative z-10">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[9px] text-gray-500 uppercase font-mono">Sentiment Polarity</span>
                  <span className={`text-[9px] font-mono ${signal.sentiment > 0 ? 'text-cyan-400' : 'text-rose-400'}`}>
                    {(signal.sentiment * 100).toFixed(0)}%
                  </span>
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden shadow-inner">
                  <div 
                    className={`h-full transition-all duration-1000 ${signal.sentiment > 0 ? 'bg-gradient-to-r from-cyan-600 to-sky-400' : 'bg-gradient-to-r from-rose-600 to-orange-400'}`} 
                    style={{ width: `${Math.abs(signal.sentiment) * 100}%` }}
                  />
                </div>
              </div>

              <div className="flex justify-between items-center pt-4 border-t border-white/5">
                <div className="space-y-1">
                  <span className="text-[9px] text-gray-600 uppercase font-mono block">Causal Reliability</span>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, idx) => (
                      <div key={idx} className={`w-3 h-1 rounded-full ${idx < signal.relevance * 5 ? 'bg-cyan-500' : 'bg-white/5'}`} />
                    ))}
                  </div>
                </div>
                <span className="text-[11px] text-white font-mono font-bold tracking-tighter">{Math.round(signal.relevance * 100)}%</span>
              </div>
            </div>
            
            <div className="absolute bottom-0 right-0 p-8 opacity-[0.02] group-hover:opacity-10 transition-opacity">
               <div className="text-[80px] font-mono font-bold tracking-tighter vertical-text select-none uppercase leading-none">{signal.source}</div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="glass p-12 rounded-[4rem] border border-white/5 mt-16 shadow-2xl relative overflow-hidden">
         <div className="absolute top-0 right-0 p-8 opacity-5">
            <span className="text-6xl">🔱</span>
         </div>
         <h4 className="text-[10px] font-mono text-gray-600 mb-8 uppercase tracking-[0.8em] italic">Systemic Integrity Metrics</h4>
         <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="space-y-3">
               <div className="text-5xl font-bold font-mono text-cyan-400 tracking-tighter">99.8%</div>
               <div className="text-[10px] font-mono text-gray-500 uppercase tracking-widest font-medium">Search Grounding Accuracy</div>
            </div>
            <div className="space-y-3">
               <div className="text-5xl font-bold font-mono text-purple-400 tracking-tighter">0.4ms</div>
               <div className="text-[10px] font-mono text-gray-500 uppercase tracking-widest font-medium">Cross-Vector Jitter</div>
            </div>
            <div className="space-y-3">
               <div className="text-5xl font-bold font-mono text-indigo-400 tracking-tighter">140k/s</div>
               <div className="text-[10px] font-mono text-gray-500 uppercase tracking-widest font-medium">Causal Ingestion Rate</div>
            </div>
         </div>
      </div>
    </div>
  );
};

const getSourceEmoji = (source: string) => {
  const s = source.toLowerCase();
  if (s.includes('twitter') || s.includes('x')) return '✖️';
  if (s.includes('reddit')) return '🔴';
  if (s.includes('news')) return '📰';
  if (s.includes('market')) return '📈';
  if (s.includes('github')) return '🐙';
  return '📡';
};

export default IngestionMonitor;
