
import React, { useState, useEffect, useRef } from 'react';
import { ViewMode, StrategicSynthesis, UserPersona, UserTier, UsageStats } from './types';
import { generateSynthesis, generateAudioVerdict, generateVisualEvocation, generateKineticSimulation } from './services/geminiService';
import CausalGraph from './components/CausalGraph';
import SynthesisMetrics from './components/SynthesisMetrics';
import ResourceSurfaces from './components/ResourceSurfaces';
import RiskOptionalityTable from './components/RiskOptionalityTable';
import AgentCouncil from './components/AgentCouncil';
import ShadowWorlds from './components/ShadowWorlds';
import PhaseSpaceEngine from './components/PhaseSpaceEngine';
import KineticRippleMonitor from './components/KineticRippleMonitor';
import KairosWindow from './components/KairosWindow';
import IntegrityGuard from './components/IntegrityGuard';
import LiveInterface from './components/LiveInterface';
import BlackBoxProber from './components/BlackBoxProber';
import ActionRoadmap from './components/ActionRoadmap';
import TrendAnalytics from './components/TrendAnalytics';
import CustomCursor from './components/CustomCursor';
import IngestionMonitor from './components/IngestionMonitor';
import AlertSystem from './components/AlertSystem';
import WaveVelocityGauge from './components/WaveVelocityGauge';
import SignalLogs from './components/SignalLogs';

const FREE_DAILY_LIMIT = 3;

const ANALYSIS_PHASES = [
  "CONNECTING TO GLOBAL SIGNAL GRID",
  "DE-NOISING SYSTEMIC STATIC",
  "INGESTING GEOPOLITICAL VECTORS",
  "MAPPING AGENTIC AI TRAJECTORIES",
  "CALIBRATING CAUSAL FABRIC (V15.0)",
  "SIMULATING SHADOW COUNTERFACTUALS",
  "PROBING BLACK-BOX CAUSAL GAPS",
  "FINALIZING SYNTROPIC PATHWAY",
  "WAVE PROTOCOL SYNCHRONIZED"
];

const App: React.FC = () => {
  const [situation, setSituation] = useState(() => localStorage.getItem('wave_last_situation') || '');
  const [horizon, setHorizon] = useState(() => localStorage.getItem('wave_last_horizon') || 'Strategic (10-25 years)');
  const [constraints, setConstraints] = useState(() => localStorage.getItem('wave_last_constraints') || '');
  const [riskTolerance, setRiskTolerance] = useState('Balanced (Syntropic)');
  const [persona, setPersona] = useState<UserPersona>('STRATEGIST');
  const [termsAccepted, setTermsAccepted] = useState(false);
  
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [errorState, setErrorState] = useState<string | null>(null);
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [synthesis, setSynthesis] = useState<StrategicSynthesis | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('DASHBOARD');
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [showInputPanel, setShowInputPanel] = useState(true);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  // Billing & Tier State
  const [usage, setUsage] = useState<UsageStats>(() => {
    const saved = localStorage.getItem('wave_usage');
    if (saved) {
      const parsed = JSON.parse(saved);
      const today = new Date().toDateString();
      if (parsed.lastResetDate !== today) {
        return { ...parsed, dailyCount: 0, lastResetDate: today };
      }
      return parsed;
    }
    return { dailyCount: 0, lastResetDate: new Date().toDateString(), isPaid: false };
  });

  const tier: UserTier = usage.isPaid ? 'PRO_ARCHITECT' : 'FREE_USER';

  useEffect(() => {
    localStorage.setItem('wave_usage', JSON.stringify(usage));
  }, [usage]);

  useEffect(() => {
    localStorage.setItem('wave_last_situation', situation);
    localStorage.setItem('wave_last_horizon', horizon);
    localStorage.setItem('wave_last_constraints', constraints);
  }, [situation, horizon, constraints]);

  useEffect(() => {
    const saved = localStorage.getItem('wave_active_synthesis');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setSynthesis(parsed);
        setShowInputPanel(false);
      } catch (e) { console.error(e); }
    }
  }, []);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!situation.trim()) return;
    if (!termsAccepted) return alert("Strategic WAVE Protocols require authorization.");

    // Usage Gatekeeping
    if (tier === 'FREE_USER' && usage.dailyCount >= FREE_DAILY_LIMIT) {
      setShowUpgradeModal(true);
      return;
    }

    setIsAnalyzing(true);
    setErrorState(null);
    setPhaseIdx(0);
    const interval = setInterval(() => {
      setPhaseIdx(p => (p + 1) % ANALYSIS_PHASES.length);
    }, 2500);

    try {
      const result = await generateSynthesis(situation, horizon, constraints, riskTolerance, persona);
      setSynthesis(result);
      localStorage.setItem('wave_active_synthesis', JSON.stringify(result));
      
      // Increment Usage
      setUsage(prev => ({ ...prev, dailyCount: prev.dailyCount + 1 }));
      
      setShowInputPanel(false);
      setViewMode('DASHBOARD');
    } catch (err: any) {
      setErrorState(err.message || "Causal link severed. Frequency misalignment detected.");
      console.error(err);
    } finally {
      clearInterval(interval);
      setIsAnalyzing(false);
    }
  };

  const handleSimulateCheckout = () => {
    // Placeholder for Stripe / Lemon Squeezy logic
    const confirm = window.confirm("Initiating Secure WAVE Checkout ($49/mo). Confirm activation?");
    if (confirm) {
      setUsage(prev => ({ ...prev, isPaid: true }));
      setShowUpgradeModal(false);
      alert("Nexus Protocol Upgraded. PRO_ARCHITECT permissions granted.");
    }
  };

  const renderDashboard = () => {
    if (!synthesis) return null;
    return (
      <div className="flex h-full w-full overflow-hidden animate-in fade-in duration-1000">
        <div className="flex-1 flex flex-col p-4 md:p-8 space-y-8 min-w-0 overflow-y-auto custom-scrollbar">
          <AlertSystem alerts={synthesis.alerts} />
          <div className="flex-shrink-0 grid grid-cols-1 lg:grid-cols-4 gap-8 min-h-[600px]">
            <div className="lg:col-span-3 glass rounded-[3rem] border border-white/5 relative overflow-hidden shadow-3xl flex flex-col group">
              <div className="absolute top-8 left-8 z-10">
                <h3 className="text-[10px] font-mono text-slate-500 uppercase tracking-[0.4em] mb-1">Causal Fabric Visualization</h3>
                <div className="text-xl font-light text-white italic tracking-tight">Systemic Node Interconnectivity</div>
              </div>
              <div className="absolute top-8 right-8 z-10 flex gap-4">
                 <div className="glass px-4 py-2 rounded-xl text-[9px] font-mono text-sky-400 border border-sky-500/20">Protocol V15.0 Active</div>
              </div>
              <div className="flex-1 relative cursor-crosshair">
                <CausalGraph data={synthesis.decisionTree} />
              </div>
            </div>
            <div className="flex flex-col space-y-8">
              <WaveVelocityGauge velocity={synthesis.trendAnalysis.velocity * 10} />
              <div className="glass p-8 rounded-[2rem] border border-white/5 shadow-3xl flex flex-col justify-center text-center group">
                 <h4 className="text-[9px] font-mono text-slate-600 uppercase tracking-widest mb-4">Sovereignty Index</h4>
                 <div className="text-5xl font-bold font-mono text-sky-400 tracking-tighter group-hover:scale-110 transition-transform duration-1000">
                   {Math.round(synthesis.metrics.sovereignty_score * 100)}%
                 </div>
                 <p className="text-[8px] font-mono text-slate-800 uppercase mt-4 italic tracking-widest">Agency Preservation Rating</p>
              </div>
            </div>
          </div>
          {/* Rest of dashboard content... */}
          <SynthesisMetrics metrics={synthesis.metrics} />
          <div className="pb-32" />
        </div>
        <aside className="w-80 glass-rail p-6 hidden xl:flex flex-col border-l border-white/5 overflow-hidden shadow-2xl">
           <SignalLogs signals={synthesis.ingestionSignals} />
        </aside>
      </div>
    );
  };

  const renderBilling = () => (
    <div className="h-full flex flex-col items-center justify-center space-y-12 animate-in fade-in duration-1000 p-8 max-w-4xl mx-auto">
      <div className="text-center space-y-6">
        <h2 className="text-5xl md:text-7xl font-light italic gradient-text">Nexus Subscription</h2>
        <p className="text-slate-500 font-mono text-xs uppercase tracking-[0.4em] italic">Current Tier: {tier.replace('_', ' ')}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
        {/* Free Tier Card */}
        <div className={`glass p-10 rounded-[3rem] border ${tier === 'FREE_USER' ? 'border-sky-400/50' : 'border-white/5'} flex flex-col space-y-6 relative overflow-hidden`}>
          {tier === 'FREE_USER' && <div className="absolute top-4 right-8 text-[8px] font-mono text-sky-400 uppercase tracking-widest">Current Plan</div>}
          <h3 className="text-2xl font-bold text-white">Free User</h3>
          <ul className="space-y-4 text-sm text-slate-400 font-light">
            <li className="flex items-center gap-3"><span className="text-sky-400">🔱</span> 3 Synthesis Reports / Day</li>
            <li className="flex items-center gap-3"><span className="text-sky-400">🔱</span> Basic Causal Mapping</li>
            <li className="flex items-center gap-3"><span className="text-sky-400">🔱</span> Global Grounding Data</li>
          </ul>
          <div className="mt-auto pt-8">
            <div className="text-3xl font-mono text-white">$0 <span className="text-xs text-slate-600">/mo</span></div>
          </div>
        </div>

        {/* Pro Tier Card */}
        <div className={`glass p-10 rounded-[3rem] border ${tier === 'PRO_ARCHITECT' ? 'border-indigo-400/50' : 'border-indigo-500/20'} flex flex-col space-y-6 relative overflow-hidden oceanic-glow`}>
          {tier === 'PRO_ARCHITECT' && <div className="absolute top-4 right-8 text-[8px] font-mono text-indigo-400 uppercase tracking-widest">Current Plan</div>}
          <h3 className="text-2xl font-bold text-white gradient-text">PRO Architect</h3>
          <ul className="space-y-4 text-sm text-slate-400 font-light">
            <li className="flex items-center gap-3"><span className="text-indigo-400">💎</span> Unlimited Synthesis Reports</li>
            <li className="flex items-center gap-3"><span className="text-indigo-400">💎</span> Priority Causal Processing</li>
            <li className="flex items-center gap-3"><span className="text-indigo-400">💎</span> Multi-Century Horizon Scan</li>
            <li className="flex items-center gap-3"><span className="text-indigo-400">💎</span> Advanced Agent Councils</li>
          </ul>
          <div className="mt-auto pt-8">
            <div className="text-3xl font-mono text-white">$49 <span className="text-xs text-slate-600">/mo</span></div>
            {tier !== 'PRO_ARCHITECT' && (
              <button 
                onClick={handleSimulateCheckout}
                className="w-full mt-6 py-4 bg-indigo-600 hover:bg-indigo-500 rounded-2xl text-xs font-mono uppercase tracking-widest transition-all shadow-xl"
              >
                Upgrade to PRO
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="text-center">
        <p className="text-[10px] font-mono text-slate-800 uppercase tracking-widest leading-relaxed italic">
          Transactions secured by Nexus Vault Protocols. <br/>
          Billing managed via Lemon Squeezy / Stripe Sandbox Integration.
        </p>
      </div>
    </div>
  );

  const renderContent = () => {
    if (errorState) return (
      <div className="h-full flex flex-col items-center justify-center space-y-8 animate-in fade-in duration-1000 p-6">
        <div className="text-8xl opacity-30">🔌</div>
        <h2 className="text-4xl font-light italic text-red-400 text-center">Protocol Malfunction</h2>
        <p className="text-gray-500 font-mono text-xs uppercase tracking-widest text-center max-w-md">{errorState}</p>
        <button onClick={() => setShowInputPanel(true)} className="px-8 py-3 glass rounded-full border border-white/10 hover:border-white/30 transition-all text-[10px] font-mono uppercase tracking-[0.4em] mt-8">Re-Initialize Vector</button>
      </div>
    );

    if (viewMode === 'BILLING') return renderBilling();
    if (viewMode === 'LIVE') return <LiveInterface />;
    if (!synthesis) return null;
    
    switch (viewMode) {
      case 'DASHBOARD': return renderDashboard();
      case 'PREDICTION': return <div className="p-8 h-full overflow-y-auto custom-scrollbar"><TrendAnalytics metrics={synthesis.trendAnalysis} signalToNoise={synthesis.metrics.signalToNoiseRatio} /></div>;
      case 'INGESTION': return <div className="p-8 h-full overflow-y-auto custom-scrollbar"><IngestionMonitor signals={synthesis.ingestionSignals} /></div>;
      case 'SIMULATIONS':
        return (
          <div className="p-8 h-full overflow-y-auto custom-scrollbar space-y-16 animate-in fade-in slide-in-from-bottom-10 duration-1000 pb-24">
             <AgentCouncil agents={synthesis.internalModeling} />
             <div className="grid grid-cols-1 xl:grid-cols-2 gap-12">
               <ShadowWorlds scenarios={synthesis.shadowScenarios} />
               <PhaseSpaceEngine data={synthesis.phaseSpace} />
             </div>
          </div>
        );
      case 'AUDIT':
        return (
          <div className="p-8 h-full overflow-y-auto custom-scrollbar space-y-16 animate-in fade-in duration-1000 pb-24">
            <RiskOptionalityTable risks={synthesis.riskOptionalityTable.risks} optionality={synthesis.riskOptionalityTable.optionality} />
            <div className="glass p-12 rounded-[4rem] border border-white/5 shadow-2xl">
              <h3 className="text-2xl font-light italic gradient-text mb-8">Systemic Counterfactual Analysis</h3>
              <p className="text-xl text-slate-300 font-light leading-relaxed italic border-l-2 border-purple-500/30 pl-8">
                {synthesis.counterfactualAnalysis}
              </p>
            </div>
            <ActionRoadmap steps={synthesis.actionTimeline} />
          </div>
        );
      case 'PROBER': return <div className="p-8 h-full overflow-y-auto custom-scrollbar"><BlackBoxProber probes={synthesis.blackBoxProbes} arbitrage={synthesis.sentimentArbitrage} /></div>;
      default: return renderDashboard();
    }
  };

  return (
    <div className="flex flex-col md:flex-row h-screen w-screen overflow-hidden bg-[#010409] text-slate-200">
      <CustomCursor />
      
      {/* Sidebar - Liquid Command Rail */}
      <aside className="w-full h-14 md:h-full md:w-20 lg:w-24 xl:w-28 glass-rail flex flex-row md:flex-col items-center p-1 md:p-6 z-50 shadow-[0_40px_120px_rgba(0,0,0,0.95)] transition-all duration-700 shrink-0">
        <div className="flex items-center justify-center mb-0 md:mb-12 cursor-pointer group shrink-0" onClick={() => setShowInputPanel(true)}>
          <div className="w-10 h-10 md:w-16 md:h-16 bg-gradient-to-br from-sky-400 to-indigo-700 rounded-xl flex items-center justify-center font-bold text-white shadow-2xl group-hover:rotate-12 group-hover:scale-110 transition-all duration-1000 relative overflow-hidden flex-shrink-0">
             <div className="absolute inset-0 bg-white/10 animate-pulse" />
             <span className="text-xl md:text-4xl relative z-10 serif-italic">W</span>
          </div>
        </div>

        <nav className="flex-1 flex flex-row md:flex-col items-center justify-around md:justify-start md:space-y-4 lg:space-y-6 overflow-x-auto md:overflow-y-auto no-scrollbar px-2 md:px-0">
          <NavItem icon="💠" label="Hub" active={showInputPanel} onClick={() => setShowInputPanel(true)} />
          <NavItem icon="🔱" label="Nexus" active={!showInputPanel && viewMode === 'DASHBOARD'} onClick={() => { setShowInputPanel(false); setViewMode('DASHBOARD'); }} />
          <NavItem icon="📊" label="Wave" active={!showInputPanel && viewMode === 'PREDICTION'} onClick={() => { setShowInputPanel(false); setViewMode('PREDICTION'); }} />
          <NavItem icon="📡" label="Data" active={!showInputPanel && viewMode === 'INGESTION'} onClick={() => { setShowInputPanel(false); setViewMode('INGESTION'); }} />
          <NavItem icon="🧿" label="Sims" active={!showInputPanel && viewMode === 'SIMULATIONS'} onClick={() => { setShowInputPanel(false); setViewMode('SIMULATIONS'); }} />
          <NavItem icon="⚖️" label="Audit" active={!showInputPanel && viewMode === 'AUDIT'} onClick={() => { setShowInputPanel(false); setViewMode('AUDIT'); }} />
          <NavItem icon="🐚" label="Live" active={!showInputPanel && viewMode === 'LIVE'} onClick={() => { setShowInputPanel(false); setViewMode('LIVE'); }} />
          <NavItem icon="💳" label="Billing" active={viewMode === 'BILLING'} onClick={() => { setShowInputPanel(false); setViewMode('BILLING'); }} />
        </nav>

        <div className="hidden md:flex mt-auto pt-8 border-t border-white/5 flex-col space-y-6 items-center">
           <div className={`w-2 h-2 rounded-full ${tier === 'PRO_ARCHITECT' ? 'bg-indigo-400 shadow-[0_0_10px_#818cf8]' : 'bg-sky-400 animate-ping'}`} />
           <span className="text-[7px] font-mono text-slate-700 uppercase tracking-tighter vertical-text opacity-40">{tier}</span>
        </div>
      </aside>

      <main className="flex-1 relative flex flex-col overflow-hidden">
        {showInputPanel && (
          <div className="absolute inset-0 z-40 bg-[#010409]/98 backdrop-blur-3xl p-8 md:p-16 lg:p-24 overflow-y-auto flex flex-col items-center custom-scrollbar">
            <div className="max-w-[70rem] w-full space-y-12 md:space-y-24 animate-in fade-in zoom-in-95 duration-[2s] pb-48 text-center">
              <div className="space-y-8 md:space-y-12">
                <h1 className="text-[15vw] lg:text-[10rem] font-light tracking-tighter gradient-text leading-none select-none serif-italic">WAVE</h1>
                <p className="text-[10px] md:text-lg font-mono text-slate-600 uppercase tracking-widest opacity-40 italic leading-none">Omni-Reality Causal Engine</p>
                
                {/* Usage Badge */}
                {tier === 'FREE_USER' && (
                  <div className="inline-block px-6 py-2 glass rounded-full border border-sky-400/20 text-[10px] font-mono text-sky-400 uppercase tracking-widest">
                    Usage: {usage.dailyCount} / {FREE_DAILY_LIMIT} Daily Reports
                  </div>
                )}
              </div>

              <form onSubmit={handleAnalyze} className="space-y-12 md:space-y-20 glass p-8 md:p-24 rounded-[3rem] md:rounded-[6rem] border border-white/5 text-left shadow-[0_60px_120px_rgba(0,0,0,1)] hover:border-white/10 transition-all duration-1000 relative oceanic-glow overflow-hidden">
                <div className="absolute -top-40 -left-40 w-[60rem] h-[60rem] bg-sky-500/5 blur-[150px] pointer-events-none rounded-full" />
                <div className="space-y-10 md:space-y-16 relative z-10">
                  <div className="space-y-4 md:space-y-8">
                    <label className="text-[10px] md:text-xs font-mono text-slate-500 uppercase tracking-[0.5em] ml-10 italic">Strategic Vector Target</label>
                    <textarea 
                      value={situation} 
                      onChange={(e) => setSituation(e.target.value)} 
                      placeholder="Identify the structural shift... (e.g., US Venezuela 2026, Agentic AI rise)" 
                      className="w-full bg-white/[0.01] border border-white/5 rounded-[2rem] md:rounded-[4rem] py-8 md:py-12 px-8 md:px-16 focus:border-sky-400/50 outline-none text-xl md:text-3xl min-h-[150px] md:min-h-[250px] transition-all placeholder:text-slate-900 font-light leading-snug serif-italic shadow-inner" 
                    />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
                     <div className="space-y-4 md:space-y-6">
                       <label className="text-[10px] md:text-xs font-mono text-slate-500 uppercase tracking-[0.5em] ml-10 italic">User Persona</label>
                       <select value={persona} onChange={(e) => setPersona(e.target.value as UserPersona)} className="w-full bg-white/5 border border-white/5 rounded-[2.5rem] md:rounded-[4rem] p-6 md:p-10 outline-none text-xs md:text-sm font-mono tracking-widest appearance-none hover:border-sky-400/50 transition-all cursor-pointer shadow-inner">
                          <option value="MARKETER">MARKETER (Alerts + Viral Score)</option>
                          <option value="TRADER">TRADER (Momentum + Risk)</option>
                          <option value="RESEARCHER">RESEARCHER (Causal + Explainable)</option>
                          <option value="STRATEGIST">STRATEGIST (Omni-Synthesis)</option>
                       </select>
                     </div>
                     <div className="space-y-4 md:space-y-6">
                       <label className="text-[10px] md:text-xs font-mono text-slate-500 uppercase tracking-[0.5em] ml-10 italic">Temporal Window</label>
                       <select value={horizon} onChange={(e) => setHorizon(e.target.value)} className="w-full bg-white/5 border border-white/5 rounded-[2.5rem] md:rounded-[4rem] p-6 md:p-10 outline-none text-xs md:text-sm font-mono tracking-widest appearance-none hover:border-sky-400/50 transition-all cursor-pointer shadow-inner">
                          <option>Tactical (1-5 years)</option>
                          <option>Strategic (10-25 years)</option>
                          <option>Legacy (Multi-Century)</option>
                       </select>
                     </div>
                  </div>
                </div>

                <div className="pt-12 md:pt-24 flex flex-col items-center gap-10 md:gap-16">
                  <label className="flex items-center gap-6 cursor-pointer group">
                    <input type="checkbox" checked={termsAccepted} onChange={(e) => setTermsAccepted(e.target.checked)} className="w-6 h-6 rounded-full border-white/10 bg-black/40 text-sky-500 focus:ring-sky-500 transition-all" />
                    <span className="text-[10px] md:text-xs font-mono text-slate-500 uppercase tracking-widest group-hover:text-slate-200 transition-colors italic">Authorize Protocol V15.0 Activation</span>
                  </label>

                  <button type="submit" disabled={isAnalyzing || !termsAccepted} className="w-full group relative overflow-hidden bg-gradient-to-r from-sky-600 to-indigo-900 py-6 md:py-12 rounded-full font-bold tracking-[1em] md:tracking-[2em] uppercase shadow-[0_20px_60px_rgba(14,165,233,0.3)] hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-30">
                    <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span className="relative z-10 text-lg md:text-2xl serif-italic">{isAnalyzing ? "Processing Fabric..." : "Invoke Synthesis"}</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        <section className="flex-1 overflow-hidden relative">
          {isAnalyzing ? (
            <div className="h-full flex flex-col items-center justify-center space-y-16 animate-pulse">
              <div className="relative">
                <div className="w-[12rem] h-[12rem] md:w-[25rem] md:h-[25rem] rounded-full border-t-[6px] border-sky-400 animate-spin flex items-center justify-center shadow-[0_0_80px_rgba(14,165,233,0.3)]" />
                <div className="absolute inset-0 flex items-center justify-center text-8xl md:text-[10rem] opacity-60">🐚</div>
              </div>
              <div className="text-center space-y-8 px-8">
                <p className="text-sky-300 font-mono tracking-[1em] uppercase text-xs md:text-xl italic leading-loose text-glow-cyan">{ANALYSIS_PHASES[phaseIdx]}</p>
                <div className="flex gap-10 justify-center">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="w-2 md:w-3 bg-sky-400/50 rounded-full animate-bounce shadow-[0_0_15px_#0ea5e9]" style={{ animationDelay: `${i * 0.2}s` }} />
                  ))}
                </div>
              </div>
            </div>
          ) : !showInputPanel && synthesis && renderContent()}
        </section>

        {/* Upgrade Modal */}
        {showUpgradeModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-xl animate-in fade-in zoom-in-95 duration-500">
             <div className="max-w-xl w-full glass p-12 rounded-[3.5rem] border border-rose-500/20 text-center space-y-8 shadow-[0_0_100px_rgba(244,63,94,0.15)]">
                <div className="text-6xl">🔒</div>
                <h3 className="text-3xl font-light italic text-white gradient-text">Nexus Limit Reached</h3>
                <p className="text-slate-400 font-light leading-relaxed">
                  The Free Tier only allows <span className="text-white font-bold">{FREE_DAILY_LIMIT} reports</span> per temporal cycle. 
                  To map higher-dimensional causal links, upgrade to <span className="text-indigo-400 font-bold">PRO ARCHITECT</span>.
                </p>
                <div className="flex flex-col gap-4">
                  <button 
                    onClick={handleSimulateCheckout}
                    className="w-full py-5 bg-indigo-600 hover:bg-indigo-500 rounded-2xl text-xs font-mono uppercase tracking-[0.2em] transition-all shadow-xl font-bold"
                  >
                    Unlock PRO Architecture
                  </button>
                  <button 
                    onClick={() => setShowUpgradeModal(false)}
                    className="w-full py-4 glass border border-white/5 rounded-2xl text-[10px] font-mono uppercase tracking-widest text-slate-600 hover:text-white transition-all"
                  >
                    Return to Nexus
                  </button>
                </div>
             </div>
          </div>
        )}
      </main>
    </div>
  );
};

const NavItem = ({ icon, label, active, onClick }: { icon: string, label: string, active: boolean, onClick: () => void }) => (
  <button onClick={onClick} className={`flex items-center justify-center w-12 h-12 md:w-16 md:h-16 rounded-2xl transition-all relative group overflow-hidden shrink-0 ${active ? 'bg-sky-500/15 text-white border border-sky-500/50 shadow-2xl scale-[1.1] oceanic-glow' : 'text-slate-700 hover:text-slate-300 hover:bg-white/[0.04]'}`}>
    <span className={`text-xl md:text-3xl transition-all duration-700 ${active ? 'grayscale-0 rotate-0' : 'grayscale opacity-30 -rotate-12 group-hover:rotate-0 group-hover:opacity-100 group-hover:grayscale-0'}`}>{icon}</span>
    <div className={`absolute bottom-1 text-[8px] font-mono uppercase tracking-tighter opacity-0 group-hover:opacity-100 transition-opacity ${active ? 'opacity-100 text-sky-400' : ''}`}>{label}</div>
  </button>
);

export default App;
