import React from 'react';

const AboutUs: React.FC = () => {
  const assistants = [
    { name: 'A Gandharwa Datta', email: 'gandharwa.datta@cconnect.edu', contact: '+91 98*******0' },
    { name: 'E Teerdha Sree', email: 'teerdha.sree@cconnect.edu', contact: '+91 98*******1' },
    { name: 'Y Vivek', email: 'vivek.y@cconnect.edu', contact: '+91 98*******2' },
    { name: 'E Meghana', email: 'meghana.e@cconnect.edu', contact: '+91 98*******3' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-slate-900/40 rounded-[3rem] border border-slate-800 p-12 shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/10 blur-[120px] -mr-48 -mt-48 rounded-full"></div>
        <div className="relative z-10">
          <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter mb-6">
            About <span className="text-indigo-500">Campus Connect</span>
          </h2>
          <p className="text-slate-400 text-lg font-medium max-w-2xl leading-relaxed">
            Campus Connect is a next-generation administrative and academic synchronization platform designed to bridge the gap between students, faculty, and administration. Our mission is to provide a seamless, real-time digital ecosystem for modern educational institutions.
          </p>
        </div>
      </div>

      {/* Assistants Section */}
      <div className="space-y-6">
        <div className="flex items-center space-x-4 px-4">
          <div className="h-px flex-1 bg-slate-800"></div>
          <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em]">Campus Connect Assistants</h3>
          <div className="h-px flex-1 bg-slate-800"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {assistants.map((assistant, index) => (
            <div key={index} className="group bg-slate-900/40 p-8 rounded-[2.5rem] border border-slate-800 hover:border-indigo-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-indigo-500/10">
              <div className="w-16 h-16 bg-indigo-600/10 rounded-2xl flex items-center justify-center text-indigo-400 text-2xl font-black mb-6 border border-indigo-500/20 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-500">
                {assistant.name.split(' ').map(n => n[0]).join('')}
              </div>
              <h4 className="text-xl font-black text-white mb-2 group-hover:text-indigo-400 transition-colors">{assistant.name}</h4>
              <div className="space-y-3">
                <a href={`mailto:${assistant.email}`} className="flex items-center space-x-3 text-[10px] text-slate-500 hover:text-indigo-400 font-black uppercase tracking-widest transition-colors">
                  <i className="fas fa-envelope w-4"></i>
                  <span className="truncate">{assistant.email}</span>
                </a>
                <div className="flex items-center space-x-3 text-[10px] text-slate-500 font-black uppercase tracking-widest">
                  <i className="fas fa-phone w-4"></i>
                  <span>{assistant.contact}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Support Info */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-indigo-600 rounded-[3rem] p-12 text-white shadow-2xl shadow-indigo-600/20 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 blur-3xl -mr-32 -mt-32 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
          <h3 className="text-3xl font-black uppercase tracking-tighter mb-4">Need Technical Help?</h3>
          <p className="text-indigo-100 font-bold mb-8 max-w-md">Our support team is available 24/7 to assist you with any technical issues or synchronization errors.</p>
          <div className="flex flex-wrap gap-4">
            <div className="px-6 py-3 bg-white/10 backdrop-blur-md rounded-xl border border-white/20 text-[10px] font-black uppercase tracking-widest">
              Support ID: CC-SYS-99
            </div>
            <div className="px-6 py-3 bg-white/10 backdrop-blur-md rounded-xl border border-white/20 text-[10px] font-black uppercase tracking-widest">
              Uptime: 99.9%
            </div>
          </div>
        </div>

        <div className="bg-slate-900/40 p-12 rounded-[3rem] border border-slate-800 flex flex-col justify-center items-center text-center">
          <div className="w-20 h-20 bg-emerald-500/10 rounded-3xl flex items-center justify-center text-emerald-500 mb-6 border border-emerald-500/20">
            <i className="fas fa-shield-halved text-4xl"></i>
          </div>
          <h4 className="text-xl font-black text-white uppercase tracking-widest mb-2">Secure Portal</h4>
          <p className="text-slate-500 text-xs font-bold">All communications are encrypted using AES-256 standards.</p>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
