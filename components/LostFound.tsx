
import React, { useState } from 'react';
import { LostItem, User, UserRole } from '../types';
import { StorageService } from '../services/storageService';
import Modal from './Modal';

interface LostFoundProps {
  user: User;
  items: LostItem[];
  onItemAdded: () => void;
}

const LostFound: React.FC<LostFoundProps> = ({ user, items, onItemAdded }) => {
  const [isReporting, setIsReporting] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newLoc, setNewLoc] = useState('');
  const [newContact, setNewContact] = useState('');
  const [newStatus, setNewStatus] = useState<'Lost' | 'Found'>('Lost');

  const handleReport = (e: React.FormEvent) => {
    e.preventDefault();
    alert("SYSTEM: Initializing asset synchronization. Adding tracepoint to the global directory...");
    
    const newItem: LostItem = {
      id: Date.now().toString(),
      title: newTitle,
      description: newDesc,
      location: newLoc,
      date: new Date().toISOString().split('T')[0],
      contact: newContact,
      status: newStatus,
      authorId: user.id
    };
    StorageService.saveLostItem(newItem);
    onItemAdded();
    setIsReporting(false);
    setNewTitle(''); setNewDesc(''); setNewLoc(''); setNewContact('');
    alert("SUCCESS: Asset report has been synchronized with the campus trace net.");
  };

  const handleDelete = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    const confirmMsg = user.role === UserRole.PRINCIPAL 
      ? 'ADMIN OVERRIDE: Permanently purge this asset report from the trace net?' 
      : 'ACTION: Delete your asset report?';
      
    if (window.confirm(confirmMsg)) {
      StorageService.deleteLostItem(id);
      onItemAdded();
      alert("SUCCESS: Asset node has been purged.");
    }
  };

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 bg-slate-900/40 p-12 rounded-[3.5rem] border border-slate-800">
        <div>
          <h2 className="text-4xl font-black text-white tracking-tighter uppercase">Asset<span className="text-indigo-500">Trace</span></h2>
          <p className="text-slate-500 font-bold text-lg mt-1">Global campus directory for lost and discovered asset nodes.</p>
        </div>
        <button 
          onClick={() => {
            alert("MODULE INFO: Accessing the report terminal. Use this to log a lost or found item in the collegiate cluster.");
            setIsReporting(true);
          }} 
          className="bg-indigo-600 text-white px-12 py-5 rounded-[2rem] font-black text-xs uppercase tracking-[0.2em] shadow-2xl shadow-indigo-600/20 hover:bg-indigo-700 hover:scale-105 transition-all flex items-center justify-center space-x-4 active:scale-95"
        >
          <i className="fas fa-plus"></i>
          <span>Report New Asset</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {items.map((item) => (
          <div key={item.id} className="bg-slate-900/60 backdrop-blur-xl rounded-[3rem] border border-slate-800 p-12 hover:bg-slate-800/80 transition-all group relative overflow-hidden shadow-3xl">
            {/* Principal or Author can delete */}
            {(item.authorId === user.id || user.role === UserRole.PRINCIPAL) && (
              <button 
                onClick={(e) => handleDelete(e, item.id)}
                className="absolute top-6 right-6 w-14 h-14 rounded-[1.5rem] bg-red-500/10 text-red-500 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center hover:bg-red-500 hover:text-white border border-red-500/20 z-20 shadow-2xl"
              >
                <i className="fas fa-trash-can text-xl"></i>
              </button>
            )}

            <div className="flex items-start justify-between mb-10">
              <div className="flex items-center space-x-6">
                <div className={`w-20 h-20 rounded-[2rem] flex items-center justify-center text-white shadow-2xl shadow-inner transition-transform group-hover:rotate-6 ${item.status === 'Lost' ? 'bg-rose-500/80' : 'bg-emerald-500/80'}`}>
                  <i className={`fas ${item.status === 'Lost' ? 'fa-search' : 'fa-check-double'} text-3xl`}></i>
                </div>
                <div>
                  <h3 className="font-black text-white text-2xl tracking-tight uppercase leading-none">{item.title}</h3>
                  <span className={`text-[10px] font-black uppercase tracking-[0.3em] px-5 py-2 rounded-xl mt-3 inline-block shadow-sm ${item.status === 'Lost' ? 'bg-rose-500/10 text-rose-500 border border-rose-500/20' : 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20'}`}>{item.status} Node</span>
                </div>
              </div>
              <span className="text-[10px] text-slate-500 font-black uppercase tracking-[0.3em] opacity-60">{item.date}</span>
            </div>
            
            <p className="text-slate-400 font-medium text-lg mb-10 leading-relaxed bg-slate-900/50 p-8 rounded-[2rem] border border-slate-800 shadow-inner group-hover:text-white transition-colors">"{item.description}"</p>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-slate-900/60 p-6 rounded-3xl border border-slate-800/50 group-hover:border-indigo-500/30 transition-colors">
                <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-2">Tracepoint</p>
                <div className="flex items-center text-white font-bold text-sm truncate"><i className="fas fa-map-marker-alt mr-3 text-indigo-500"></i>{item.location}</div>
              </div>
              <div className="bg-slate-900/60 p-6 rounded-3xl border border-slate-800/50 group-hover:border-indigo-500/30 transition-colors">
                <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-2">Sync ID</p>
                <div className="flex items-center text-white font-bold text-sm truncate"><i className="fas fa-id-card mr-3 text-indigo-500"></i>{item.contact}</div>
              </div>
            </div>
            <i className="fas fa-box-open absolute -bottom-12 -right-12 text-[15rem] text-indigo-500/5 rotate-12 group-hover:rotate-0 transition-all duration-1000"></i>
          </div>
        ))}
      </div>

      <Modal isOpen={isReporting} onClose={() => setIsReporting(false)} title="Asset Trace Setup">
        <form onSubmit={handleReport} className="space-y-8">
          <div className="grid grid-cols-2 gap-4 p-2 bg-slate-100 rounded-[2rem] border border-slate-200">
            <button type="button" onClick={() => setNewStatus('Lost')} className={`py-4 rounded-[1.5rem] font-black text-xs uppercase tracking-widest transition-all ${newStatus === 'Lost' ? 'bg-rose-500 text-white shadow-xl' : 'text-slate-500'}`}>Lost State</button>
            <button type="button" onClick={() => setNewStatus('Found')} className={`py-4 rounded-[1.5rem] font-black text-xs uppercase tracking-widest transition-all ${newStatus === 'Found' ? 'bg-emerald-500 text-white shadow-xl' : 'text-slate-500'}`}>Found State</button>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Asset Node Identity</label>
            <input required value={newTitle} onChange={(e) => setNewTitle(e.target.value)} className="w-full bg-slate-50 border-slate-200 rounded-3xl px-8 py-5 text-slate-900 font-black outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 shadow-inner" placeholder="e.g. Blue Dell Laptop 14-inch" />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Asset Signature (Description)</label>
            <textarea required rows={4} value={newDesc} onChange={(e) => setNewDesc(e.target.value)} className="w-full bg-slate-50 border-slate-200 rounded-3xl px-8 py-6 text-slate-900 font-black outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 resize-none shadow-inner" placeholder="Describe unique identifiers..." />
          </div>
          <div className="grid grid-cols-2 gap-6">
             <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Location Node</label>
                <input required value={newLoc} onChange={(e) => setNewLoc(e.target.value)} className="w-full bg-slate-50 border-slate-200 rounded-3xl px-8 py-5 text-slate-900 font-black outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 shadow-inner" placeholder="e.g. Block C Canteen" />
             </div>
             <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Contact Sync</label>
                <input required value={newContact} onChange={(e) => setNewContact(e.target.value)} className="w-full bg-slate-50 border-slate-200 rounded-3xl px-8 py-5 text-slate-900 font-black outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 shadow-inner" placeholder="Email or Ext No." />
             </div>
          </div>
          <button type="submit" className="w-full bg-indigo-600 text-white py-6 rounded-[2rem] font-black text-xs uppercase tracking-[0.3em] shadow-2xl shadow-indigo-600/30 hover:bg-indigo-700 transition-all active:scale-95">Initialize Trace Point</button>
        </form>
      </Modal>
    </div>
  );
};

export default LostFound;
