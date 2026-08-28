
import React, { useState, useEffect } from 'react';
import { User, UserRole, Department, Course, Notice, LostItem, Resource } from './types';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import NoticeBoard from './components/NoticeBoard';
import LostFound from './components/LostFound';
import FacultyDirectory from './components/FacultyDirectory';
import ResourceSharing from './components/ResourceSharing';
import ChatWidget from './components/ChatWidget';
import SplashScreen from './components/SplashScreen';
import AuthForm from './components/AuthForm';
import Notes from './components/Notes';
import Financials from './components/Financials';
import AcademicServices from './components/AcademicServices';
import Library from './components/Library';
import HostelTransport from './components/HostelTransport';
import Placements from './components/Placements';
import AdminServices from './components/AdminServices';
import DigitalVault from './components/DigitalVault';
import SupportCenter from './components/SupportCenter';
import AboutUs from './components/AboutUs';
import { StorageService } from './services/storageService';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [history, setHistory] = useState<string[]>([]);
  const [showSplash, setShowSplash] = useState(true);

  // Admin Cluster Selection (Global for Admin)
  const [adminCourse, setAdminCourse] = useState<Course>(Course.BTECH);
  const [adminDept, setAdminDept] = useState<Department>(Department.CSE);

  const handleNavigate = (tab: string) => {
    if (tab !== activeTab) {
      setHistory(prev => [...prev, activeTab]);
      setActiveTab(tab);
    }
  };

  const handleBack = () => {
    if (history.length > 0) {
      const prevTab = history[history.length - 1];
      setHistory(prev => prev.slice(0, -1));
      setActiveTab(prevTab);
    }
  };

  // Global Shared States
  const [notices, setNotices] = useState<Notice[]>([]);
  const [lostItems, setLostItems] = useState<LostItem[]>([]);
  const [resources, setResources] = useState<Resource[]>([]);

  const syncDatabase = () => {
    setNotices(StorageService.getNotices());
    setLostItems(StorageService.getLostItems());
    setResources(StorageService.getResources());
    
    // Also re-verify current user approval state
    if (user) {
      const freshUser = StorageService.getCurrentUser();
      if (freshUser && freshUser.isApproved !== user.isApproved) {
        setUser(freshUser);
      }
    }
  };

  useEffect(() => {
    // Check for persistent session on mount
    const savedUser = StorageService.getCurrentUser();
    if (savedUser) {
      setUser(savedUser);
    }

    syncDatabase();
    window.addEventListener('storage_update', syncDatabase);
    return () => window.removeEventListener('storage_update', syncDatabase);
  }, [user?.email]);

  const handleLogout = () => {
    StorageService.logoutUser();
    setUser(null);
    setHistory([]);
    setActiveTab('dashboard');
  };

  if (showSplash) {
    return <SplashScreen onComplete={() => setShowSplash(false)} />;
  }

  if (!user) {
    return <AuthForm onLogin={setUser} />;
  }

  // Handle Unapproved Faculty state
  if (user.role === UserRole.FACULTY && !user.isApproved) {
    return (
      <div className="min-h-screen bg-[#020408] flex items-center justify-center p-6 text-center">
         <div className="max-w-md bg-[#0c0f16] border border-slate-800 p-12 rounded-[3.5rem] shadow-2xl animate-in zoom-in">
            <div className="w-20 h-20 bg-amber-500/10 text-amber-500 rounded-3xl flex items-center justify-center text-3xl mx-auto mb-8 border border-amber-500/20">
               <i className="fas fa-user-clock"></i>
            </div>
            <h2 className="text-3xl font-black text-white uppercase tracking-tighter mb-4">Node Pending Verification</h2>
            <p className="text-slate-400 font-medium text-lg leading-relaxed mb-10">Your Faculty node has been registered. An Admin (Principal/HOD) must verify your credentials before full campus access is granted.</p>
            <div className="space-y-4">
               <button onClick={syncDatabase} className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-black uppercase tracking-widest hover:bg-indigo-500 transition-all">Check Approval Status</button>
               <button onClick={handleLogout} className="w-full bg-slate-800 text-slate-500 py-4 rounded-2xl font-black uppercase tracking-widest hover:text-white transition-all">Log Out</button>
            </div>
         </div>
      </div>
    );
  }

  const renderContent = () => {
    const commonProps = { user, onNavigate: handleNavigate };
    
    return (
      <div key={activeTab} className="animate-in fade-in slide-in-from-bottom-2 duration-500 pb-20">
        {(() => {
          switch (activeTab) {
            case 'dashboard':
              return (
                <Dashboard 
                  {...commonProps} 
                  notices={notices} 
                  lostItemsCount={lostItems.length} 
                  resourcesCount={resources.length} 
                  adminCourse={adminCourse}
                  adminDept={adminDept}
                  onAdminClusterChange={(c, d) => { setAdminCourse(c); setAdminDept(d); }}
                />
              );
            case 'notices':
              return <NoticeBoard user={user} notices={notices} onNoticeAdded={syncDatabase} adminCourse={adminCourse} />;
            case 'lostfound':
              return <LostFound user={user} items={lostItems} onItemAdded={syncDatabase} />;
            case 'resources':
              return <ResourceSharing user={user} resources={resources} onResourceAdded={syncDatabase} />;
            case 'academic':
              return <AcademicServices user={user} />;
            case 'financials':
              return <Financials user={user} adminCourse={adminCourse} adminDept={adminDept} />;
            case 'vault':
              return <DigitalVault />;
            case 'library':
              return <Library />;
            case 'hostel':
              return <HostelTransport />;
            case 'placements':
              return <Placements />;
            case 'admin-services':
              return [UserRole.PRINCIPAL, UserRole.ADMIN].includes(user.role) 
                ? <AdminServices user={user} adminCourse={adminCourse} adminDept={adminDept} /> 
                : <Dashboard {...commonProps} notices={notices} lostItemsCount={lostItems.length} resourcesCount={resources.length} />;
            case 'support':
              return <SupportCenter />;
            case 'notes':
              return <Notes user={user} />;
            case 'faculty':
              return <FacultyDirectory adminCourse={adminCourse} adminDept={adminDept} user={user} />;
            case 'about':
              return <AboutUs />;
            default:
              return <Dashboard {...commonProps} notices={notices} lostItemsCount={lostItems.length} resourcesCount={resources.length} />;
          }
        })()}
      </div>
    );
  };

  return (
    <>
      <Layout 
        user={user} 
        onLogout={handleLogout}
        activeTab={activeTab}
        setActiveTab={handleNavigate}
        onBack={handleBack}
        canGoBack={history.length > 0}
      >
        {renderContent()}
      </Layout>
      <ChatWidget user={user} />
    </>
  );
};

export default App;
