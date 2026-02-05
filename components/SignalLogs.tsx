
import React from 'react';
import { IngestionSignal } from '../types';

interface Props {
  signals: IngestionSignal[];
}

const SignalLogs: React.FC<Props> = ({ signals }) => {
  return (
    <div className="flex flex-col h-full space-y-6">
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_10px_#22d3ee]" />
          <h3 className="text-[10px] font-mono text-slate-500 uppercase tracking-[0.4em]">Signal Ingestion</h3>
        </div>
        <span className="text-[8px] font-mono text-slate-800 uppercase tracking-widest italic">V15.0</span>
      </div>
      
      <div className="flex-1 overflow-y-auto no-scrollbar space-y-4 px-2">
        {signals.map((signal, i) => (
          <div key={i} className="glass p-5 rounded-[1.5rem] border border-white/5 hover:border-cyan-500/20 transition-all group relative overflow-hidden shadow-xl">
            <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-10 transition-opacity">
              <span className="text-3xl">{getSourceEmoji(signal.source)}</span>
            </div>
            
            <div className="flex justify-between items-start mb-4">
              <div className="flex flex-col">
                <span className="text-[9px] font-mono text-cyan-400 uppercase tracking-[0.2em]">{signal.source}</span>
                <span className="text-[7px] font-mono text-slate-600 uppercase tracking-widest mt-0.5">Vector Source</span>
              </div>
              <span className={`text-[8px] font-mono px-2 py-0.5 rounded-full border ${
                signal.status === 'SYNCED' ? 'border-cyan-500/20 text-cyan-400 bg-cyan-400/5' : 'border-rose-500/20 text-rose-500 bg-rose-500/5'
              }`}>
                {signal.status}
              </span>
            </div>

            <div className="space-y-4">
              <div className="text-[11px] text-slate-200 font-light leading-snug italic">
                {signal.volume} detected in active temporal window.
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-[8px] font-mono text-slate-600 uppercase tracking-widest">Axiomatic Relevance</span>
                  <span className="text-[8px] font-mono text-cyan-500">{Math.round(signal.relevance * 100)}%</span>
                </div>
                <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-cyan-600 to-cyan-400 transition-all duration-1000" 
                    style={{ width: `${signal.relevance * 100}%` }} 
                  />
                </div>
              </div>

              <div className="flex justify-between items-center pt-2">
                <div className="flex flex-col">
                   <span className="text-[8px] font-mono text-slate-700 uppercase">Sentiment</span>
                   <span className={`text-[10px] font-mono font-bold ${signal.sentiment > 0 ? 'text-cyan-400' : 'text-rose-400'}`}>
                    {signal.sentiment > 0 ? '+' : ''}{Math.round(signal.sentiment * 100)}%
                  </span>
                </div>
                {signal.relevance > 0.8 && (
                   <div className="text-[7px] font-mono text-cyan-500/50 uppercase tracking-widest italic animate-pulse">
                     Structural Lead Synchronized
                   </div>
                )}
              </div>
            </div>
          </div>
        ))}
        {signals.length === 0 && (
          <div className="py-20 text-center flex flex-col items-center gap-4 opacity-30">
            <div className="w-8 h-8 rounded-full border border-slate-800 border-t-cyan-500 animate-spin" />
            <div className="text-[9px] font-mono text-slate-800 uppercase tracking-[0.4em] italic">
              Awaiting Causal Input...
            </div>
          </div>
        )}
      </div>
      
      <div className="mt-auto p-5 glass rounded-[2rem] border border-white/5 bg-cyan-500/5 group">
        <div className="text-[8px] font-mono text-slate-600 uppercase tracking-widest mb-3">Grounding Status</div>
        <div className="flex items-center gap-3">
          <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
          <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest group-hover:text-white transition-colors">Omni-Ingestion Live</span>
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
  if (s.includes('market') || s.includes('trade')) return '📉';
  if (s.includes('ai') || s.includes('tech')) return '🧠';
  if (s.includes('geo') || s.includes('politics')) return '⚖️';
  return '📡';
};

export default SignalLogs;
