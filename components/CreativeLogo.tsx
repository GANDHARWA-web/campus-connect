
import React from 'react';

const CreativeLogo: React.FC<{ className?: string, size?: 'sm' | 'md' | 'lg' | 'xl' }> = ({ className = '', size = 'md' }) => {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
    xl: 'w-32 h-32'
  };

  return (
    <div className={`relative flex items-center justify-center group ${className}`}>
      {/* Abstract Nexus Symbol */}
      <div className={`${sizeClasses[size]} bg-gradient-to-tr from-indigo-600 to-blue-400 rounded-3xl flex items-center justify-center shadow-2xl transition-all duration-700 group-hover:rotate-[180deg] overflow-hidden`}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.3),transparent)] opacity-60"></div>
        
        {/* Core Nexus Point */}
        <div className="relative z-10 w-1/3 h-1/3 bg-white rounded-full shadow-[0_0_15px_rgba(255,255,255,0.8)] animate-pulse"></div>
        
        {/* Connecting Orbital Nodes */}
        <div className="absolute w-full h-full p-2">
            <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-white/40 rounded-full"></div>
            <div className="absolute bottom-1/4 right-1/4 w-2 h-2 bg-white/40 rounded-full"></div>
            <div className="absolute top-1/4 right-1/4 w-1.5 h-1.5 bg-white/60 rounded-full animate-bounce"></div>
            <div className="absolute bottom-1/4 left-1/4 w-1.5 h-1.5 bg-white/60 rounded-full animate-bounce delay-150"></div>
        </div>

        {/* Dynamic Light Sweep */}
        <div className="absolute -top-full -left-full w-full h-full bg-white/10 rotate-45 transition-all duration-1000 group-hover:top-full group-hover:left-full"></div>
      </div>
      
      {/* External Energy Particles */}
      <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-indigo-400 rounded-full animate-ping opacity-75"></div>
      <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-blue-300 rounded-full animate-pulse opacity-50"></div>
    </div>
  );
};

export default CreativeLogo;
