
import React, { useState } from 'react';
import { User, Notice, UserRole, Department, Course } from '../types';
import { StorageService } from '../services/storageService';
import Modal from './Modal';

interface NoticeBoardProps {
  user: User;
  notices: Notice[];
  onNoticeAdded: () => void;
}

const NoticeBoard: React.FC<NoticeBoardProps> = ({ user, notices, onNoticeAdded }) => {
  const [filter, setFilter] = useState('all');
  const [selectedNotice, setSelectedNotice] = useState<Notice | null>(null);
  const [isCreating, setIsCreating] = useState(false);

  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [targetType, setTargetType] = useState<'All' | 'MyDegree'>('MyDegree');

  const filteredNotices = notices.filter(n => {
    // Admin sees everything targeted at Principal or Admin
    const isTargetRole = n.targetRoles.includes(user.role) || 
                        (user.role === UserRole.ADMIN && n.targetRoles.includes(UserRole.PRINCIPAL));
    
    // Admin is global and sees all courses
    const isTargetCourse = user.role === UserRole.ADMIN || !n.targetCourses || n.targetCourses.length === 0 || n.targetCourses.includes(user.course!);
    
    // Targeted notices: If targetUserId is set, it MUST match current user
    const isTargetedToMe = !n.targetUserId || n.targetUserId === user.id;

    if (filter === 'pinned') return n.isPinned && isTargetRole && isTargetCourse && isTargetedToMe;
    return isTargetRole && isTargetCourse && isTargetedToMe;
  });

  const handleCreateNotice = (e: React.FormEvent) => {
    e.preventDefault();
    alert("SYSTEM: Authorizing notice deployment. Synchronizing with the campus notification cluster...");
    
    const newNotice: Notice = {
      id: Date.now().toString(),
      title: newTitle,
      content: newContent,
      date: new Date().toISOString().split('T')[0],
      author: user.name,
      authorId: user.id,
      targetRoles: [UserRole.STUDENT, UserRole.FACULTY, UserRole.HOD, UserRole.PRINCIPAL, UserRole.ADMIN],
      targetDepartments: [user.department!],
      targetCourses: targetType === 'All' ? [] : [user.course!],
      isPinned: false
    };
    StorageService.saveNotice(newNotice);
    onNoticeAdded();
    setIsCreating(false);
    setNewTitle('');
    setNewContent('');
    alert("SUCCESS: Campus broadcast synchronized successfully.");
  };

  const handleDelete = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    const confirmMsg = [UserRole.PRINCIPAL, UserRole.ADMIN].includes(user.role) 
      ? 'ADMIN ACTION: Purge this broadcast permanently from the campus record?' 
      : 'ACTION: Delete your published notice?';
      
    if (window.confirm(confirmMsg)) {
      StorageService.deleteNotice(id);
      onNoticeAdded();
      alert("SUCCESS: Notice purged from active nodes.");
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex bg-slate-900/80 p-2 rounded-[1.5rem] border border-slate-800 shadow-2xl backdrop-blur-xl">
          <button 
            onClick={() => {
              alert("FILTER: Displaying all official notices synchronized for your degree cluster.");
              setFilter('all');
            }} 
            className={`px-10 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${filter === 'all' ? 'bg-indigo-600 text-white shadow-xl' : 'text-slate-500 hover:text-slate-300'}`}
          >
            Cluster Feed
          </button>
          <button 
            onClick={() => {
              alert("FILTER: Displaying only high-priority administrative pins.");
              setFilter('pinned');
            }} 
            className={`px-10 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${filter === 'pinned' ? 'bg-indigo-600 text-white shadow-xl' : 'text-slate-500 hover:text-slate-300'}`}
          >
            Priority
          </button>
        </div>
        
        {user.role !== UserRole.STUDENT && (
          <button 
            onClick={() => {
              alert("MODULE INFO: Launching the synchronization terminal. Use this to publish notices across campus nodes.");
              setIsCreating(true);
            }} 
            className="bg-indigo-600 text-white px-12 py-4 rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-2xl shadow-indigo-600/20 hover:bg-indigo-700 hover:scale-105 transition-all flex items-center space-x-4 active:scale-95"
          >
            <i className="fas fa-plus"></i>
            <span>Sync Notice</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-8">
        {filteredNotices.map((notice) => (
          <div key={notice.id} onClick={() => { alert("VIEW INFO: Opening full broadcast logs for verification."); setSelectedNotice(notice); }} className={`bg-slate-900/60 backdrop-blur-xl rounded-[3rem] border p-12 hover:bg-slate-800/80 cursor-pointer transition-all transform hover:-translate-y-2 relative group shadow-3xl ${notice.isPinned ? 'border-indigo-500/30' : 'border-slate-800'}`}>
            {notice.isPinned && <div className="absolute top-0 right-0 px-8 py-2 bg-indigo-600 text-white text-[10px] font-black uppercase tracking-[0.3em] rounded-bl-3xl shadow-xl">Priority</div>}
            
            {/* Principal or Admin or Author can moderate */}
            {(notice.authorId === user.id || [UserRole.PRINCIPAL, UserRole.ADMIN].includes(user.role)) && (
              <button 
                onClick={(e) => handleDelete(e, notice.id)}
                className="absolute top-6 right-6 md:right-32 w-14 h-14 rounded-[1.5rem] bg-red-500/10 text-red-500 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center hover:bg-red-500 hover:text-white border border-red-500/20 z-20 shadow-2xl"
              >
                <i className="fas fa-trash-can text-xl"></i>
              </button>
            )}

            <div className="flex flex-col md:flex-row md:items-start justify-between gap-10">
              <div className="flex-1">
                <div className="flex items-center space-x-5 mb-8">
                  <div className="flex items-center space-x-3 px-5 py-2 bg-indigo-500/10 text-indigo-400 text-[10px] font-black rounded-full border border-indigo-500/20 uppercase tracking-[0.2em]">
                    <i className="fas fa-user-shield"></i>
                    <span>{notice.author}</span>
                  </div>
                  <span className="text-slate-500 text-[11px] font-black uppercase tracking-[0.2em] opacity-60">{notice.date}</span>
                </div>
                <h3 className="text-3xl font-black text-white mb-6 group-hover:text-indigo-400 transition-colors uppercase tracking-tight leading-tight">{notice.title}</h3>
                <p className="text-slate-400 leading-relaxed line-clamp-2 text-xl font-medium opacity-80 group-hover:opacity-100 transition-opacity">{notice.content}</p>
              </div>
            </div>
            <i className="fas fa-bullhorn absolute -bottom-10 -right-10 text-[15rem] text-indigo-500/5 rotate-12 group-hover:rotate-0 transition-all duration-1000"></i>
          </div>
        ))}
        {filteredNotices.length === 0 && (
          <div className="text-center py-32 bg-slate-900/20 rounded-[4rem] border-4 border-dashed border-slate-800 text-slate-700 font-black uppercase tracking-[0.5em]">No Cluster Broadcasts Synchronized</div>
        )}
      </div>

      <Modal isOpen={!!selectedNotice} onClose={() => setSelectedNotice(null)} title="Knowledge Broadcast Detail">
        {selectedNotice && (
          <div className="space-y-8">
            <div className="flex items-center space-x-6">
               <div className="w-20 h-20 bg-indigo-600 rounded-[2rem] flex items-center justify-center text-white text-4xl shadow-2xl shadow-indigo-600/30">
                 <i className="fas fa-bullhorn"></i>
               </div>
               <div>
                 <p className="text-xs font-black text-indigo-500 uppercase tracking-[0.3em] mb-1">Author Identity</p>
                 <p className="text-2xl font-black text-slate-900">{selectedNotice.author}</p>
                 <p className="text-sm text-slate-500 font-bold">{selectedNotice.date}</p>
               </div>
            </div>
            <h2 className="text-4xl font-black text-slate-900 leading-tight uppercase tracking-tight">{selectedNotice.title}</h2>
            <div className="p-10 bg-slate-50 rounded-[3rem] border border-slate-200 shadow-inner">
              <p className="text-slate-800 text-xl leading-relaxed whitespace-pre-wrap font-medium">{selectedNotice.content}</p>
            </div>
            <button onClick={() => setSelectedNotice(null)} className="w-full bg-slate-900 text-white py-6 rounded-[2rem] font-black shadow-3xl hover:bg-black transition-all uppercase tracking-[0.3em] active:scale-95">Egress Terminal</button>
          </div>
        )}
      </Modal>

      <Modal isOpen={isCreating} onClose={() => setIsCreating(false)} title="Broadcast Synchronizer">
        <form onSubmit={handleCreateNotice} className="space-y-8">
          <div className="flex bg-slate-100 p-2 rounded-[1.5rem] border border-slate-200">
             <button type="button" onClick={() => setTargetType('MyDegree')} className={`flex-1 py-3 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all ${targetType === 'MyDegree' ? 'bg-white text-indigo-600 shadow-xl' : 'text-slate-500'}`}>Current Degree ({user.course})</button>
             <button type="button" onClick={() => setTargetType('All')} className={`flex-1 py-3 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all ${targetType === 'All' ? 'bg-white text-indigo-600 shadow-xl' : 'text-slate-500'}`}>Global Campus Net</button>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Transmission Label</label>
            <input required value={newTitle} onChange={(e) => setNewTitle(e.target.value)} className="w-full bg-slate-50 border-slate-200 rounded-3xl px-8 py-5 text-slate-900 font-black outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 shadow-inner" placeholder="Enter synchronization point name" />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Transmission Payload</label>
            <textarea required rows={6} value={newContent} onChange={(e) => setNewContent(e.target.value)} className="w-full bg-slate-50 border-slate-200 rounded-3xl px-8 py-6 text-slate-900 font-black outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 resize-none shadow-inner" placeholder="Enter broadcast details..." />
          </div>
          <button type="submit" className="w-full bg-indigo-600 text-white py-6 rounded-[2rem] font-black text-xs shadow-2xl shadow-indigo-600/30 hover:bg-indigo-700 transition-all uppercase tracking-[0.3em] active:scale-95">Initialize Broadcast</button>
        </form>
      </Modal>
    </div>
  );
};

export default NoticeBoard;
