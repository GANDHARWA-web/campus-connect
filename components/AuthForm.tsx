
import React, { useState, useEffect } from 'react';
import { UserRole, Department, Course, User } from '../types';
import CreativeLogo from './CreativeLogo';
import { StorageService } from '../services/storageService';

interface AuthFormProps {
  onLogin: (user: User) => void;
}

const AuthForm: React.FC<AuthFormProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [role, setRole] = useState<UserRole>(UserRole.STUDENT);
  const [dept, setDept] = useState<Department>(Department.CSE);
  const [course, setCourse] = useState<Course>(Course.BTECH);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [passwordHint, setPasswordHint] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [error, setError] = useState('');
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 30;
      const y = (e.clientY / window.innerHeight - 0.5) * 30;
      setMousePos({ x, y });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (isLogin) {
      const user = StorageService.loginUser(email, password);
      if (user) {
        // Additionally verify degree matches for login
        if (user.role === UserRole.ADMIN || user.course === course) {
          onLogin(user);
        } else {
          setError(`This account is not registered under the ${course} program.`);
        }
      } else {
        setError('Authentication failure: Credentials mismatch or Node ID not found.');
      }
    } else {
      const newUser: User = {
        id: Math.random().toString(36).substr(2, 9),
        name,
        role,
        department: role === UserRole.ADMIN ? undefined : dept,
        course: role === UserRole.ADMIN ? undefined : course,
        email,
        passwordHint
      };
      
      const result = StorageService.registerUser({ ...newUser, password });
      if (result.success) {
        setIsLogin(true);
        alert(result.message + (role === UserRole.FACULTY ? " Note: Faculty accounts require Admin approval." : ""));
      } else {
        setError(result.message);
      }
    }
  };

  const courses = [
    { id: Course.BTECH, label: 'B.TECH', icon: 'fa-microchip', color: 'from-blue-500 to-indigo-600' },
    { id: Course.DIPLOMA, label: 'DIPLOMA', icon: 'fa-scroll', color: 'from-emerald-500 to-teal-600' },
    { id: Course.MBA, label: 'MBA', icon: 'fa-briefcase', color: 'from-amber-500 to-orange-600' },
    { id: Course.MTECH, label: 'M.TECH', icon: 'fa-atom', color: 'from-purple-500 to-violet-600' },
    { id: Course.PHARMACY, label: 'PHARMACY', icon: 'fa-capsules', color: 'from-rose-500 to-pink-600' },
  ];

  const roles = [
    { id: UserRole.STUDENT, label: 'Student' },
    { id: UserRole.FACULTY, label: 'Faculty' },
    { id: UserRole.HOD, label: 'HOD' },
    { id: UserRole.PRINCIPAL, label: 'Principal' },
    { id: UserRole.ADMIN, label: 'Admin Staff' },
  ];

  return (
    <div className="min-h-screen bg-[#020408] flex items-center justify-center p-6 relative overflow-hidden">
      <style>{`
        .glass-auth {
          background: rgba(13, 17, 23, 0.7);
          backdrop-filter: blur(40px);
          border: 1px solid rgba(255, 255, 255, 0.05);
          box-shadow: 0 50px 100px -20px rgba(0,0,0,0.8);
        }
        .course-card {
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
        .course-card:hover { transform: translateY(-5px) scale(1.02); }
      `}</style>

      {/* Decorative Orbs */}
      <div 
        className="absolute top-0 left-0 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2"
        style={{ transform: `translate(${-mousePos.x}px, ${-mousePos.y}px)` }}
      ></div>
      <div 
        className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px] translate-x-1/2 translate-y-1/2"
        style={{ transform: `translate(${mousePos.x}px, ${mousePos.y}px)` }}
      ></div>

      <div 
        className={`w-full ${isLogin ? 'max-w-4xl' : 'max-w-5xl'} glass-auth p-10 md:p-12 rounded-[3.5rem] relative z-10 transition-all duration-700`}
        style={{ transform: `rotateY(${mousePos.x * 0.1}deg) rotateX(${mousePos.y * -0.1}deg)` }}
      >
        <div className="text-center mb-8">
          <CreativeLogo size="lg" className="mx-auto mb-4" />
          <h1 className="text-3xl font-black text-white mb-2 tracking-tighter uppercase">Campus<span className="text-indigo-500">Connect</span></h1>
          <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.4em]">{isLogin ? 'Authentication Engine' : 'Node Enrollment Interface'}</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-rose-500/10 border border-rose-500/20 text-rose-500 text-xs font-bold rounded-2xl flex items-center space-x-3 animate-in zoom-in">
            <i className="fas fa-triangle-exclamation"></i>
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Toggle Login/Signup */}
          <div className="bg-black/40 p-1.5 rounded-2xl border border-white/5 flex gap-2 mb-8 max-w-md mx-auto">
            <button
              type="button"
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${isLogin ? 'bg-indigo-600 text-white shadow-xl' : 'text-slate-600 hover:text-white'}`}
            >
              Log In
            </button>
            <button
              type="button"
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${!isLogin ? 'bg-indigo-600 text-white shadow-xl' : 'text-slate-600 hover:text-white'}`}
            >
              Sign Up
            </button>
          </div>

          <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8`}>
            
            {/* Column 1: Core Identity */}
            <div className="space-y-4">
               <p className="text-[10px] font-black text-indigo-500 uppercase tracking-widest mb-2">Credentials</p>
               {!isLogin && (
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">Full Name</label>
                  <input required value={name} onChange={e => setName(e.target.value)} className="w-full bg-black/40 border border-white/10 rounded-2xl p-4 text-sm font-bold text-white outline-none focus:border-indigo-500 transition-all shadow-inner" placeholder="Your Legal Name" />
                </div>
              )}
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">Node Email</label>
                <input required type="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full bg-black/40 border border-white/10 rounded-2xl p-4 text-sm font-bold text-white outline-none focus:border-indigo-500 transition-all shadow-inner" placeholder="user@college.edu" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">Access Passkey</label>
                <input required type="password" value={password} onChange={e => setPassword(e.target.value)} className="w-full bg-black/40 border border-white/10 rounded-2xl p-4 text-sm font-bold text-white outline-none focus:border-indigo-500 transition-all shadow-inner" placeholder="••••••••" />
                {isLogin && (
                  <button 
                    type="button" 
                    onClick={() => {
                      const users = StorageService.getAllUsers();
                      const user = users[email];
                      if (user && user.passwordHint) {
                        alert(`Password Hint: ${user.passwordHint}`);
                      } else if (user) {
                        alert('No password hint set for this account.');
                      } else {
                        alert('Please enter your email first to see the hint.');
                      }
                    }}
                    className="text-[9px] font-black text-indigo-500 uppercase tracking-widest hover:text-indigo-400 transition-colors ml-1"
                  >
                    Forgot Password? (Show Hint)
                  </button>
                )}
              </div>
              {!isLogin && (
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">Password Hint</label>
                  <input required value={passwordHint} onChange={e => setPasswordHint(e.target.value)} className="w-full bg-black/40 border border-white/10 rounded-2xl p-4 text-sm font-bold text-white outline-none focus:border-indigo-500 transition-all shadow-inner" placeholder="e.g. My first pet's name" />
                </div>
              )}
              {!isLogin && (
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">Access Role</label>
                  <select value={role} onChange={e => setRole(e.target.value as UserRole)} className="w-full bg-black/40 border border-white/10 rounded-2xl p-4 text-sm font-bold text-white outline-none focus:border-indigo-500 transition-all appearance-none cursor-pointer">
                    {roles.map(r => <option key={r.id} value={r.id} className="bg-slate-900">{r.label}</option>)}
                  </select>
                </div>
              )}
            </div>

            {/* Column 2: Department & Logistics */}
            <div className={`space-y-4 ${role === UserRole.ADMIN && !isLogin ? 'opacity-40 pointer-events-none grayscale' : ''}`}>
              <p className="text-[10px] font-black text-indigo-500 uppercase tracking-widest mb-2">Campus Node Details</p>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">Department</label>
                <select 
                  disabled={role === UserRole.ADMIN && !isLogin}
                  value={dept} 
                  onChange={e => setDept(e.target.value as Department)} 
                  className="w-full bg-black/40 border border-white/10 rounded-2xl p-4 text-sm font-bold text-white outline-none focus:border-indigo-500 transition-all appearance-none cursor-pointer disabled:cursor-not-allowed"
                >
                  {Object.values(Department).map(d => <option key={d} value={d} className="bg-slate-900">{d}</option>)}
                </select>
              </div>
              
              {!isLogin && role === UserRole.FACULTY && (
                 <div className="p-5 bg-amber-500/10 border border-amber-500/20 rounded-3xl mt-4">
                    <p className="text-[10px] font-black text-amber-500 uppercase tracking-widest mb-1 flex items-center">
                      <i className="fas fa-shield-halved mr-2"></i> Security Node
                    </p>
                    <p className="text-[9px] text-slate-500 font-bold leading-relaxed">Faculty accounts are quarantined until manually verified by the Administrative board.</p>
                 </div>
              )}

              {isLogin && (
                <div className="p-5 bg-indigo-500/10 border border-indigo-500/20 rounded-3xl mt-4">
                  <p className="text-[10px] font-black text-indigo-500 uppercase tracking-widest mb-1 flex items-center">
                    <i className="fas fa-network-wired mr-2"></i> Gateway Verification
                  </p>
                  <p className="text-[9px] text-slate-500 font-bold leading-relaxed">Ensure you have selected the correct degree program on the right to sync with your database cluster.</p>
                </div>
              )}
            </div>

            {/* Column 3: Degree Blocks (Global) */}
            <div className={`space-y-4 ${role === UserRole.ADMIN && !isLogin ? 'opacity-40 pointer-events-none grayscale' : ''}`}>
              <p className="text-[10px] font-black text-indigo-500 uppercase tracking-widest mb-2">Degree Cluster</p>
              <div className="grid grid-cols-2 gap-3">
                {courses.map(c => (
                  <button
                    key={c.id}
                    type="button"
                    disabled={role === UserRole.ADMIN && !isLogin}
                    onClick={() => setCourse(c.id)}
                    className={`course-card p-4 rounded-[1.5rem] border text-left flex flex-col justify-between h-28 relative overflow-hidden group ${course === c.id ? 'border-indigo-500 bg-indigo-500/10 shadow-[0_0_20px_rgba(79,70,229,0.1)]' : 'border-white/5 bg-black/20 hover:border-white/10'} disabled:cursor-not-allowed`}
                  >
                    <div className={`w-8 h-8 rounded-xl bg-gradient-to-tr ${c.color} flex items-center justify-center text-white text-xs mb-2 shadow-lg transition-transform group-hover:rotate-12`}>
                      <i className={`fas ${c.icon}`}></i>
                    </div>
                    <span className={`text-[11px] font-black tracking-widest uppercase ${course === c.id ? 'text-white' : 'text-slate-600'}`}>{c.label}</span>
                    {course === c.id && (
                      <div className="absolute top-4 right-4 text-indigo-500 animate-in zoom-in">
                        <i className="fas fa-check-circle text-xs"></i>
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex justify-center mt-10">
            <button 
              type="submit" 
              className="w-full md:w-80 bg-indigo-600 text-white py-5 rounded-[2rem] font-black text-xs uppercase tracking-[0.3em] shadow-2xl shadow-indigo-600/40 hover:bg-indigo-500 transition-all active:scale-95 flex items-center justify-center space-x-3"
            >
              <span>{isLogin ? 'SYNC SESSION' : 'INITIALIZE NODE'}</span>
              <i className="fas fa-arrow-right text-[10px]"></i>
            </button>
          </div>
        </form>

        <p className="mt-8 text-center text-[9px] font-black text-slate-800 uppercase tracking-[0.4em]">
          Secure Campus Protocol • Node-Level Encryption Verified
        </p>
      </div>
    </div>
  );
};

export default AuthForm;
