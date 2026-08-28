import React, { useState, useEffect } from 'react';
import { User, TimetableEntry, Course, Department } from '../types';
import { StorageService } from '../services/storageService';

interface TimetableManagerProps {
  faculty: User;
}

const TimetableManager: React.FC<TimetableManagerProps> = ({ faculty }) => {
  const [timetable, setTimetable] = useState<TimetableEntry[]>([]);
  const [editingDay, setEditingDay] = useState<string | null>(null);

  useEffect(() => {
    if (faculty.course && faculty.department) {
      setTimetable(StorageService.getTimetable(faculty.course, faculty.department));
    }
  }, [faculty]);

  const handleSave = () => {
    if (faculty.course && faculty.department) {
      StorageService.saveTimetable(faculty.course, faculty.department, timetable);
      alert('SUCCESS: Timetable cluster synchronized and deployed.');
    }
  };

  const handleReset = () => {
    if (window.confirm('ADMIN ACTION: Reset this cluster\'s timetable to system defaults (Monday-Saturday)? This will overwrite current custom nodes.')) {
      const key = `cc_db_timetable_${faculty.course}_${faculty.department}`;
      localStorage.removeItem(key);
      const defaultTimetable = StorageService.getTimetable(faculty.course!, faculty.department!);
      setTimetable(defaultTimetable);
      alert('SUCCESS: Timetable reset to system defaults.');
    }
  };

  const updateSlot = (dayIndex: number, slotIndex: number, field: string, value: string) => {
    const newTimetable = [...timetable];
    newTimetable[dayIndex].slots[slotIndex] = {
      ...newTimetable[dayIndex].slots[slotIndex],
      [field]: value
    };
    setTimetable(newTimetable);
  };

  const addSlot = (dayIndex: number) => {
    const newTimetable = [...timetable];
    newTimetable[dayIndex].slots.push({ time: '09:00 AM', subject: 'New Subject', room: '101' });
    setTimetable(newTimetable);
  };

  const removeSlot = (dayIndex: number, slotIndex: number) => {
    const newTimetable = [...timetable];
    newTimetable[dayIndex].slots.splice(slotIndex, 1);
    setTimetable(newTimetable);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="bg-slate-900/40 backdrop-blur-sm rounded-[2.5rem] border border-slate-800 p-10 shadow-2xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
          <div>
            <h3 className="text-3xl font-black text-white uppercase tracking-tight">Schedule Management</h3>
            <p className="text-slate-500 font-medium">Alter and optimize the weekly lecture cycle for {faculty.department}.</p>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={handleReset}
              className="px-8 py-4 bg-slate-800 text-slate-400 rounded-2xl font-black text-[10px] uppercase tracking-widest border border-slate-700 hover:bg-slate-700 hover:text-white transition-all"
            >
              Reset to Default
            </button>
            <button 
              onClick={handleSave}
              className="px-8 py-4 bg-indigo-600 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl shadow-indigo-600/20 hover:bg-indigo-500 transition-all"
            >
              Deploy Changes
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {timetable.map((day, dIdx) => (
            <div key={day.day} className="bg-slate-800/20 rounded-3xl border border-slate-800/50 overflow-hidden">
              <button 
                onClick={() => setEditingDay(editingDay === day.day ? null : day.day)}
                className="w-full px-8 py-6 flex items-center justify-between hover:bg-slate-800/40 transition-colors"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-indigo-600/10 rounded-xl flex items-center justify-center text-indigo-400 font-black">{day.day}</div>
                  <span className="text-white font-black uppercase tracking-widest">{day.day} Schedule</span>
                </div>
                <i className={`fas fa-chevron-${editingDay === day.day ? 'up' : 'down'} text-slate-600`}></i>
              </button>

              {editingDay === day.day && (
                <div className="p-8 space-y-4 border-t border-slate-800/50 bg-slate-900/20">
                  {day.slots.map((slot, sIdx) => (
                    <div key={sIdx} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end p-4 bg-slate-800/30 rounded-2xl border border-slate-800">
                      <div className="space-y-2">
                        <label className="text-[9px] font-black text-slate-600 uppercase tracking-widest ml-1">Time Slot</label>
                        <input 
                          type="text" 
                          value={slot.time} 
                          onChange={(e) => updateSlot(dIdx, sIdx, 'time', e.target.value)}
                          className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2 text-xs font-bold text-white outline-none focus:border-indigo-500"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[9px] font-black text-slate-600 uppercase tracking-widest ml-1">Subject Node</label>
                        <input 
                          type="text" 
                          value={slot.subject} 
                          onChange={(e) => updateSlot(dIdx, sIdx, 'subject', e.target.value)}
                          className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2 text-xs font-bold text-white outline-none focus:border-indigo-500"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[9px] font-black text-slate-600 uppercase tracking-widest ml-1">Room Node</label>
                        <input 
                          type="text" 
                          value={slot.room} 
                          onChange={(e) => updateSlot(dIdx, sIdx, 'room', e.target.value)}
                          className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2 text-xs font-bold text-white outline-none focus:border-indigo-500"
                        />
                      </div>
                      <button 
                        onClick={() => removeSlot(dIdx, sIdx)}
                        className="h-10 bg-rose-500/10 text-rose-500 rounded-xl border border-rose-500/20 hover:bg-rose-500 hover:text-white transition-all"
                      >
                        <i className="fas fa-trash-can"></i>
                      </button>
                    </div>
                  ))}
                  <button 
                    onClick={() => addSlot(dIdx)}
                    className="w-full py-4 border-2 border-dashed border-slate-800 rounded-2xl text-slate-600 font-black text-[10px] uppercase tracking-widest hover:border-indigo-500/50 hover:text-indigo-400 transition-all"
                  >
                    + Append New Session Node
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TimetableManager;
