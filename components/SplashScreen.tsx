
import React, { useEffect, useState } from 'react';
import CreativeLogo from './CreativeLogo';

const SplashScreen: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onComplete, 500);
    }, 3500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  if (!isVisible) {
    return <div className="fixed inset-0 z-[100] bg-brand-dark transition-opacity duration-500 opacity-0 pointer-events-none"></div>;
  }

  return (
    <div className="fixed inset-0 z-[100] bg-brand-dark flex flex-col items-center justify-center overflow-hidden">
      <style>{`
        @keyframes orbit-creative {
          from { transform: rotate(0deg) translateX(120px) rotate(0deg); opacity: 0; }
          20% { opacity: 1; }
          80% { opacity: 1; }
          to { transform: rotate(360deg) translateX(120px) rotate(-360deg); opacity: 0; }
        }
        .creative-orbit {
          position: absolute;
          width: 8px;
          height: 8px;
          background: #818cf8;
          border-radius: 50%;
          filter: blur(1px);
          animation: orbit-creative 4s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }
        .logo-reveal-container {
           animation: zoomIn 1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
      
      <div className="creative-orbit" style={{animationDelay: '0s'}}></div>
      <div className="creative-orbit" style={{animationDelay: '-1.3s', background: '#38bdf8', width: '12px', height: '12px'}}></div>
      <div className="creative-orbit" style={{animationDelay: '-2.7s', background: '#a78bfa', width: '6px', height: '6px'}}></div>
      
      <div className="logo-reveal-container">
        <CreativeLogo size="xl" />
      </div>
      
      <div className="mt-16 text-center animate-in fade-in slide-in-from-bottom-4" style={{animationDelay: '0.8s'}}>
        <h1 className="text-4xl font-black text-white tracking-[0.3em] uppercase">
          Campus<span className="text-indigo-500">Connect</span>
        </h1>
        <p className="text-slate-500 text-xs font-bold uppercase tracking-[0.3em] mt-3">Campus Connectivity Engine</p>
        <div className="mt-8 flex justify-center space-x-2">
          <div className="h-1 w-12 bg-indigo-600 rounded-full animate-pulse"></div>
          <div className="h-1 w-4 bg-slate-800 rounded-full"></div>
          <div className="h-1 w-2 bg-slate-900 rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;
