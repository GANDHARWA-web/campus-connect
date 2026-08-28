
import React, { useState, useEffect } from 'react';
import { Department, Course, User, UserRole } from '../types';
import { StorageService } from '../services/storageService';

interface AdminServicesProps {
  user: User;
  adminCourse?: Course;
  adminDept?: Department;
}

const AdminServices: React.FC<AdminServicesProps> = ({ user, adminCourse, adminDept }) => {
  const [activeTab, setActiveTab] = useState('registration');
  const [pendingFaculty, setPendingFaculty] = useState<User[]>([]);

  const [allUsers, setAllUsers] = useState<User[]>([]);

  useEffect(() => {
    setPendingFaculty(StorageService.getPendingFaculty());
    setAllUsers(Object.values(StorageService.getAllUsers()));
  }, []);

  const handleAction = (msg: string) => alert(msg);

  const approveFaculty = (email: string) => {
    StorageService.approveFaculty(email);
    setPendingFaculty(prev => prev.filter(f => f.email !== email));
    alert('Faculty node verified and approved.');
  };

  // Filter students based on Admin's selected cluster
  const filteredStudents = allUsers.filter(u => {
    if (u.role !== UserRole.STUDENT) return false;
    if (user.role === UserRole.ADMIN) {
      return u.course === adminCourse && u.department === adminDept;
    }
    // Principal filters by their own course
    return u.course === user.course;
  });

  const tabs = [
    { id: 'registration', label: 'Student Registry' },
    { id: 'directory', label: 'Student Directory' },
    { id: 'faculty', label: 'Faculty Hub' },
    { id: 'approvals', label: 'Faculty Approvals', count: pendingFaculty.length },
    { id: 'department', label: 'Dept Blueprint' },
    { id: 'id-services', label: 'ID Services' }
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
      <div className="flex flex-wrap bg-slate-900/40 p-1.5 rounded-2xl border border-slate-800 w-fit gap-2">
        {tabs.map(t => (
          <button 
            key={t.id}
            onClick={() => setActiveTab(t.id)} 
            className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all relative ${activeTab === t.id ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
          >
            {t.label}
            {t.count ? (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 rounded-full text-[8px] flex items-center justify-center animate-pulse">
                {t.count}
              </span>
            ) : null}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {activeTab === 'registration' && (
            <div className="bg-slate-900/40 backdrop-blur-md p-8 rounded-[2.5rem] border border-slate-800 animate-in fade-in">
              <h3 className="text-xl font-black text-white mb-6 uppercase tracking-widest">New Student Enrollment</h3>
              <form className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={(e) => { e.preventDefault(); handleAction('Student Registration Transmitted to Central DB'); }}>
                <input required className="bg-slate-800/50 border border-slate-700 rounded-xl p-4 text-xs font-bold text-white outline-none focus:border-indigo-500 transition-colors" placeholder="Full Legal Name" />
                <input required className="bg-slate-800/50 border border-slate-700 rounded-xl p-4 text-xs font-bold text-white outline-none focus:border-indigo-500 transition-colors" placeholder="Admission Number" />
                <select className="bg-slate-800/50 border border-slate-700 rounded-xl p-4 text-xs font-bold text-white outline-none focus:border-indigo-500 transition-colors">
                  {Object.values(Department).map(d => <option key={d}>{d}</option>)}
                </select>
                <input required className="bg-slate-800/50 border border-slate-700 rounded-xl p-4 text-xs font-bold text-white outline-none focus:border-indigo-500 transition-colors" placeholder="Parent Contact" />
                <button type="submit" className="md:col-span-2 bg-indigo-600 text-white py-4 rounded-xl font-black text-[10px] uppercase tracking-widest shadow-lg shadow-indigo-600/20 hover:bg-indigo-500 transition-all">Enroll Identity</button>
              </form>
            </div>
          )}

          {activeTab === 'directory' && (
            <div className="bg-slate-900/40 p-8 rounded-[2.5rem] border border-slate-800 animate-in fade-in">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-black text-white uppercase tracking-widest">Active Student Directory</h3>
                <div className="px-4 py-1.5 bg-indigo-600/10 rounded-full border border-indigo-500/20 text-indigo-400 text-[9px] font-black uppercase tracking-widest">
                  {user.role === UserRole.ADMIN ? `${adminCourse} • ${adminDept}` : user.course}
                </div>
              </div>
              <div className="space-y-4">
                {filteredStudents.map(s => (
                  <div key={s.email} className="p-6 bg-slate-800/30 rounded-3xl border border-slate-700 flex justify-between items-center group hover:bg-slate-800 transition-all">
                    <div className="flex items-center space-x-5">
                      <div className="w-14 h-14 bg-indigo-600/10 rounded-2xl flex items-center justify-center text-indigo-400 font-black border border-indigo-500/20">
                        {s.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-black text-white">{s.name}</p>
                        <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">{s.email}</p>
                        <div className="flex gap-2 mt-2">
                           <span className="px-2 py-0.5 bg-slate-700 text-slate-300 text-[8px] font-black rounded uppercase">{s.course}</span>
                           <span className="px-2 py-0.5 bg-slate-700 text-slate-300 text-[8px] font-black rounded uppercase">{s.department}</span>
                        </div>
                      </div>
                    </div>
                    <button onClick={() => handleAction(`Accessing detailed logs for ${s.name}`)} className="text-indigo-400 hover:text-white text-[10px] font-black uppercase tracking-widest transition-all">View Profile</button>
                  </div>
                ))}
                {filteredStudents.length === 0 && (
                  <div className="p-10 text-center border-2 border-dashed border-slate-800 rounded-3xl text-slate-600 font-bold uppercase tracking-widest">No students found in this cluster.</div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'approvals' && (
            <div className="bg-slate-900/40 p-8 rounded-[2.5rem] border border-slate-800 animate-in fade-in">
              <h3 className="text-xl font-black text-white mb-6 uppercase tracking-widest">Pending Faculty Verification</h3>
              {pendingFaculty.length === 0 ? (
                <div className="p-10 text-center border-2 border-dashed border-slate-800 rounded-3xl text-slate-600 font-bold uppercase tracking-widest">
                  No pending nodes for verification.
                </div>
              ) : (
                <div className="space-y-4">
                  {pendingFaculty.map(f => (
                    <div key={f.email} className="p-6 bg-slate-800/30 rounded-3xl border border-slate-700 flex justify-between items-center group">
                      <div>
                        <p className="text-sm font-black text-white">{f.name}</p>
                        <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mt-1">{f.email}</p>
                        <div className="flex gap-2 mt-2">
                           <span className="px-2 py-0.5 bg-indigo-500/10 text-indigo-400 text-[8px] font-black rounded uppercase border border-indigo-500/20">{f.department}</span>
                           <span className="px-2 py-0.5 bg-amber-500/10 text-amber-400 text-[8px] font-black rounded uppercase border border-amber-500/20">{f.course}</span>
                        </div>
                      </div>
                      <div className="flex gap-3">
                         <button onClick={() => approveFaculty(f.email)} className="bg-indigo-600 text-white px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-indigo-500 transition-all">Approve Node</button>
                         <button className="bg-slate-800 text-slate-500 px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest hover:text-rose-500 transition-all">Decline</button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'faculty' && (
            <div className="bg-slate-900/40 backdrop-blur-md p-8 rounded-[2.5rem] border border-slate-800 animate-in fade-in">
              <h3 className="text-xl font-black text-white mb-6 uppercase tracking-widest">Verified Faculty Hub</h3>
              <div className="space-y-4">
                {[1, 2, 3].map(i => (
                  <div key={i} className="p-4 bg-slate-800/30 rounded-2xl border border-slate-700 flex justify-between items-center group hover:bg-slate-800 transition-all">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-indigo-500/10 rounded-xl flex items-center justify-center text-indigo-400 font-black">F0{i}</div>
                      <div>
                        <p className="text-sm font-bold text-white">Professor {i === 1 ? 'Alan Turing' : i === 2 ? 'Grace Hopper' : 'John von Neumann'}</p>
                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Dept: Computer Science • Senior Research</p>
                      </div>
                    </div>
                    <button className="text-indigo-400 hover:text-white text-[10px] font-black uppercase tracking-widest transition-all" onClick={() => handleAction('Permissions Updated')}>Edit Node</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'department' && (
            <div className="bg-slate-900/40 p-8 rounded-[2.5rem] border border-slate-800 animate-in fade-in">
              <h3 className="text-xl font-black text-white mb-6 uppercase tracking-widest">Departmental Blueprint</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.values(Department).slice(0, 4).map(d => (
                  <div key={d} className="p-6 bg-slate-800/20 rounded-2xl border border-slate-800 hover:border-indigo-500 transition-all cursor-pointer group">
                    <div className="flex justify-between items-start mb-4">
                      <h4 className="font-black text-white text-sm uppercase">{d}</h4>
                      <i className="fas fa-layer-group text-slate-700 group-hover:text-indigo-500 transition-colors"></i>
                    </div>
                    <div className="flex space-x-4">
                      <div className="text-center">
                        <p className="text-xs font-black text-white">45</p>
                        <p className="text-[8px] text-slate-500 font-black uppercase">Staff</p>
                      </div>
                      <div className="text-center border-l border-slate-800 pl-4">
                        <p className="text-xs font-black text-white">650</p>
                        <p className="text-[8px] text-slate-500 font-black uppercase">Users</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'id-services' && (
            <div className="bg-slate-900/40 p-8 rounded-[2.5rem] border border-slate-800 animate-in fade-in">
               <h3 className="text-xl font-black text-white mb-6 uppercase tracking-widest">Digital ID & Certificate Services</h3>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 {[
                   { label: 'Bonafide Request', icon: 'fa-file-signature' },
                   { label: 'ID Card Re-issue', icon: 'fa-id-card' },
                   { label: 'Transfer Certificate', icon: 'fa-arrow-right-from-bracket' },
                   { label: 'Migration Certificate', icon: 'fa-passport' }
                 ].map(req => (
                   <button key={req.label} className="p-6 bg-slate-800/30 rounded-2xl border border-slate-700 hover:border-indigo-500/50 transition-all text-left group" onClick={() => handleAction(`${req.label} Transmitted`)}>
                      <div className="w-10 h-10 bg-indigo-500/10 rounded-xl flex items-center justify-center text-indigo-400 mb-4 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                        <i className={`fas ${req.icon}`}></i>
                      </div>
                      <p className="text-xs font-black text-white uppercase tracking-widest">{req.label}</p>
                      <p className="text-[9px] text-slate-500 font-bold mt-1">Status: Active Service</p>
                   </button>
                 ))}
               </div>
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="p-8 bg-indigo-600 rounded-[2.5rem] border border-indigo-500 shadow-xl shadow-indigo-600/20 text-white">
             <h4 className="text-lg font-black uppercase tracking-widest mb-6">College Snapshot</h4>
             <div className="space-y-6">
               <div className="flex justify-between items-center border-b border-white/10 pb-4">
                 <span className="text-[10px] font-black uppercase tracking-widest opacity-70">Student Nodes</span>
                 <span className="text-2xl font-black">2,410</span>
               </div>
               <div className="flex justify-between items-center border-b border-white/10 pb-4">
                 <span className="text-[10px] font-black uppercase tracking-widest opacity-70">Staff Nodes</span>
                 <span className="text-2xl font-black">182</span>
               </div>
               <div className="flex justify-between items-center">
                 <span className="text-[10px] font-black uppercase tracking-widest opacity-70">Certificates Pending</span>
                 <span className="text-2xl font-black text-amber-300">08</span>
               </div>
             </div>
          </div>
          <button className="w-full p-8 bg-slate-900/40 rounded-[2.5rem] border border-slate-800 text-center hover:bg-indigo-600/10 hover:border-indigo-500 transition-all group" onClick={() => handleAction('Fetching Live Analytics...')}>
             <i className="fas fa-chart-pie text-slate-700 text-4xl mb-4 group-hover:text-indigo-400"></i>
             <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest group-hover:text-white">Live Data Visualizer</p>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminServices;
