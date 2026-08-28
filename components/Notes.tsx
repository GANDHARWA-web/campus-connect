
import React, { useState, useEffect } from 'react';
import { Note, User } from '../types';
import { StorageService } from '../services/storageService';
import Modal from './Modal';

const Notes: React.FC<{ user: User }> = ({ user }) => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [isCreating, setIsCreating] = useState(false);
  const [noteTitle, setNoteTitle] = useState('');
  const [noteContent, setNoteContent] = useState('');

  useEffect(() => {
    setNotes(StorageService.getUserNotes(user.id));
  }, [user.id]);

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    const newNote: Note = {
      id: Date.now().toString(),
      title: noteTitle,
      content: noteContent,
      date: new Date().toLocaleDateString(),
      color: ['bg-blue-500/10 border-blue-500/30', 'bg-emerald-500/10 border-emerald-500/30', 'bg-purple-500/10 border-purple-500/30', 'bg-amber-500/10 border-amber-500/30'][Math.floor(Math.random() * 4)]
    };
    StorageService.saveUserNote(user.id, newNote);
    setNotes(StorageService.getUserNotes(user.id));
    setIsCreating(false);
    setNoteTitle('');
    setNoteContent('');
  };

  const deleteNote = (id: string) => {
    StorageService.deleteUserNote(user.id, id);
    setNotes(StorageService.getUserNotes(user.id));
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-black text-white">Private Sandbox</h2>
          <p className="text-slate-500 font-bold">Your personal academic brain dump.</p>
        </div>
        <button onClick={() => setIsCreating(true)} className="bg-brand-primary text-brand-dark px-8 py-4 rounded-2xl font-black shadow-xl hover:scale-105 transition-all flex items-center space-x-2">
          <i className="fas fa-plus"></i>
          <span>SCRATCH NOTE</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {notes.map((note) => (
          <div key={note.id} className={`p-8 rounded-3xl border backdrop-blur-sm relative group animate-in zoom-in ${note.color}`}>
            <button onClick={() => deleteNote(note.id)} className="absolute top-4 right-4 w-10 h-10 rounded-full bg-red-500/10 text-red-500 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center hover:bg-red-500 hover:text-white shadow-lg"><i className="fas fa-trash-alt"></i></button>
            <h3 className="text-xl font-black text-white mb-3 pr-8">{note.title}</h3>
            <p className="text-slate-300 font-medium leading-relaxed mb-6 h-24 overflow-y-auto pr-2 custom-scroll">{note.content}</p>
            <div className="flex items-center text-[10px] font-black uppercase tracking-[0.2em] text-slate-500"><i className="far fa-clock mr-2"></i> {note.date}</div>
          </div>
        ))}
      </div>

      <Modal isOpen={isCreating} onClose={() => setIsCreating(false)} title="Add Scratch Note">
        <form onSubmit={handleAddNote} className="space-y-6">
          <input required value={noteTitle} onChange={(e) => setNoteTitle(e.target.value)} className="w-full bg-slate-50 border-slate-200 rounded-2xl px-6 py-4 text-slate-900 font-bold outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Note Label" />
          <textarea required rows={5} value={noteContent} onChange={(e) => setNoteContent(e.target.value)} className="w-full bg-slate-50 border-slate-200 rounded-2xl px-6 py-4 text-slate-900 font-bold outline-none focus:ring-2 focus:ring-indigo-500 resize-none" placeholder="Details..." />
          <button type="submit" className="w-full bg-indigo-600 text-white py-5 rounded-3xl font-black shadow-xl hover:bg-indigo-700 transition-all tracking-widest">STORE IN SANDBOX</button>
        </form>
      </Modal>
    </div>
  );
};

export default Notes;
