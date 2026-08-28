
import React from 'react';

const DigitalVault: React.FC = () => {
  const documents = [
    { name: 'Semester 1 Mark Memo', type: 'Academic', date: 'Jan 2024', icon: 'fa-file-contract' },
    { name: 'Fee Receipt - Sem End 2024', type: 'Financial', date: 'May 2024', icon: 'fa-receipt' },
    { name: 'Bonafide Certificate', type: 'Governance', date: 'Active Status', icon: 'fa-stamp' },
    { name: 'Hall Ticket - Final Assessment', type: 'Exam', date: 'June 2024', icon: 'fa-ticket' },
    { name: 'Library Clearance NoC', type: 'Clearance', date: 'Issued', icon: 'fa-circle-check' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
      <div className="bg-indigo-600/10 border border-indigo-500/20 p-10 rounded-[3rem] flex flex-col md:flex-row items-center justify-between gap-10">
        <div className="max-w-xl">
          <h2 className="text-3xl font-black text-white uppercase tracking-tight mb-4">Secure Identity Vault</h2>
          <p className="text-slate-500 font-bold text-lg leading-relaxed">Access and synchronize your high-priority academic and legal records. All files are encrypted and digitally signed.</p>
        </div>
        <div className="w-32 h-32 bg-indigo-600 rounded-[2.5rem] flex items-center justify-center text-white text-5xl shadow-2xl shadow-indigo-600/30">
          <i className="fas fa-file-shield"></i>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {documents.map((doc, idx) => (
          <div key={idx} className="bg-slate-900/40 backdrop-blur-md p-10 rounded-[2.5rem] border border-slate-800 group hover:border-indigo-500/40 transition-all flex flex-col justify-between h-[300px]">
            <div>
               <div className="flex justify-between items-start mb-8">
                 <div className="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-inner">
                    <i className={`fas ${doc.icon} text-2xl`}></i>
                 </div>
                 <span className="px-4 py-1.5 bg-slate-800 text-slate-500 text-[10px] font-black uppercase rounded-xl border border-slate-700">{doc.type}</span>
               </div>
               <h3 className="text-xl font-black text-white mb-2 leading-tight group-hover:text-indigo-400 transition-colors uppercase tracking-tight">{doc.name}</h3>
               <p className="text-[11px] text-slate-500 font-bold uppercase tracking-widest">Sync Timestamp: {doc.date}</p>
            </div>
            
            <button 
              onClick={() => alert(`Synchronizing file: ${doc.name}. Encrypting local cache...`)}
              className="w-full flex items-center justify-center space-x-3 py-5 bg-slate-800/50 hover:bg-emerald-600 text-slate-400 hover:text-white font-black text-[11px] uppercase tracking-widest rounded-2xl transition-all border border-slate-700 hover:border-emerald-500 shadow-lg"
            >
              <i className="fas fa-download"></i>
              <span>Download PDF</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DigitalVault;
