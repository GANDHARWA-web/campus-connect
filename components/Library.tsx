
import React, { useState } from 'react';
import { MOCK_LIBRARY } from '../constants';

const Library: React.FC = () => {
  const [activeTab, setActiveTab] = useState('search');

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
      {/* Sub-Nav */}
      <div className="flex bg-slate-900/40 p-1.5 rounded-2xl border border-slate-800 w-fit gap-2">
        {['search', 'status', 'digital'].map(t => (
          <button 
            key={t}
            onClick={() => setActiveTab(t)} 
            className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === t ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
          >
            {t}
          </button>
        ))}
      </div>

      {activeTab === 'search' && (
        <div className="space-y-10 animate-in fade-in">
          <div className="bg-slate-900/40 p-8 rounded-[2.5rem] border border-slate-800">
            <h3 className="text-xl font-black text-white mb-6 uppercase tracking-widest">Global Catalog Search</h3>
            <div className="flex gap-4">
              <input className="flex-1 bg-slate-800/50 border border-slate-700 rounded-xl px-6 py-4 text-white font-bold outline-none focus:border-indigo-500" placeholder="Title, Author, or ISBN..." />
              <button className="bg-indigo-600 px-10 rounded-xl font-black text-white uppercase tracking-widest text-[10px]" onClick={() => alert('Scanning Central Database...')}>Search</button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-8 bg-slate-900/40 rounded-[2rem] border border-slate-800">
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Active Loans</p>
              <h4 className="text-4xl font-black text-white">03</h4>
            </div>
            <div className="p-8 bg-slate-900/40 rounded-[2rem] border border-slate-800">
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Accrued Fines</p>
              <h4 className="text-4xl font-black text-rose-400">₹45.00</h4>
            </div>
            <button className="lg:col-span-2 p-8 bg-indigo-600 rounded-[2rem] text-white flex items-center justify-between group shadow-2xl shadow-indigo-600/20" onClick={() => alert('Accessing Digital ID Token...')}>
              <div>
                <h4 className="text-2xl font-black uppercase tracking-tight">Library ID</h4>
                <p className="text-[10px] font-black uppercase opacity-60">Digital Circulation Token</p>
              </div>
              <i className="fas fa-qrcode text-5xl group-hover:scale-110 transition-transform"></i>
            </button>
          </div>
        </div>
      )}

      {activeTab === 'status' && (
        <div className="bg-slate-900/40 backdrop-blur-md rounded-[2.5rem] border border-slate-800 overflow-hidden animate-in fade-in">
          <div className="p-8 border-b border-slate-800">
            <h3 className="text-lg font-black text-white uppercase tracking-widest">Circulation Status</h3>
          </div>
          <div className="p-8 space-y-4">
            {MOCK_LIBRARY.map(book => (
              <div key={book.id} className="p-6 bg-slate-800/30 rounded-2xl border border-slate-700/50 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:border-indigo-500 transition-all">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center text-indigo-500 font-bold">B{book.id}</div>
                  <div>
                    <h4 className="font-black text-white">{book.title}</h4>
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{book.author}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-6">
                  {book.status === 'Issued' ? (
                    <div className="text-right">
                      <p className="text-[10px] text-rose-400 font-black uppercase tracking-widest mb-1">Due Date</p>
                      <p className="text-xs font-bold text-white">{book.dueDate}</p>
                    </div>
                  ) : (
                    <span className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-[9px] font-black uppercase rounded-lg">Available</span>
                  )}
                  <button className="text-indigo-400 hover:text-white transition-colors" onClick={() => alert('Renewal Request Sent')}>
                    <i className="fas fa-rotate text-lg"></i>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'digital' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in">
           {[
             { name: 'IEEE Xplore', desc: 'Direct access to engineering journals.', link: 'https://ieeexplore.ieee.org' },
             { name: 'ScienceDirect', desc: 'Elsevier academic publications.', link: '#' },
             { name: 'NPTEL Vault', desc: 'Cloud storage for video lectures.', link: '#' }
           ].map(lib => (
             <div key={lib.name} className="bg-slate-900/40 p-8 rounded-[2rem] border border-slate-800 group hover:border-indigo-500 transition-all flex flex-col">
                <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mb-6 border border-white/10 group-hover:scale-110 transition-transform">
                  <i className="fas fa-cloud-arrow-down text-3xl text-indigo-400"></i>
                </div>
                <h3 className="text-xl font-black text-white mb-2 uppercase tracking-tight">{lib.name}</h3>
                <p className="text-xs text-slate-500 font-medium mb-8 flex-1">{lib.desc}</p>
                <button className="w-full py-4 bg-slate-800 hover:bg-indigo-600 text-slate-300 hover:text-white rounded-xl font-black text-[10px] uppercase tracking-widest transition-all" onClick={() => window.open(lib.link, '_blank')}>OPEN REPOSITORY</button>
             </div>
           ))}
        </div>
      )}
    </div>
  );
};

export default Library;
