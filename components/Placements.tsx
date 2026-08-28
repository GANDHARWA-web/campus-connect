
import React, { useState } from 'react';
import { MOCK_PLACEMENTS } from '../constants';

const Placements: React.FC = () => {
  const [activeTab, setActiveTab] = useState('drives');

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4">
      <div className="flex bg-slate-900/40 p-1.5 rounded-2xl border border-slate-800 w-fit gap-2">
        {['drives', 'interviews', 'notifications'].map(t => (
          <button 
            key={t}
            onClick={() => setActiveTab(t)} 
            className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === t ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
          >
            {t}
          </button>
        ))}
      </div>

      {activeTab === 'drives' && (
        <div className="space-y-10 animate-in fade-in">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 bg-slate-900/40 p-10 rounded-[3rem] border border-slate-800 shadow-2xl relative overflow-hidden">
            <div className="relative z-10">
              <div className="inline-block px-4 py-1.5 bg-indigo-500/20 rounded-full border border-indigo-500/30 text-indigo-400 text-[10px] font-black uppercase tracking-widest mb-6">Career Launchpad</div>
              <h2 className="text-4xl font-black text-white mb-4 leading-tight">Elevate Your <span className="text-indigo-500">Professional Node</span></h2>
              <p className="text-slate-400 text-lg font-medium">Track ongoing recruitment drives, register for interviews, and manage your portfolio.</p>
            </div>
            <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/5 rounded-full blur-[100px]"></div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {MOCK_PLACEMENTS.map(drive => (
              <div key={drive.id} className="bg-slate-900/40 backdrop-blur-md rounded-[2rem] border border-slate-800 p-8 flex flex-col md:flex-row items-center justify-between gap-8 group hover:bg-slate-800/60 transition-all">
                <div className="flex items-center space-x-8 w-full md:w-auto">
                   <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10 group-hover:scale-110 transition-transform">
                      <span className="text-2xl font-black text-white">{drive.company[0]}</span>
                   </div>
                   <div>
                      <h3 className="text-2xl font-black text-white group-hover:text-indigo-400 transition-colors">{drive.company}</h3>
                      <div className="flex items-center space-x-4 mt-2">
                         <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{drive.role}</span>
                         <span className="text-xs font-black text-emerald-400 uppercase tracking-widest">{drive.package}</span>
                      </div>
                   </div>
                </div>
                <button className={`px-10 py-4 rounded-2xl font-black text-xs uppercase tracking-[0.2em] transition-all shadow-xl ${drive.status === 'Applied' ? 'bg-slate-800 text-slate-500 cursor-not-allowed' : 'bg-indigo-600 text-white hover:bg-indigo-700'}`} onClick={() => drive.status !== 'Applied' && alert('Placement Registration Transmitted to Corporate Relations Office.')}>
                  {drive.status === 'Applied' ? 'Registered' : 'Apply Now'}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'interviews' && (
        <div className="bg-slate-900/40 p-10 rounded-[2.5rem] border border-slate-800 animate-in fade-in">
           <h3 className="text-xl font-black text-white mb-10 uppercase tracking-widest">Upcoming Synchronizations (Interviews)</h3>
           <div className="space-y-6">
              {[
                { company: 'Google', type: 'Technical Round 2', time: '14:00 PM, June 18' },
                { company: 'Microsoft', type: 'HR Assessment', time: '10:30 AM, June 22' }
              ].map(int => (
                <div key={int.company} className="p-8 bg-slate-800/40 rounded-[2rem] border border-slate-800 flex justify-between items-center group hover:border-indigo-500 transition-all">
                   <div className="flex items-center space-x-6">
                      <div className="w-14 h-14 bg-indigo-600 text-white rounded-2xl flex items-center justify-center shadow-lg"><i className="fas fa-video"></i></div>
                      <div>
                         <h4 className="text-2xl font-black text-white">{int.company}</h4>
                         <p className="text-sm text-slate-500 font-bold uppercase tracking-widest">{int.type}</p>
                      </div>
                   </div>
                   <div className="text-right">
                      <p className="text-xl font-black text-indigo-400 uppercase">{int.time}</p>
                      <button className="mt-2 px-6 py-2 bg-slate-800 text-slate-300 rounded-xl font-black text-[9px] uppercase tracking-widest hover:bg-white hover:text-black transition-all" onClick={() => alert('Launching Secure Interview Environment...')}>Launch Terminal</button>
                   </div>
                </div>
              ))}
           </div>
        </div>
      )}
    </div>
  );
};

export default Placements;
