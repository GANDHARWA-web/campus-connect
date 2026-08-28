import React, { useState, useEffect } from 'react';
import { User, UserRole, DailyAttendance, Department, Course } from '../types';
import { StorageService } from '../services/storageService';

interface AttendanceManagerProps {
  faculty: User;
}

const AttendanceManager: React.FC<AttendanceManagerProps> = ({ faculty }) => {
  const [students, setStudents] = useState<User[]>([]);
  const [subject, setSubject] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [attendanceMap, setAttendanceMap] = useState<Record<string, 'Present' | 'Absent'>>({});

  useEffect(() => {
    const allUsers = Object.values(StorageService.getAllUsers());
    const deptStudents = allUsers.filter(u => 
      u.role === UserRole.STUDENT && 
      u.department === faculty.department && 
      u.course === faculty.course
    );
    setStudents(deptStudents);
    
    // Initialize attendance map
    const initialMap: Record<string, 'Present' | 'Absent'> = {};
    deptStudents.forEach(s => initialMap[s.id] = 'Present');
    setAttendanceMap(initialMap);
  }, [faculty]);

  const toggleStatus = (studentId: string) => {
    setAttendanceMap(prev => ({
      ...prev,
      [studentId]: prev[studentId] === 'Present' ? 'Absent' : 'Present'
    }));
  };

  const handleMarkAttendance = () => {
    if (!subject) {
      alert('Please specify the subject node.');
      return;
    }

    const records: DailyAttendance[] = students.map(s => ({
      id: Math.random().toString(36).substr(2, 9),
      studentId: s.id,
      subject,
      date,
      status: attendanceMap[s.id],
      markedBy: faculty.id
    }));

    StorageService.saveDailyAttendance(records);
    alert(`SUCCESS: Attendance synchronized for ${students.length} nodes.`);
    setSubject('');
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="bg-slate-900/40 backdrop-blur-sm rounded-[2.5rem] border border-slate-800 p-10 shadow-2xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
          <div>
            <h3 className="text-3xl font-black text-white uppercase tracking-tight">Attendance Synchronization</h3>
            <p className="text-slate-500 font-medium">Mark daily presence for {faculty.department} nodes.</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <div className="px-4 py-2 bg-indigo-500/10 rounded-xl border border-indigo-500/20 text-indigo-400 text-[10px] font-black uppercase tracking-widest">
              Cluster: {faculty.course}
            </div>
            <div className="px-4 py-2 bg-emerald-500/10 rounded-xl border border-emerald-500/20 text-emerald-400 text-[10px] font-black uppercase tracking-widest">
              Nodes: {students.length}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Subject Node</label>
            <input 
              type="text" 
              placeholder="e.g. Data Structures"
              className="w-full bg-slate-800/50 border border-slate-700 rounded-2xl px-6 py-4 text-white font-bold focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Date Cycle</label>
            <input 
              type="date" 
              className="w-full bg-slate-800/50 border border-slate-700 rounded-2xl px-6 py-4 text-white font-bold focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl border border-slate-800 mb-10">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-800/40 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                <th className="px-8 py-5">Student Node</th>
                <th className="px-8 py-5">Email</th>
                <th className="px-8 py-5 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {students.map(s => (
                <tr key={s.id} className="hover:bg-slate-800/20 transition-colors">
                  <td className="px-8 py-5 text-white font-bold">{s.name}</td>
                  <td className="px-8 py-5 text-slate-500 font-mono text-xs">{s.email}</td>
                  <td className="px-8 py-5">
                    <div className="flex justify-center">
                      <button 
                        onClick={() => toggleStatus(s.id)}
                        className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border ${
                          attendanceMap[s.id] === 'Present' 
                            ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' 
                            : 'bg-rose-500/10 text-rose-500 border-rose-500/20'
                        }`}
                      >
                        {attendanceMap[s.id]}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <button 
          onClick={handleMarkAttendance}
          className="w-full bg-indigo-600 text-white py-6 rounded-[2rem] font-black uppercase tracking-[0.2em] shadow-2xl shadow-indigo-600/30 hover:bg-indigo-500 hover:scale-[1.01] transition-all"
        >
          Synchronize Attendance Data
        </button>
      </div>
    </div>
  );
};

export default AttendanceManager;
