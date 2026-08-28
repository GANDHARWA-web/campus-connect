
import React, { useState } from 'react';

const SupportCenter: React.FC = () => {
  const [activeMode, setActiveMode] = useState<'help' | 'maintenance' | 'feedback'>('help');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
      <div className="flex bg-slate-900/40 p-1.5 rounded-2xl border border-slate-800 w-fit gap-2">
        {['help', 'maintenance', 'feedback'].map(m => (
          <button 
            key={m}
            onClick={() => setActiveMode(m as any)} 
            className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeMode === m ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
          >
            {m === 'help' ? 'Help Desk' : m}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          {submitted ? (
            <div className="bg-emerald-500/10 border border-emerald-500/20 p-20 rounded-[3rem] flex flex-col items-center justify-center text-center animate-in zoom-in">
              <div className="w-24 h-24 bg-emerald-500 rounded-full flex items-center justify-center text-white text-4xl shadow-2xl shadow-emerald-500/30 mb-8">
                <i className="fas fa-check"></i>
              </div>
              <h3 className="text-3xl font-black text-white uppercase tracking-tight">Request Synchronized</h3>
              <p className="text-emerald-500/60 font-bold text-lg mt-2 uppercase tracking-widest">TICKET ID: #CC-NODE-88192</p>
            </div>
          ) : (
            <div className="bg-slate-900/40 backdrop-blur-md p-10 rounded-[3rem] border border-slate-800">
               <h3 className="text-2xl font-black text-white mb-10 uppercase tracking-widest">
                {activeMode === 'help' ? 'Direct Help Desk Support' : activeMode === 'maintenance' ? 'Facility Repair Interface' : 'Campus Feedback Engine'}
               </h3>
               <form onSubmit={handleSubmit} className="space-y-6">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Subject Node</label>
                      <input required className="w-full bg-slate-800/50 border border-slate-700 rounded-2xl p-5 text-sm font-bold text-white outline-none focus:border-indigo-500 transition-colors" placeholder="e.g. Hoste WiFi, Library Access..." />
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Priority Metric</label>
                      <select className="w-full bg-slate-800/50 border border-slate-700 rounded-2xl p-5 text-sm font-bold text-white outline-none focus:border-indigo-500 transition-colors">
                        <option>Operational - Low</option>
                        <option>Impactful - Medium</option>
                        <option>Critical - High</option>
                        <option>Emergency - Priority Alpha</option>
                      </select>
                    </div>
                 </div>
                 <div className="space-y-3">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Detailed Logs / Description</label>
                    <textarea rows={5} required className="w-full bg-slate-800/50 border border-slate-700 rounded-2xl p-5 text-sm font-bold text-white outline-none focus:border-indigo-500 transition-colors resize-none" placeholder="Provide raw data for your request..." />
                 </div>
                 <button type="submit" className="w-full bg-indigo-600 text-white py-6 rounded-[2rem] font-black text-xs uppercase tracking-[0.3em] shadow-2xl shadow-indigo-600/20 hover:bg-indigo-500 transition-all active:scale-95">
                    TRANSMIT TICKET
                 </button>
               </form>
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="p-10 bg-slate-900/40 rounded-[3rem] border border-slate-800">
             <h4 className="text-xs font-black text-white uppercase tracking-widest mb-8 text-center">Active Syncs</h4>
             <div className="space-y-4">
               {[1, 2].map(i => (
                 <div key={i} className="p-6 bg-slate-800/30 rounded-2xl border border-slate-800 flex justify-between items-center group hover:border-indigo-500 transition-all cursor-pointer">
                    <div>
                      <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-1">NODE-#00{i}</p>
                      <p className="text-xs font-bold text-white uppercase">{i === 1 ? 'WiFi Latency' : 'Mess Hygiene'}</p>
                    </div>
                    <span className="px-3 py-1 bg-indigo-500/10 text-indigo-400 text-[8px] font-black uppercase rounded border border-indigo-500/20">Synced</span>
                 </div>
               ))}
             </div>
          </div>
          <div className="p-10 bg-indigo-600/10 rounded-[3rem] border border-indigo-500/20 text-center">
             <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4">Direct Audio Support</p>
             <p className="text-2xl font-black text-white tracking-tighter">+91 1800-CAMPUS-LIFE</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SupportCenter;
