
import React, { useState } from 'react';

const Feedback: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center text-2xl mx-auto mb-4">
            <i className="fas fa-comment-dots"></i>
          </div>
          <h2 className="text-2xl font-bold text-slate-800">Digital Feedback System</h2>
          <p className="text-slate-500">Your feedback helps us improve campus facilities and services.</p>
        </div>

        {submitted ? (
          <div className="bg-emerald-50 text-emerald-700 p-6 rounded-2xl text-center animate-in zoom-in duration-300">
            <i className="fas fa-check-circle text-4xl mb-3"></i>
            <h3 className="text-lg font-bold">Feedback Submitted!</h3>
            <p>Thank you for sharing your thoughts with us.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Category</label>
              <select className="w-full bg-slate-50 border-slate-100 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500 transition-all">
                <option>Academic Facilities</option>
                <option>Library Services</option>
                <option>Canteen & Hygiene</option>
                <option>Sports & Infrastructure</option>
                <option>Administrative Support</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">How would you rate your experience?</label>
              <div className="flex justify-between items-center bg-slate-50 p-4 rounded-xl">
                {[1, 2, 3, 4, 5].map(rating => (
                  <button key={rating} type="button" className="w-10 h-10 rounded-full bg-white text-slate-400 hover:bg-indigo-600 hover:text-white transition-all shadow-sm font-bold">
                    {rating}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Tell us more</label>
              <textarea 
                rows={4}
                className="w-full bg-slate-50 border-slate-100 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500 transition-all"
                placeholder="Share your detailed feedback or suggestions..."
              ></textarea>
            </div>

            <button type="submit" className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold shadow-lg shadow-indigo-500/30 hover:bg-indigo-700 transition-all">
              Submit Feedback
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Feedback;
