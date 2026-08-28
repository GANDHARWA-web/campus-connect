
import React, { useState, useEffect } from 'react';
import { MOCK_ATTENDANCE } from '../constants';
import { User, UserRole, Attendance, TimetableEntry } from '../types';
import { StorageService } from '../services/storageService';
import AttendanceManager from './AttendanceManager';
import TimetableManager from './TimetableManager';
import AssignmentManager from './AssignmentManager';
import { Assignment } from '../types';

const AcademicServices: React.FC<{ user: User }> = ({ user }) => {
  const isStudent = user.role === UserRole.STUDENT;
  const isFaculty = user.role === UserRole.FACULTY || user.role === UserRole.HOD;
  
  const availableTabs = isStudent 
    ? ['attendance', 'timetable', 'marks', 'assignments'] 
    : isFaculty 
      ? ['mark-attendance', 'manage-timetable', 'manage-assignments', 'timetable', 'assignments']
      : ['timetable', 'assignments'];
  
  const [activeTab, setActiveTab] = useState(availableTabs[0]);
  const [studentAttendance, setStudentAttendance] = useState<Attendance[]>([]);
  const [timetable, setTimetable] = useState<TimetableEntry[]>([]);
  const [assignments, setAssignments] = useState<Assignment[]>([]);

  useEffect(() => {
    const syncData = () => {
      if (isStudent) {
        setStudentAttendance(StorageService.getStudentAttendanceStats(user.id));
      }
      if (user.course && user.department) {
        setTimetable(StorageService.getTimetable(user.course, user.department));
        
        const allAssignments = StorageService.getAssignments();
        setAssignments(allAssignments.filter(a => a.course === user.course && a.department === user.department));
      }
    };

    syncData();
    window.addEventListener('storage_update', syncData);
    return () => window.removeEventListener('storage_update', syncData);
  }, [isStudent, user.id, user.course, user.department]);

  const renderAttendanceAnalyzer = () => {
    if (studentAttendance.length === 0) return null;

    const lowAttendanceSubjects = studentAttendance.filter(a => (a.attended / a.total) * 100 < 75);
    const overallAttended = studentAttendance.reduce((acc, curr) => acc + curr.attended, 0);
    const overallTotal = studentAttendance.reduce((acc, curr) => acc + curr.total, 0);
    const overallPerc = overallTotal > 0 ? (overallAttended / overallTotal) * 100 : 0;

    return (
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-slate-900/60 p-8 rounded-[2.5rem] border border-slate-800 shadow-xl flex flex-col justify-center">
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Overall Synchronization</p>
          <h4 className={`text-4xl font-black ${overallPerc < 75 ? 'text-rose-500' : 'text-emerald-500'}`}>
            {overallPerc.toFixed(1)}%
          </h4>
          <p className="text-[10px] text-slate-600 font-bold mt-2 uppercase tracking-tight">
            {overallPerc < 75 ? 'Critical: Below 75% Threshold' : 'Status: Optimal Performance'}
          </p>
        </div>
        
        <div className="lg:col-span-2 bg-slate-900/60 p-8 rounded-[2.5rem] border border-slate-800 shadow-xl">
          <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4">Node Analysis</h4>
          {lowAttendanceSubjects.length > 0 ? (
            <div className="flex items-center space-x-4 text-rose-400">
              <i className="fas fa-triangle-exclamation text-2xl"></i>
              <p className="text-xs font-bold leading-relaxed">
                Attention Required: Low attendance detected in {lowAttendanceSubjects.length} subject nodes. 
                Immediate synchronization recommended to maintain eligibility.
              </p>
            </div>
          ) : (
            <div className="flex items-center space-x-4 text-emerald-400">
              <i className="fas fa-circle-check text-2xl"></i>
              <p className="text-xs font-bold leading-relaxed">
                All systems nominal. Your attendance across all subject nodes is currently within the approved threshold.
              </p>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
      {/* Sub-Nav */}
      <div className="flex flex-wrap bg-slate-900/40 p-1.5 rounded-2xl border border-slate-800 w-fit gap-2">
        {availableTabs.map(t => (
          <button 
            key={t}
            onClick={() => setActiveTab(t)} 
            className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === t ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
          >
            {t.replace('-', ' ')}
          </button>
        ))}
      </div>

      {activeTab === 'mark-attendance' && isFaculty && <AttendanceManager faculty={user} />}
      {activeTab === 'manage-timetable' && isFaculty && <TimetableManager faculty={user} />}
      {activeTab === 'manage-assignments' && isFaculty && <AssignmentManager faculty={user} />}

      {activeTab === 'attendance' && isStudent && (
        <div className="animate-in fade-in space-y-8">
          {renderAttendanceAnalyzer()}
          
          <div className="bg-slate-900/40 backdrop-blur-md p-8 rounded-[2.5rem] border border-slate-800">
            <h3 className="text-xl font-black text-white mb-8 uppercase tracking-widest flex items-center">
              <i className="fas fa-check-double mr-4 text-indigo-500"></i> Live Attendance Registry
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {studentAttendance.length > 0 ? studentAttendance.map((att) => {
                const perc = (att.attended / att.total) * 100;
                return (
                  <div key={att.subject} className="p-6 bg-slate-800/20 rounded-3xl border border-slate-800">
                    <div className="flex justify-between items-end mb-4">
                      <div>
                        <h4 className="text-lg font-black text-white">{att.subject}</h4>
                        <p className="text-[10px] text-slate-500 uppercase font-black">{att.attended}/{att.total} Sessions</p>
                      </div>
                      <span className={`text-2xl font-black ${perc < 75 ? 'text-rose-400' : 'text-emerald-400'}`}>{perc.toFixed(1)}%</span>
                    </div>
                    <div className="h-2.5 bg-slate-800 rounded-full overflow-hidden">
                      <div 
                        className={`h-full transition-all duration-1000 ${perc < 75 ? 'bg-rose-500' : 'bg-emerald-500'}`}
                        style={{ width: `${perc}%` }}
                      ></div>
                    </div>
                  </div>
                );
              }) : (
                <div className="col-span-full p-20 text-center border-2 border-dashed border-slate-800 rounded-[3rem] text-slate-700 font-black uppercase tracking-[0.3em]">
                  No attendance data synchronized for this cycle.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'timetable' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in fade-in">
          {timetable.map((day) => (
            <div key={day.day} className="bg-slate-900/40 p-8 rounded-[2.5rem] border border-slate-800">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-12 h-12 bg-indigo-600/10 rounded-2xl flex items-center justify-center text-indigo-400 font-black">{day.day}</div>
                <h3 className="text-lg font-black text-white uppercase tracking-widest">Daily Schedule</h3>
              </div>
              <div className="space-y-4">
                {day.slots.map((slot, idx) => (
                  <div key={idx} className="p-4 bg-slate-800/30 rounded-2xl border border-slate-800 flex justify-between items-center group hover:border-indigo-500 transition-all cursor-pointer">
                    <div>
                      <p className="text-xs font-black text-white uppercase">{slot.subject}</p>
                      <p className="text-[10px] text-slate-500 font-bold">{slot.time} • Room {slot.room}</p>
                    </div>
                    <i className="fas fa-arrow-right text-slate-700 group-hover:text-indigo-400 transition-colors"></i>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'marks' && isStudent && (
        <div className="bg-slate-900/40 p-8 rounded-[2.5rem] border border-slate-800 animate-in fade-in">
          <h3 className="text-xl font-black text-white mb-8 uppercase tracking-widest">Internal Performance Registry</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-[10px] font-black text-slate-500 uppercase tracking-widest border-b border-slate-800">
                  <th className="pb-4 px-4">Subject</th>
                  <th className="pb-4 px-4">Mid-Term I</th>
                  <th className="pb-4 px-4">Mid-Term II</th>
                  <th className="pb-4 px-4">Assignments</th>
                  <th className="pb-4 px-4">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {(studentAttendance.length > 0 ? studentAttendance : MOCK_ATTENDANCE).map(att => (
                  <tr key={att.subject} className="hover:bg-slate-800/20 transition-colors">
                    <td className="py-6 px-4 font-bold text-white">{att.subject}</td>
                    <td className="py-6 px-4 text-slate-300">22/25</td>
                    <td className="py-6 px-4 text-slate-300">24/25</td>
                    <td className="py-6 px-4 text-slate-300">9/10</td>
                    <td className="py-6 px-4 text-emerald-400 font-black">55/60</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'assignments' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in">
          {assignments.length > 0 ? assignments.map(a => (
            <div key={a.id} className="bg-slate-900/40 p-8 rounded-[2rem] border border-slate-800 group hover:border-indigo-500/40 transition-all flex flex-col h-full">
              <div className="flex justify-between items-start mb-6">
                 <div className="w-12 h-12 bg-rose-500/10 rounded-2xl flex items-center justify-center text-rose-400 border border-rose-500/20">
                    <i className="fas fa-clock"></i>
                 </div>
                 <span className="text-[9px] font-black bg-rose-500 text-white px-2 py-1 rounded">PENDING</span>
              </div>
              <h4 className="text-lg font-black text-white mb-2 group-hover:text-indigo-400 transition-colors uppercase tracking-tight">{a.title}</h4>
              <p className="text-xs text-slate-500 font-medium mb-4 leading-relaxed flex-1">{a.description}</p>
              <div className="mb-6 space-y-2">
                <p className="text-[9px] font-black text-slate-600 uppercase tracking-widest flex items-center">
                  <i className="fas fa-calendar-check mr-2 text-indigo-500"></i> Due: {a.dueDate}
                </p>
                <p className="text-[9px] font-black text-slate-600 uppercase tracking-widest flex items-center">
                  <i className="fas fa-user-circle mr-2 text-indigo-500"></i> By: {a.uploader}
                </p>
              </div>
              <button className="w-full py-4 bg-indigo-600 text-white rounded-xl font-black text-[10px] uppercase tracking-widest shadow-lg shadow-indigo-600/20 hover:bg-indigo-500 transition-all" onClick={() => alert('Opening Secure Upload Terminal...')}>
                {isStudent ? 'INITIALIZE UPLOAD' : 'MANAGE SUBMISSIONS'}
              </button>
            </div>
          )) : (
            <div className="col-span-full p-20 text-center border-2 border-dashed border-slate-800 rounded-[3rem] text-slate-700 font-black uppercase tracking-[0.3em]">
              No assignments synchronized for this cluster.
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AcademicServices;
