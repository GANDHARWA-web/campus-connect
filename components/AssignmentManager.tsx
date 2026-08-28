import React, { useState, useEffect } from 'react';
import { User, Assignment, Course, Department } from '../types';
import { StorageService } from '../services/storageService';

interface AssignmentManagerProps {
  faculty: User;
}

const AssignmentManager: React.FC<AssignmentManagerProps> = ({ faculty }) => {
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');

  useEffect(() => {
    const sync = () => {
      const all = StorageService.getAssignments();
      // Filter by faculty's cluster
      setAssignments(all.filter(a => a.course === faculty.course && a.department === faculty.department));
    };
    sync();
    window.addEventListener('storage_update', sync);
    return () => window.removeEventListener('storage_update', sync);
  }, [faculty]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!faculty.course || !faculty.department) return;

    const newAssignment: Assignment = {
      id: Math.random().toString(36).substr(2, 9),
      title,
      subject,
      description,
      dueDate,
      department: faculty.department,
      course: faculty.course,
      uploader: faculty.name,
      uploaderId: faculty.id,
      date: new Date().toISOString().split('T')[0]
    };

    StorageService.saveAssignment(newAssignment);
    setTitle('');
    setSubject('');
    setDescription('');
    setDueDate('');
    alert('SUCCESS: Assignment node synchronized and deployed to the cluster.');
  };

  const handleDelete = (id: string) => {
    if (window.confirm('ADMIN ACTION: Purge this assignment node from the cluster?')) {
      StorageService.deleteAssignment(id);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="bg-slate-900/40 backdrop-blur-sm rounded-[2.5rem] border border-slate-800 p-10 shadow-2xl">
        <h3 className="text-2xl font-black text-white uppercase tracking-tight mb-8">Assignment Deployment Terminal</h3>
        
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Assignment Title</label>
            <input required value={title} onChange={e => setTitle(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-2xl p-4 text-sm font-bold text-white outline-none focus:border-indigo-500 transition-all" placeholder="e.g. Data Structures Lab 1" />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Subject Node</label>
            <input required value={subject} onChange={e => setSubject(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-2xl p-4 text-sm font-bold text-white outline-none focus:border-indigo-500 transition-all" placeholder="e.g. Data Structures" />
          </div>
          <div className="space-y-2 md:col-span-2">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Description & Instructions</label>
            <textarea required value={description} onChange={e => setDescription(e.target.value)} rows={3} className="w-full bg-slate-800 border border-slate-700 rounded-2xl p-4 text-sm font-bold text-white outline-none focus:border-indigo-500 transition-all resize-none" placeholder="Detailed instructions for the assignment..." />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Submission Deadline</label>
            <input required type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-2xl p-4 text-sm font-bold text-white outline-none focus:border-indigo-500 transition-all" />
          </div>
          <div className="flex items-end">
            <button type="submit" className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl shadow-indigo-600/20 hover:bg-indigo-500 transition-all active:scale-95">
              Deploy Assignment Node
            </button>
          </div>
        </form>

        <div className="space-y-4">
          <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4">Active Assignments in {faculty.department}</h4>
          {assignments.length > 0 ? assignments.map(a => (
            <div key={a.id} className="p-6 bg-slate-800/20 rounded-3xl border border-slate-800 flex justify-between items-center group hover:border-indigo-500/30 transition-all">
              <div>
                <div className="flex items-center space-x-3 mb-1">
                  <h5 className="text-lg font-black text-white uppercase tracking-tight">{a.title}</h5>
                  <span className="text-[9px] font-black bg-indigo-600/20 text-indigo-400 px-2 py-0.5 rounded border border-indigo-500/20">{a.subject}</span>
                </div>
                <p className="text-xs text-slate-500 font-medium mb-2">{a.description}</p>
                <div className="flex items-center space-x-4 text-[9px] font-black text-slate-600 uppercase tracking-widest">
                  <span><i className="fas fa-calendar-check mr-1 text-indigo-500"></i> Due: {a.dueDate}</span>
                  <span><i className="fas fa-user-circle mr-1 text-indigo-500"></i> By: {a.uploader}</span>
                </div>
              </div>
              <button 
                onClick={() => handleDelete(a.id)}
                className="w-10 h-10 bg-rose-500/10 text-rose-500 rounded-xl flex items-center justify-center hover:bg-rose-500 hover:text-white transition-all border border-rose-500/20"
              >
                <i className="fas fa-trash-can"></i>
              </button>
            </div>
          )) : (
            <div className="p-16 text-center border-2 border-dashed border-slate-800 rounded-[2.5rem] text-slate-700 font-black uppercase tracking-[0.3em]">
              No assignments deployed in this cluster.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AssignmentManager;
