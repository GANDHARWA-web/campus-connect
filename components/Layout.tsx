
import React, { useState } from 'react';
import { UserRole, User } from '../types';
import CreativeLogo from './CreativeLogo';

interface LayoutProps {
  children: React.ReactNode;
  user: User;
  onLogout: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onBack: () => void;
  canGoBack: boolean;
}

const Layout: React.FC<LayoutProps> = ({ children, user, onLogout, activeTab, setActiveTab, onBack, canGoBack }) => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  const menuGroups = [
    {
      name: 'System',
      items: [
        { id: 'dashboard', label: 'Dashboard', icon: 'fa-house' },
        ...(user.role !== UserRole.ADMIN ? [{ id: 'notices', label: 'Communication', icon: 'fa-bullhorn' }] : []),
      ]
    },
    ...(user.role !== UserRole.ADMIN ? [
      {
        name: 'Academic',
        items: [
          { id: 'academic', label: 'Academic Services', icon: 'fa-user-graduate' },
          { id: 'resources', label: 'Study Materials', icon: 'fa-book-atlas' },
        ]
      }
    ] : []),
    {
      name: 'Governance',
      items: [
        ...([UserRole.PRINCIPAL, UserRole.ADMIN].includes(user.role) ? [{ id: 'admin-services', label: 'Administration', icon: 'fa-building-columns' }] : []),
        { id: 'financials', label: 'Financial Services', icon: 'fa-wallet' },
      ]
    },
    ...(user.role === UserRole.STUDENT ? [
      {
        name: 'Campus Life',
        items: [
          { id: 'library', label: 'Library Services', icon: 'fa-book' },
          { id: 'hostel', label: 'Hostel & Transport', icon: 'fa-bus-simple' },
          { id: 'support', label: 'Student Utilities', icon: 'fa-toolbox' },
          { id: 'lostfound', label: 'Lost & Found', icon: 'fa-box-open' },
        ]
      },
      {
        name: 'Professional',
        items: [
          { id: 'placements', label: 'Placement & Career', icon: 'fa-briefcase' },
          { id: 'vault', label: 'Digital Documents', icon: 'fa-file-shield' },
        ]
      }
    ] : user.role !== UserRole.ADMIN ? [
      {
        name: 'Campus Life',
        items: [
          { id: 'library', label: 'Library Services', icon: 'fa-book' },
          { id: 'lostfound', label: 'Lost & Found', icon: 'fa-box-open' },
        ]
      },
      {
        name: 'Professional',
        items: [
          { id: 'vault', label: 'Digital Documents', icon: 'fa-file-shield' },
        ]
      }
    ] : []),
    {
      name: 'Information',
      items: [
        { id: 'about', label: 'Help & Support / About Us', icon: 'fa-circle-info' },
      ]
    }
  ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-brand-dark">
      {/* Mobile Header */}
      <div className="md:hidden bg-[#0c0f16] p-4 flex justify-between items-center text-white border-b border-slate-800 z-[60]">
        <div className="flex items-center space-x-2">
          <CreativeLogo size="sm" />
          <h1 className="text-lg font-black tracking-tight">C-Connect</h1>
        </div>
        <button onClick={() => setSidebarOpen(!isSidebarOpen)} className="w-10 h-10 flex items-center justify-center rounded-xl bg-slate-800">
          <i className={`fas ${isSidebarOpen ? 'fa-times' : 'fa-bars'}`}></i>
        </button>
      </div>

      {/* Sidebar Overlay */}
      {isSidebarOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[45] md:hidden" onClick={() => setSidebarOpen(false)}></div>
      )}

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-72 bg-[#0c0f16]/95 backdrop-blur-2xl border-r border-slate-800 text-slate-300 transform transition-transform duration-500 ease-in-out
        md:relative md:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        flex flex-col h-screen overflow-hidden
      `}>
        <div className="p-8 pb-4 shrink-0">
          <div className="flex items-center space-x-4 mb-8">
            <CreativeLogo size="md" />
            <h1 className="text-xl font-black text-white tracking-tighter uppercase">Campus<span className="text-indigo-500">Connect</span></h1>
          </div>
        </div>
        
        <nav className="flex-1 overflow-y-auto px-6 space-y-6 custom-scroll pb-10">
          {menuGroups.map((group) => (
            <div key={group.name} className="space-y-1">
              <p className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] px-3 mb-2">{group.name}</p>
              {group.items.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 group ${
                    activeTab === item.id 
                      ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30' 
                      : 'hover:bg-slate-800/50 text-slate-500 hover:text-white'
                  }`}
                >
                  <i className={`fas ${item.icon} w-5 text-sm ${activeTab === item.id ? 'scale-110' : 'opacity-60 group-hover:opacity-100'}`}></i>
                  <span className="font-bold text-[11px] uppercase tracking-widest">{item.label}</span>
                </button>
              ))}
            </div>
          ))}
        </nav>

        <div className="p-6 shrink-0 border-t border-slate-800 bg-[#0c0f16]">
          <div className="flex items-center space-x-3 mb-4 p-3 bg-slate-900/50 rounded-2xl border border-slate-800">
            <div className="w-10 h-10 bg-indigo-500/10 rounded-xl flex items-center justify-center text-indigo-400 border border-indigo-500/20">
              <i className="fas fa-user-circle"></i>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-white truncate">{user.name}</p>
              <p className="text-[9px] text-slate-500 font-black uppercase tracking-widest">{user.role}</p>
            </div>
          </div>
          <button 
            onClick={onLogout}
            className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white font-black text-[10px] uppercase tracking-widest rounded-xl transition-all"
          >
            <i className="fas fa-sign-out-alt"></i>
            <span>Log Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto bg-[#05070a]">
        <div className="max-w-7xl mx-auto">
          {canGoBack && (
            <button 
              onClick={onBack}
              className="mb-6 flex items-center space-x-2 text-slate-500 hover:text-indigo-400 transition-colors group"
            >
              <div className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center group-hover:border-indigo-500/50 group-hover:bg-indigo-500/10 transition-all">
                <i className="fas fa-arrow-left text-xs"></i>
              </div>
              <span className="text-[10px] font-black uppercase tracking-[0.2em]">Go Back</span>
            </button>
          )}
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
