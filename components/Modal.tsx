
import React from 'react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-brand-dark/80 backdrop-blur-xl animate-in fade-in duration-300"
        onClick={onClose}
      ></div>
      <div className="bg-white rounded-[2.5rem] shadow-[0_0_100px_rgba(0,0,0,0.5)] w-full max-w-xl relative z-10 overflow-hidden animate-in zoom-in duration-300 border border-slate-200">
        <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <h3 className="text-2xl font-black text-slate-900 tracking-tight uppercase tracking-widest">{title}</h3>
          <button 
            onClick={onClose}
            className="w-12 h-12 rounded-2xl hover:bg-white flex items-center justify-center text-slate-400 hover:text-red-500 transition-all border border-transparent hover:border-slate-200"
          >
            <i className="fas fa-times text-xl"></i>
          </button>
        </div>
        <div className="p-10 max-h-[80vh] overflow-y-auto">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;
