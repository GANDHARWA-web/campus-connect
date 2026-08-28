
import React, { useState, useEffect } from 'react';
import { Department, Course, User, UserRole } from '../types';
import { StorageService } from '../services/storageService';

interface FacultyDirectoryProps {
  user: User;
  adminCourse?: Course;
  adminDept?: Department;
}

const FacultyDirectory: React.FC<FacultyDirectoryProps> = ({ user, adminCourse, adminDept }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [facultyList, setFacultyList] = useState<User[]>([]);

  useEffect(() => {
    const allUsers = Object.values(StorageService.getAllUsers());
    const faculty = allUsers.filter(u => u.role === UserRole.FACULTY || u.role === UserRole.HOD);
    setFacultyList(faculty);
  }, []);

  const filteredFaculty = facultyList.filter(f => {
    const matchesSearch = f.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         f.department?.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (user.role === UserRole.ADMIN) {
      return matchesSearch && f.course === adminCourse && f.department === adminDept;
    }
    
    return matchesSearch;
  });

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-slate-900/40 p-8 rounded-[2.5rem] border border-slate-800 shadow-2xl">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-8">
          <h3 className="text-xl font-black text-white uppercase tracking-widest">Faculty Directory</h3>
          {user.role === UserRole.ADMIN && (
            <div className="px-4 py-1.5 bg-indigo-600/10 rounded-full border border-indigo-500/20 text-indigo-400 text-[9px] font-black uppercase tracking-widest">
              Filtering: {adminCourse} • {adminDept}
            </div>
          )}
        </div>
        <div className="relative">
          <i className="fas fa-search absolute left-6 top-1/2 -translate-y-1/2 text-slate-500"></i>
          <input 
            type="text"
            placeholder="Search faculty by name or department..."
            className="w-full pl-16 pr-6 py-4 bg-slate-800/50 border border-slate-700 rounded-2xl focus:ring-2 focus:ring-indigo-500 transition-all text-sm font-bold text-white outline-none"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredFaculty.map((faculty, i) => (
          <div key={i} className="bg-slate-900/40 p-8 rounded-[2.5rem] border border-slate-800 hover:border-indigo-500/50 transition-all flex items-center space-x-6 group">
            <div className="w-16 h-16 bg-indigo-600/10 rounded-2xl flex items-center justify-center text-indigo-400 text-2xl font-black shrink-0 border border-indigo-500/20 group-hover:bg-indigo-600 group-hover:text-white transition-all">
              {faculty.name.split(' ').map(n => n[0]).join('').replace('Dr.', 'D')}
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-black text-white truncate text-lg">{faculty.name}</h3>
              <p className="text-[10px] text-indigo-500 font-black uppercase tracking-widest mb-1">{faculty.department}</p>
              <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mb-4">{faculty.role}</p>
              <a href={`mailto:${faculty.email}`} className="text-[10px] text-slate-400 hover:text-indigo-400 flex items-center space-x-2 transition-colors font-black uppercase tracking-widest">
                <i className="fas fa-envelope"></i>
                <span className="truncate">{faculty.email}</span>
              </a>
            </div>
          </div>
        ))}
        {filteredFaculty.length === 0 && (
          <div className="col-span-full p-20 text-center border-2 border-dashed border-slate-800 rounded-[3rem] text-slate-700 font-black uppercase tracking-[0.3em]">
            No faculty nodes found in this cluster.
          </div>
        )}
      </div>
    </div>
  );
};

export default FacultyDirectory;
