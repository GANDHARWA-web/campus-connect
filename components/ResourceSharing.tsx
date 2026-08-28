
import React, { useState } from 'react';
import { Resource, Department, Course, User, UserRole } from '../types';
import { StorageService } from '../services/storageService';
import Modal from './Modal';

interface ResourceSharingProps {
  user: User;
  resources: Resource[];
  onResourceAdded: () => void;
}

const ResourceSharing: React.FC<ResourceSharingProps> = ({ user, resources, onResourceAdded }) => {
  const [isUploading, setIsUploading] = useState(false);
  const [resTitle, setResTitle] = useState('');
  const [resSubject, setResSubject] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile) {
      alert("ERROR: No file node selected for synchronization.");
      return;
    }
    
    alert("SYSTEM: Compiling academic material and synchronizing with the Knowledge Cloud.");
    
    const newRes: Resource = {
      id: Date.now().toString(),
      title: resTitle,
      subject: resSubject,
      department: user.department || Department.CSE,
      course: user.course || Course.BTECH,
      link: URL.createObjectURL(selectedFile),
      uploader: user.name,
      uploaderId: user.id,
      date: new Date().toISOString().split('T')[0]
    };
    StorageService.saveResource(newRes);
    onResourceAdded();
    setIsUploading(false);
    setResTitle(''); 
    setResSubject('');
    setSelectedFile(null);
    alert("SUCCESS: Knowledge node synchronized. File is now available in the repository.");
  };

  const handleDelete = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    const confirmMsg = user.role === UserRole.PRINCIPAL 
      ? 'ADMIN OVERRIDE: Permanently erase this resource from the cluster?' 
      : 'ERASE: Remove your academic upload from the repository?';
      
    if (window.confirm(confirmMsg)) {
      StorageService.deleteResource(id);
      onResourceAdded();
      alert("SUCCESS: Resource has been purged from the campus nodes.");
    }
  };

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 bg-slate-900/40 p-10 rounded-[3rem] border border-slate-800">
        <div>
          <h2 className="text-4xl font-black text-white tracking-tighter uppercase">Knowledge<span className="text-indigo-500">Cloud</span></h2>
          <p className="text-slate-500 font-bold text-lg mt-1">Synchronized academic repository for verified material.</p>
        </div>
        <button 
          onClick={() => {
            alert("MODULE INFO: Accessing the knowledge upload terminal. You can synchronize PDFs, notes, and research nodes here.");
            setIsUploading(true);
          }} 
          className="bg-indigo-600 text-white px-12 py-5 rounded-[2rem] font-black shadow-2xl shadow-indigo-600/20 hover:bg-indigo-700 hover:scale-105 transition-all flex items-center space-x-4 active:scale-95"
        >
          <i className="fas fa-cloud-arrow-up"></i>
          <span className="text-xs uppercase tracking-[0.2em]">Sync New Resource</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {resources.map((resource) => (
          <div key={resource.id} className="bg-slate-900/60 backdrop-blur-xl rounded-[3rem] border border-slate-800 p-10 hover:bg-slate-800/80 transition-all shadow-3xl group relative overflow-hidden flex flex-col justify-between h-[450px]">
            {/* Owner or Admin can delete */}
            {(resource.uploaderId === user.id || user.role === UserRole.PRINCIPAL) && (
              <button 
                onClick={(e) => handleDelete(e, resource.id)}
                className="absolute top-6 right-6 w-12 h-12 rounded-2xl bg-red-500/10 text-red-500 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center hover:bg-red-500 hover:text-white border border-red-500/20 z-20 shadow-xl"
                title="Purge Node"
              >
                <i className="fas fa-trash-can text-lg"></i>
              </button>
            )}

            <div>
              <div className="w-20 h-20 bg-rose-600/10 text-rose-500 rounded-3xl flex items-center justify-center text-4xl mb-10 border border-rose-500/20 group-hover:bg-rose-600 group-hover:text-white transition-all duration-500 shadow-inner">
                <i className="fas fa-file-pdf"></i>
              </div>
              <h3 className="font-black text-white text-2xl mb-4 line-clamp-2 leading-tight uppercase tracking-tight group-hover:text-indigo-400 transition-colors">{resource.title}</h3>
              <p className="text-[11px] font-black text-slate-500 uppercase tracking-[0.3em] mb-8">{resource.subject}</p>
              <div className="flex items-center space-x-4 p-4 bg-slate-900/40 rounded-2xl border border-slate-800/50">
                <div className="w-10 h-10 bg-indigo-500/10 rounded-xl flex items-center justify-center text-indigo-400 font-black">{resource.uploader[0]}</div>
                <div className="min-w-0">
                  <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Publisher Node</p>
                  <p className="text-sm font-bold text-white truncate">{resource.uploader}</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center justify-between mt-auto pt-8 border-t border-slate-800">
              <span className="text-[10px] text-slate-600 uppercase font-black tracking-widest">{resource.date}</span>
              <button 
                onClick={() => { 
                  alert(`MODULE INFO: Fetching academic data for "${resource.title}" from the campus brain. Initializing download...`); 
                  window.open(resource.link, '_blank'); 
                }}
                className="text-white font-black text-[10px] uppercase tracking-[0.3em] flex items-center space-x-3 bg-indigo-600/10 px-6 py-3 rounded-2xl border border-indigo-500/20 hover:bg-indigo-600 transition-all"
              >
                <i className="fas fa-download"></i>
                <span>Fetch</span>
              </button>
            </div>
            <i className="fas fa-book absolute -bottom-10 -left-10 text-[12rem] text-indigo-500/5 -rotate-12 group-hover:rotate-0 transition-transform duration-1000"></i>
          </div>
        ))}
      </div>

      <Modal isOpen={isUploading} onClose={() => setIsUploading(false)} title="Resource Synchronizer">
        <form onSubmit={handleUpload} className="space-y-8">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Knowledge Node Label</label>
            {/* Fix: use setResTitle instead of the undefined setNewTitle */}
            <input required value={resTitle} onChange={(e) => setResTitle(e.target.value)} className="w-full bg-slate-50 border-slate-200 rounded-2xl px-8 py-5 text-slate-900 font-black outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 shadow-inner" placeholder="e.g. Adv Algorithms Mid-Term Notes" />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Subject Domain</label>
            <input required value={resSubject} onChange={(e) => setResSubject(e.target.value)} className="w-full bg-slate-50 border-slate-200 rounded-2xl px-8 py-5 text-slate-900 font-black outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 shadow-inner" placeholder="e.g. Operating Systems" />
          </div>
          
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Select File Node</label>
            <div className="relative group/file">
              <input 
                required 
                type="file" 
                onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                className="w-full h-40 bg-slate-50 border-4 border-dashed border-slate-200 rounded-[2.5rem] px-8 py-12 text-slate-500 font-black cursor-pointer hover:bg-slate-100 hover:border-indigo-500/30 transition-all opacity-0 absolute inset-0 z-10" 
              />
              <div className="w-full h-40 bg-slate-50 border-4 border-dashed border-slate-200 rounded-[3rem] flex flex-col items-center justify-center text-slate-400 group-hover/file:border-indigo-500/30 group-hover/file:bg-indigo-50/20 transition-all">
                <i className="fas fa-file-arrow-up text-4xl mb-4 group-hover/file:scale-110 transition-transform"></i>
                <p className="font-black text-xs uppercase tracking-widest">{selectedFile ? selectedFile.name : 'Select or Drop Knowledge Node'}</p>
              </div>
            </div>
          </div>

          <button type="submit" className="w-full bg-indigo-600 text-white py-6 rounded-[2rem] font-black text-xs shadow-2xl shadow-indigo-600/30 hover:bg-indigo-700 transition-all uppercase tracking-[0.3em] active:scale-95">
            Initialize Transmission
          </button>
        </form>
      </Modal>
    </div>
  );
};

export default ResourceSharing;
