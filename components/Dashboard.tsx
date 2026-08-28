
import React, { useState, useEffect } from 'react';
import { User, UserRole, Notice, Course, Department } from '../types';
import { StorageService } from '../services/storageService';
import Modal from './Modal';

interface DashboardProps {
  user: User;
  onNavigate: (tab: string) => void;
  notices: Notice[];
  lostItemsCount: number;
  resourcesCount: number;
  adminCourse?: Course;
  adminDept?: Department;
  onAdminClusterChange?: (course: Course, dept: Department) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ 
  user, 
  onNavigate, 
  notices, 
  lostItemsCount, 
  resourcesCount,
  adminCourse,
  adminDept,
  onAdminClusterChange
}) => {
  const [alerts, setAlerts] = useState<{ id: string; message: string; course: Course }[]>([]);
  const [isAlertModalOpen, setIsAlertModalOpen] = useState(false);
  const [alertMsg, setAlertMsg] = useState('');

  const [feeStats, setFeeStats] = useState({ collectionRate: 0, studentDue: 0 });

  const syncFeeStats = React.useCallback(() => {
    if (user.role === UserRole.STUDENT) {
      const record = StorageService.getFeeRecord(user.id);
      setFeeStats({ collectionRate: 0, studentDue: record.totalFee - record.paidFee });
    } else if ([UserRole.ADMIN, UserRole.PRINCIPAL, UserRole.HOD].includes(user.role)) {
      const allUsers = StorageService.getAllUsers();
      const allRecords = StorageService.getAllFeeRecords();
      const students = Object.values(allUsers).filter(u => {
        if (u.role !== UserRole.STUDENT) return false;
        if (user.role === UserRole.ADMIN) {
          return u.course === adminCourse && u.department === adminDept;
        }
        if (user.role === UserRole.HOD) {
          return u.department === user.department;
        }
        return true; // Principal sees all
      });

      const totalExpected = students.length * 85000;
      let totalCollected = 0;
      students.forEach(s => {
        const record = allRecords[s.id];
        if (record) totalCollected += record.paidFee;
      });

      const rate = totalExpected > 0 ? (totalCollected / totalExpected) * 100 : 0;
      setFeeStats({ collectionRate: rate, studentDue: 0 });
    }
  }, [user.id, user.role, user.department, adminCourse, adminDept]);

  const [isHintModalOpen, setIsHintModalOpen] = useState(false);
  const [newHint, setNewHint] = useState(user.passwordHint || '');

  const handleUpdateHint = (e: React.FormEvent) => {
    e.preventDefault();
    StorageService.updateUserProfile(user.email, { passwordHint: newHint });
    setIsHintModalOpen(false);
    alert("SECURITY: Password hint node has been updated and synchronized.");
  };

  const syncAlerts = React.useCallback(() => {
    const allAlerts = StorageService.getAlerts();
    // Show alerts for user's course or global alerts
    // For Admin, use the selected course
    const courseToFilter = user.role === UserRole.ADMIN ? adminCourse : user.course;
    setAlerts(allAlerts.filter(a => !a.course || a.course === courseToFilter));
  }, [user.course, user.role, adminCourse]);

  useEffect(() => {
    syncAlerts();
    syncFeeStats();
    window.addEventListener('storage_update', syncAlerts);
    window.addEventListener('storage_update', syncFeeStats);
    return () => {
      window.removeEventListener('storage_update', syncAlerts);
      window.removeEventListener('storage_update', syncFeeStats);
    };
  }, [syncAlerts, syncFeeStats]);

  const handlePublishAlert = (e: React.FormEvent) => {
    e.preventDefault();
    if (!alertMsg.trim()) return;
    
    // Admin publishes for the selected course
    StorageService.saveAlert({
      id: Date.now().toString(),
      message: alertMsg,
      course: (user.role === UserRole.ADMIN ? adminCourse : user.course) as Course
    });
    
    setAlertMsg('');
    setIsAlertModalOpen(false);
    syncAlerts();
    alert("SYSTEM: Emergency broadcast has been synchronized across all active nodes in the " + (user.role === UserRole.ADMIN ? adminCourse : user.course) + " cluster.");
  };

  const filteredNotices = notices.filter(n => {
    // Admin sees everything targeted at Principal or Admin, and they see all courses
    const isTargetRole = n.targetRoles.includes(user.role) || 
                        (user.role === UserRole.ADMIN && n.targetRoles.includes(UserRole.PRINCIPAL));
    
    // Admin is global and sees all courses, but we filter by selected course for the feed
    const courseToFilter = user.role === UserRole.ADMIN ? adminCourse : user.course;
    const isTargetCourse = !n.targetCourses.length || n.targetCourses.includes(courseToFilter!);

    // Targeted notices: If targetUserId is set, it MUST match current user
    const isTargetedToMe = !n.targetUserId || n.targetUserId === user.id;

    return isTargetRole && isTargetCourse && isTargetedToMe;
  }).slice(0, 3);

  const getStats = () => {
    const baseStats = [
      { id: 'notices', label: 'Broadcasts', value: notices.length.toString(), icon: 'fa-bullhorn', color: 'bg-indigo-600', info: 'Communication Hub: View official announcements, circulars, and events synchronized by the administration.' },
    ];

    if (user.role === UserRole.STUDENT) {
      return [
        ...baseStats,
        { id: 'academic', label: 'Attendance', value: '92%', icon: 'fa-chart-pie', color: 'bg-emerald-600', info: 'Academic Logs: Track your real-time presence across all registered course modules.' },
        { id: 'financials', label: 'Fees Due', value: `₹${(feeStats.studentDue / 1000).toFixed(0)}K`, icon: 'fa-indian-rupee-sign', color: 'bg-rose-600', info: 'Financial Ledger: Monitor outstanding tuition, hostel, and miscellaneous fee commitments.' },
        { id: 'placements', label: 'Drives', value: '12', icon: 'fa-briefcase', color: 'bg-amber-600', info: 'Career Matrix: Access recruitment opportunities from industry-leading organizations.' },
      ];
    } else if (user.role === UserRole.ADMIN) {
      return [
        { id: 'admin-services', label: 'Approvals', value: '08', icon: 'fa-user-clock', color: 'bg-amber-600', info: 'Node Governance: Review and authorize new faculty credentials.' },
        { id: 'financials', label: 'Fee Oversight', value: `${feeStats.collectionRate.toFixed(1)}%`, icon: 'fa-indian-rupee-sign', color: 'bg-emerald-600', info: 'Financial Ledger: Monitor student fee commitments and collection.' },
        { id: 'notices', label: 'Broadcasts', value: notices.length.toString(), icon: 'fa-bullhorn', color: 'bg-indigo-600', info: 'Communication Hub: View and moderate official announcements.' },
      ];
    } else if (user.role === UserRole.FACULTY) {
      return [
        ...baseStats,
        { id: 'academic', label: 'Classes', value: '04', icon: 'fa-calendar-check', color: 'bg-blue-600', info: 'LMS Gateway: Manage student attendance, gradebooks, and daily lecture cycles.' },
        { id: 'resources', label: 'Uploads', value: resourcesCount.toString(), icon: 'fa-cloud-arrow-up', color: 'bg-violet-600', info: 'Resource Cloud: Synchronize digital study materials and research papers with your students.' },
        { id: 'support', label: 'Tickets', value: '02', icon: 'fa-headset', color: 'bg-slate-600', info: 'Infrastructure Node: Report and track maintenance or technical issues within your department.' },
      ];
    } else {
      // Principal/HOD - Governance focus
      const governanceStats = [
        ...baseStats,
        { id: 'faculty', label: 'Staff Count', value: '45', icon: 'fa-chalkboard-user', color: 'bg-emerald-600', info: 'Human Capital: Manage the verified directory of all departmental and collegiate staff.' },
        { id: 'financials', label: 'Fee Oversight', value: `${feeStats.collectionRate.toFixed(1)}%`, icon: 'fa-chart-line', color: 'bg-indigo-500', info: 'Financial Oversight: Review departmental budget utilization and fee collection efficiency.' },
      ];

      if ([UserRole.PRINCIPAL, UserRole.ADMIN].includes(user.role)) {
        governanceStats.splice(1, 0, { id: 'admin-services', label: 'Pending Approvals', value: '08', icon: 'fa-user-clock', color: 'bg-amber-500', info: 'Node Governance: Review and authorize new faculty credentials and administrative requests.' });
      }

      return governanceStats;
    }
  };

  const stats = getStats();

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {/* Admin Cluster Selection */}
      {user.role === UserRole.ADMIN && (
        <div className="bg-slate-900/40 backdrop-blur-xl p-8 rounded-[2.5rem] border border-slate-800 flex flex-col md:flex-row items-center gap-6">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center text-white">
              <i className="fas fa-sliders"></i>
            </div>
            <div>
              <p className="text-[10px] font-black text-indigo-500 uppercase tracking-widest">Cluster Filter</p>
              <p className="text-sm font-bold text-white">Synchronize Viewport</p>
            </div>
          </div>
          <div className="flex flex-1 gap-4 w-full">
            <select 
              value={adminCourse} 
              onChange={(e) => onAdminClusterChange?.(e.target.value as Course, adminDept!)}
              className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-xs font-black text-white outline-none focus:border-indigo-500"
            >
              {Object.values(Course).map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <select 
              value={adminDept} 
              onChange={(e) => onAdminClusterChange?.(adminCourse!, e.target.value as Department)}
              className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-xs font-black text-white outline-none focus:border-indigo-500"
            >
              {Object.values(Department).map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
        </div>
      )}

      {/* Principal & Admin Administrative Control */}
      {[UserRole.PRINCIPAL, UserRole.ADMIN].includes(user.role) && (
        <div className="bg-gradient-to-r from-amber-600/10 to-transparent border border-amber-500/20 p-8 rounded-[2.5rem] flex flex-col md:flex-row items-center justify-between gap-6 group relative overflow-hidden">
          <div className="flex items-center space-x-6 relative z-10">
            <div className="w-16 h-16 bg-amber-600 rounded-2xl flex items-center justify-center text-white text-2xl shadow-2xl shadow-amber-600/30 group-hover:rotate-12 transition-transform">
              <i className="fas fa-tower-broadcast"></i>
            </div>
            <div>
              <h3 className="text-xl font-black text-amber-500 uppercase tracking-widest">Global Broadcast Terminal</h3>
              <p className="text-sm font-medium text-slate-400">Deploy high-priority alerts to the entire {user.role === UserRole.ADMIN ? adminCourse : user.course} cluster nodes.</p>
            </div>
          </div>
          <button 
            onClick={() => {
              alert("ADMIN PROTOCOL: Accessing high-priority emergency broadcast interface.");
              setIsAlertModalOpen(true);
            }}
            className="bg-amber-600 text-white px-10 py-4 rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:bg-amber-500 transition-all shadow-xl shadow-amber-600/20 active:scale-95"
          >
            Enter Alert Message
          </button>
          <i className="fas fa-shield-halved absolute -bottom-10 -right-10 text-[10rem] text-amber-500/5 rotate-12"></i>
        </div>
      )}

      {/* Emergency Alert Display */}
      {alerts.length > 0 && (
        <div className="space-y-4">
          {alerts.map(a => (
            <div key={a.id} className="bg-rose-600/10 border border-rose-500/30 p-5 rounded-3xl flex items-center justify-between group animate-pulse">
              <div className="flex items-center space-x-5">
                <div className="w-12 h-12 bg-rose-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-rose-600/30">
                  <i className="fas fa-triangle-exclamation"></i>
                </div>
                <div>
                  <p className="text-[10px] font-black text-rose-500 uppercase tracking-widest mb-1">High-Authority Broadcast</p>
                  <p className="text-lg font-black text-white leading-tight">{a.message}</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <button 
                  onClick={() => alert("PROTOCOL DETAIL: This message was authorized by the Office of the Principal. Requirement: Instant compliance.")}
                  className="text-xs font-black text-rose-500 uppercase tracking-widest hover:text-white transition-colors"
                >
                  Access Protocol
                </button>
                {/* Principal & Admin can purge alerts */}
                {[UserRole.PRINCIPAL, UserRole.ADMIN].includes(user.role) && (
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      if (window.confirm("ADMIN ACTION: Purge this emergency broadcast from the campus net?")) {
                        StorageService.deleteAlert(a.id);
                        syncAlerts();
                        alert("SUCCESS: Emergency broadcast purged.");
                      }
                    }}
                    className="w-10 h-10 bg-rose-500/20 text-rose-500 rounded-lg flex items-center justify-center hover:bg-rose-500 hover:text-white transition-all border border-rose-500/30 z-30"
                    title="Purge Alert"
                  >
                    <i className="fas fa-trash-can"></i>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Hero Welcome Node */}
      <div className="relative overflow-hidden bg-gradient-to-tr from-[#0c0f16] to-[#1a1f2e] p-12 rounded-[3.5rem] border border-slate-800 shadow-3xl">
        <div className="relative z-10">
          <div className="inline-block px-4 py-1.5 bg-indigo-500/20 rounded-full border border-indigo-500/30 text-indigo-400 text-[10px] font-black uppercase tracking-widest mb-8">
             <i className="fas fa-network-wired mr-2"></i> Campus Synchronization: Operational
          </div>
          <h2 className="text-5xl md:text-6xl font-black text-white mb-6 leading-none tracking-tighter">
            {user.role === UserRole.ADMIN ? 'Admin ' : 'Unified '}
            <span className="text-indigo-500">Node</span> Interface.
          </h2>
          <p className="text-slate-400 text-xl font-medium leading-relaxed max-w-2xl">
            {user.role === UserRole.ADMIN 
              ? 'Oversee campus governance, manage student financials, and deploy emergency broadcasts.' 
              : 'Manage academics, finances, and governance through a single synchronized gateway.'}
            Welcome back, <span className="text-white">{user.name}</span>.
          </p>
        </div>
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px]"></div>
      </div>

      {/* Interactive Stats Matrix */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <button 
            key={i} 
            onClick={() => {
               alert("MODULE INFO: " + stat.info);
               onNavigate(stat.id);
            }}
            className="bg-slate-900/60 backdrop-blur-xl p-10 rounded-[2.5rem] border border-slate-800/50 transition-all duration-500 transform hover:-translate-y-3 hover:bg-slate-800/80 group shadow-2xl text-left"
          >
            <div className="flex items-center justify-between mb-8">
              <div className={`${stat.color} w-16 h-16 rounded-[1.5rem] flex items-center justify-center text-white shadow-2xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                <i className={`fas ${stat.icon} text-3xl`}></i>
              </div>
              <span className="text-4xl font-black text-white opacity-80 group-hover:opacity-100 transition-opacity">{stat.value}</span>
            </div>
            <p className="text-slate-500 font-black uppercase tracking-[0.2em] text-[10px] mb-1">{stat.label}</p>
            <p className="text-slate-400 text-[9px] font-bold line-clamp-1 opacity-0 group-hover:opacity-100 transition-opacity">Click to synchronize node</p>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-slate-900/40 backdrop-blur-md rounded-[3rem] border border-slate-800 overflow-hidden shadow-2xl">
          <div className="p-10 border-b border-slate-800 flex justify-between items-center">
            <h3 className="text-2xl font-black text-white uppercase tracking-widest">Recent Node Feed</h3>
            <button onClick={() => { alert("FEED INFO: This stream displays the latest broadcasted notices for your degree and role."); onNavigate('notices'); }} className="text-indigo-400 font-black text-[10px] uppercase tracking-widest hover:text-white transition-colors">View All Feed</button>
          </div>
          <div className="p-10 space-y-6">
            {filteredNotices.length > 0 ? filteredNotices.map((notice) => (
              <div key={notice.id} onClick={() => onNavigate('notices')} className="p-6 rounded-3xl border border-slate-800/50 bg-slate-800/10 hover:bg-indigo-600/5 hover:border-indigo-500/30 transition-all cursor-pointer group flex items-start gap-6">
                <div className="w-14 h-14 rounded-2xl bg-slate-800 flex items-center justify-center text-indigo-500 group-hover:bg-indigo-600 group-hover:text-white transition-all shrink-0 shadow-inner">
                  <i className="fas fa-bullhorn text-xl"></i>
                </div>
                <div className="flex-1">
                  <h4 className="font-black text-white text-xl group-hover:text-indigo-400 transition-colors mb-2 uppercase tracking-tight">{notice.title}</h4>
                  <p className="text-sm text-slate-500 font-medium line-clamp-1">{notice.content}</p>
                </div>
                <i className="fas fa-chevron-right text-slate-700 group-hover:text-indigo-500 self-center"></i>
              </div>
            )) : (
               <div className="p-16 text-center text-slate-700 font-black uppercase tracking-[0.3em] border-2 border-dashed border-slate-800/50 rounded-[2.5rem]">Null Data Synchronized</div>
            )}
          </div>
        </div>

        <div className="bg-slate-900/40 backdrop-blur-md rounded-[3rem] border border-slate-800 p-10 shadow-2xl text-center flex flex-col justify-between">
          <div>
            {user.role !== UserRole.ADMIN && (
              <>
                <h3 className="text-xl font-black text-white mb-10 uppercase tracking-widest">Global Quicklinks</h3>
                <div className="space-y-4">
                  <button 
                    onClick={() => { alert("QUICKLINK: Synchronizing your secure digital certificate and fee receipt vault."); onNavigate('vault'); }} 
                    className="w-full p-6 rounded-[1.5rem] bg-indigo-600 text-white flex items-center justify-between group hover:scale-[1.02] transition-all shadow-2xl shadow-indigo-600/20"
                  >
                    <div className="flex items-center space-x-5">
                      <i className="fas fa-file-shield text-3xl"></i>
                      <span className="font-black text-[11px] uppercase tracking-[0.2em]">Access Vault</span>
                    </div>
                    <i className="fas fa-arrow-right text-sm"></i>
                  </button>
                  <button 
                    onClick={() => { alert("QUICKLINK: Accessing synchronized academic timetable and lecture schedule."); onNavigate('academic'); }} 
                    className="w-full p-6 rounded-[1.5rem] bg-slate-800/60 text-slate-300 flex items-center justify-between group hover:bg-slate-700 transition-all border border-slate-700/50"
                  >
                    <div className="flex items-center space-x-5">
                      <i className="fas fa-calendar-day text-3xl opacity-60"></i>
                      <span className="font-black text-[11px] uppercase tracking-[0.2em]">{user.role === UserRole.STUDENT ? 'Timetable Sync' : 'Lecture Management'}</span>
                    </div>
                    <i className="fas fa-arrow-right text-sm"></i>
                  </button>
                </div>
              </>
            )}
            
            <div className={`${user.role === UserRole.ADMIN ? '' : 'mt-12'} p-8 bg-indigo-600/5 rounded-[2.5rem] border border-indigo-500/20 relative overflow-hidden group text-center`}>
               <p className="text-[10px] font-black text-indigo-500 uppercase tracking-widest mb-4">Identity Fingerprint</p>
               <p className="text-white font-black text-xl mb-1 truncate">{user.name}</p>
               <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-6">Cluster: {user.department || 'Administration'}</p>
               <div className="flex justify-center space-x-3">
                  {user.course && <span className="px-3 py-1.5 bg-indigo-600 text-white text-[9px] font-black rounded-lg uppercase tracking-wider">{user.course}</span>}
                  <span className="px-3 py-1.5 bg-slate-800 text-slate-400 text-[9px] font-black rounded-lg uppercase tracking-wider">{user.role}</span>
               </div>
               <i className="fas fa-fingerprint absolute -bottom-4 -right-4 text-6xl text-indigo-500/10 group-hover:scale-110 transition-transform"></i>
            </div>

            <div className="mt-8 p-8 bg-emerald-600/5 rounded-[2.5rem] border border-emerald-500/20 relative overflow-hidden group text-left">
               <p className="text-[10px] font-black text-emerald-500 uppercase tracking-widest mb-4">Security Node</p>
               <div className="flex items-center justify-between mb-4">
                 <div className="flex items-center space-x-3">
                   <div className="w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-500 border border-emerald-500/20">
                     <i className="fas fa-key text-lg"></i>
                   </div>
                   <div>
                     <p className="text-white font-black text-sm uppercase tracking-tight">Access Hint</p>
                     <p className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">Recovery Protocol</p>
                   </div>
                 </div>
                 <button 
                   onClick={() => setIsHintModalOpen(true)}
                   className="w-10 h-10 bg-emerald-500/20 text-emerald-500 rounded-xl flex items-center justify-center hover:bg-emerald-500 hover:text-white transition-all border border-emerald-500/30"
                   title="Update Hint"
                 >
                   <i className="fas fa-pen-to-square"></i>
                 </button>
               </div>
               <div className="p-4 bg-black/20 rounded-2xl border border-white/5">
                 <p className="text-[10px] text-slate-400 font-mono italic">
                   {user.passwordHint ? `"${user.passwordHint}"` : 'No recovery hint synchronized.'}
                 </p>
               </div>
               <i className="fas fa-shield-check absolute -bottom-4 -right-4 text-6xl text-emerald-500/10 group-hover:scale-110 transition-transform"></i>
            </div>
          </div>
        </div>
      </div>

      {/* Password Hint Modal */}
      <Modal isOpen={isHintModalOpen} onClose={() => setIsHintModalOpen(false)} title="Security Hint Configuration">
        <form onSubmit={handleUpdateHint} className="space-y-8">
          <div className="p-6 bg-slate-50 rounded-3xl border border-slate-200">
             <p className="text-xs text-slate-600 font-bold leading-relaxed mb-1">Update your password recovery hint. This will be displayed on the login gateway if you lose access to your node.</p>
          </div>
          <div className="space-y-3">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">New Recovery Hint</label>
            <input 
              required 
              type="text"
              value={newHint} 
              onChange={(e) => setNewHint(e.target.value)} 
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-8 py-6 text-slate-900 font-black text-lg outline-none focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all shadow-inner" 
              placeholder="e.g. My first pet's name" 
            />
          </div>
          <button 
            type="submit" 
            className="w-full bg-emerald-600 text-white py-6 rounded-[2rem] font-black text-xs uppercase tracking-[0.3em] shadow-2xl shadow-emerald-600/40 hover:bg-emerald-500 transition-all active:scale-95 flex items-center justify-center space-x-4"
          >
            <i className="fas fa-sync"></i>
            <span>Synchronize Hint</span>
          </button>
        </form>
      </Modal>

      {/* Emergency Broadcast Modal */}
      <Modal isOpen={isAlertModalOpen} onClose={() => setIsAlertModalOpen(false)} title="System Broadcast Terminal">
        <form onSubmit={handlePublishAlert} className="space-y-8">
          <div className="p-6 bg-slate-50 rounded-3xl border border-slate-200">
             <p className="text-xs text-slate-600 font-bold leading-relaxed mb-1">Attention {user.role}: Broadcasting emergency alerts impacts all cluster users instantly. Use strictly for critical academic or facility updates.</p>
          </div>
          <div className="space-y-3">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Emergency Message Payload</label>
            <textarea 
              required 
              rows={5} 
              value={alertMsg} 
              onChange={(e) => setAlertMsg(e.target.value)} 
              className="w-full bg-slate-50 border border-slate-200 rounded-3xl px-8 py-6 text-slate-900 font-black text-lg outline-none focus:ring-4 focus:ring-amber-500/20 focus:border-amber-500 transition-all resize-none shadow-inner" 
              placeholder="e.g. COLLEGE HOLIDAY: Due to local festival, all academic nodes are offline tomorrow." 
            />
          </div>
          <button 
            type="submit" 
            className="w-full bg-amber-600 text-white py-6 rounded-[2rem] font-black text-xs uppercase tracking-[0.3em] shadow-2xl shadow-amber-600/40 hover:bg-amber-500 transition-all active:scale-95 flex items-center justify-center space-x-4"
          >
            <i className="fas fa-paper-plane"></i>
            <span>Initialize Broadcast</span>
          </button>
        </form>
      </Modal>
    </div>
  );
};

export default Dashboard;
