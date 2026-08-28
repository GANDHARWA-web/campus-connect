
import React, { useState } from 'react';

const HostelTransport: React.FC = () => {
  const [activeTab, setActiveTab] = useState('hostel');

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
      {/* Sub-Nav */}
      <div className="flex bg-slate-900/40 p-1.5 rounded-2xl border border-slate-800 w-fit gap-2">
        {['hostel', 'mess', 'transport'].map(t => (
          <button 
            key={t}
            onClick={() => setActiveTab(t)} 
            className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === t ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
          >
            {t}
          </button>
        ))}
      </div>

      {activeTab === 'hostel' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in">
          <div className="lg:col-span-2 bg-slate-900/40 p-10 rounded-[2.5rem] border border-slate-800 relative overflow-hidden">
             <div className="relative z-10">
               <div className="inline-block px-4 py-1.5 bg-indigo-500/20 rounded-full border border-indigo-500/30 text-indigo-400 text-[10px] font-black uppercase tracking-widest mb-6">Residential Node</div>
               <h2 className="text-3xl font-black text-white mb-4">Block Alpha - Room 302B</h2>
               <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10">
                  <div className="text-center">
                    <p className="text-xs font-black text-white">4th Floor</p>
                    <p className="text-[9px] text-slate-600 font-black uppercase">Level</p>
                  </div>
                  <div className="text-center border-l border-slate-800 pl-4">
                    <p className="text-xs font-black text-emerald-400">Operational</p>
                    <p className="text-[9px] text-slate-600 font-black uppercase">AC Status</p>
                  </div>
                  <div className="text-center border-l border-slate-800 pl-4">
                    <p className="text-xs font-black text-white">100 Mbps</p>
                    <p className="text-[9px] text-slate-600 font-black uppercase">Sync Speed</p>
                  </div>
                  <div className="text-center border-l border-slate-800 pl-4">
                    <p className="text-xs font-black text-amber-400">Verified</p>
                    <p className="text-[9px] text-slate-600 font-black uppercase">Compliance</p>
                  </div>
               </div>
               <div className="mt-12 flex space-x-4">
                  <button className="px-8 py-3 bg-slate-800 text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-700 transition-all" onClick={() => alert('Outpass request submitted.')}>Apply Outpass</button>
                  <button className="px-8 py-3 bg-indigo-600 text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-indigo-500 transition-all" onClick={() => alert('Cleaning crew dispatched to Block Alpha.')}>Request Cleaning</button>
               </div>
             </div>
             <i className="fas fa-hotel absolute -bottom-10 -right-10 text-[15rem] text-indigo-500/5 rotate-12"></i>
          </div>
          <div className="bg-slate-900/40 p-8 rounded-[2.5rem] border border-slate-800">
             <h4 className="text-xs font-black text-slate-500 uppercase tracking-widest mb-6 text-center">Roommates Hub</h4>
             <div className="space-y-4">
               {['Rohan Verma', 'Siddharth M.'].map(name => (
                 <div key={name} className="flex items-center space-x-4 p-4 bg-slate-800/30 rounded-2xl border border-slate-800">
                    <div className="w-10 h-10 bg-indigo-500/10 rounded-xl flex items-center justify-center text-indigo-400 font-black">{name[0]}</div>
                    <span className="font-bold text-white text-sm">{name}</span>
                 </div>
               ))}
             </div>
          </div>
        </div>
      )}

      {activeTab === 'mess' && (
        <div className="bg-slate-900/40 p-8 rounded-[2.5rem] border border-slate-800 animate-in fade-in">
          <div className="flex justify-between items-center mb-10">
            <h3 className="text-xl font-black text-white uppercase tracking-widest">Mess Insight - Today's Cycle</h3>
            <button className="px-6 py-2 bg-indigo-600 text-white rounded-xl font-black text-[9px] uppercase tracking-widest" onClick={() => alert('Loading specific nutritional data...')}>Full Menu</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {['Breakfast', 'Lunch', 'Snacks', 'Dinner'].map(meal => (
              <div key={meal} className="p-6 bg-slate-800/30 rounded-[2rem] border border-slate-800 flex flex-col items-center text-center group hover:border-indigo-500 transition-all cursor-pointer">
                <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-indigo-400 mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                  <i className={`fas ${meal === 'Breakfast' ? 'fa-egg' : meal === 'Lunch' ? 'fa-bowl-rice' : meal === 'Snacks' ? 'fa-mug-hot' : 'fa-plate-wheat'} text-2xl`}></i>
                </div>
                <h4 className="text-lg font-black text-white mb-2 uppercase tracking-tight">{meal}</h4>
                <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Balanced Nutrients</p>
                <div className="mt-4 pt-4 border-t border-slate-800 w-full text-xs font-medium text-slate-400">
                   {meal === 'Breakfast' ? 'Poha & Jalebi' : meal === 'Lunch' ? 'Thali Special' : 'Sandwich & Coffee'}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'transport' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in fade-in">
          <div className="bg-slate-900/40 p-10 rounded-[2.5rem] border border-slate-800">
             <div className="flex justify-between items-center mb-8">
               <h3 className="text-xl font-black text-white uppercase tracking-widest">Global Transport Net</h3>
               <span className="px-4 py-1.5 bg-emerald-500 text-white text-[9px] font-black rounded-full uppercase tracking-widest animate-pulse">Live</span>
             </div>
             <div className="space-y-6">
                {[
                  { route: 'City Center Link', bus: 'Bus #12', time: '08:45 AM' },
                  { route: 'East Sector Link', bus: 'Bus #04', time: '09:15 AM' }
                ].map(r => (
                  <div key={r.route} className="p-6 bg-slate-800/40 rounded-3xl border border-slate-800 flex justify-between items-center group hover:bg-slate-800 transition-all cursor-pointer">
                     <div>
                        <h4 className="text-lg font-black text-white group-hover:text-indigo-400 transition-colors">{r.route}</h4>
                        <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">{r.bus}</p>
                     </div>
                     <div className="text-right">
                        <p className="text-xl font-black text-white">{r.time}</p>
                        <p className="text-[9px] text-slate-600 font-black uppercase">Est. Arrival</p>
                     </div>
                  </div>
                ))}
             </div>
          </div>
          <div className="flex flex-col gap-6">
            <button className="flex-1 bg-indigo-600 rounded-[2.5rem] p-10 flex flex-col items-center justify-center text-white shadow-2xl shadow-indigo-600/30 hover:bg-indigo-500 hover:scale-[1.02] transition-all group" onClick={() => alert('Initializing Pass Renewal Gateway...')}>
               <i className="fas fa-id-card-clip text-5xl mb-6"></i>
               <h4 className="text-2xl font-black uppercase tracking-tight">Digital Pass</h4>
               <p className="text-[10px] font-black uppercase tracking-widest mt-2 opacity-60">RENEW OR VIEW PASS</p>
            </button>
            <button className="flex-1 bg-slate-900/40 rounded-[2.5rem] p-10 flex flex-col items-center justify-center text-white border border-slate-800 hover:border-indigo-500 transition-all group" onClick={() => alert('Accessing Network Topology Maps...')}>
               <i className="fas fa-route text-5xl mb-6 text-slate-700 group-hover:text-indigo-400 transition-colors"></i>
               <h4 className="text-2xl font-black uppercase tracking-tight">Full Network Map</h4>
               <p className="text-[10px] font-black uppercase tracking-widest mt-2 opacity-40">INTERACTIVE TOPOLOGY</p>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default HostelTransport;
