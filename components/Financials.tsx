
import React, { useState, useEffect } from 'react';
import { User, FeeRecord, FeePayment, UserRole, Notice, Course, Department } from '../types';
import { StorageService } from '../services/storageService';
import Modal from './Modal';

interface FinancialsProps {
  user: User;
  adminCourse?: Course;
  adminDept?: Department;
}

const Financials: React.FC<FinancialsProps> = ({ user, adminCourse, adminDept }) => {
  const isStudent = user.role === UserRole.STUDENT;
  const isPrincipalOrAdmin = user.role === UserRole.PRINCIPAL || user.role === UserRole.ADMIN;
  const isStaff = user.role === UserRole.FACULTY || user.role === UserRole.HOD || isPrincipalOrAdmin;

  const [feeRecord, setFeeRecord] = useState<FeeRecord>(() => StorageService.getFeeRecord(user.id));
  const [activeTab, setActiveTab] = useState(isStudent ? 'fees' : isPrincipalOrAdmin ? 'oversight' : 'salary');
  const [isPaying, setIsPaying] = useState(false);
  const [payAmount, setPayAmount] = useState('');

  // Principal Oversight State
  const [allFeeRecords, setAllFeeRecords] = useState<Record<string, FeeRecord>>({});
  const [allUsers, setAllUsers] = useState<Record<string, User>>({});

  const syncPrincipalData = React.useCallback(() => {
    if (isPrincipalOrAdmin) {
      setAllFeeRecords(StorageService.getAllFeeRecords());
      setAllUsers(StorageService.getAllUsers());
    }
  }, [isPrincipalOrAdmin]);

  useEffect(() => {
    syncPrincipalData();
    window.addEventListener('storage_update', syncPrincipalData);
    return () => window.removeEventListener('storage_update', syncPrincipalData);
  }, [syncPrincipalData]);

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseFloat(payAmount);
    if (isNaN(amount) || amount <= 0) return;

    const newPayment: FeePayment = {
      id: Date.now().toString(),
      amount,
      date: new Date().toISOString().split('T')[0],
      status: 'Completed',
      method: 'Digital Portal'
    };

    const updatedRecord: FeeRecord = {
      ...feeRecord,
      paidFee: feeRecord.paidFee + amount,
      history: [newPayment, ...feeRecord.history]
    };

    StorageService.updateFeeRecord(user.id, updatedRecord);
    setFeeRecord(updatedRecord);
    setIsPaying(false);
    setPayAmount('');
    alert('Transaction Successful. Node balance updated.');
  };

  const studentDue = feeRecord.totalFee - feeRecord.paidFee;
  const studentProgress = Math.min((feeRecord.paidFee / feeRecord.totalFee) * 100, 100);

  // Mock Salary Data for Staff
  const mockSalaries = [
    { id: 's1', month: 'January 2024', amount: user.role === UserRole.PRINCIPAL ? 150000 : 85000, date: '2024-01-05', status: 'Credited' },
    { id: 's2', month: 'February 2024', amount: user.role === UserRole.PRINCIPAL ? 150000 : 85000, date: '2024-02-05', status: 'Credited' },
    { id: 's3', month: 'March 2024', amount: user.role === UserRole.PRINCIPAL ? 150000 : 85000, date: '2024-03-05', status: 'Credited' },
  ];

  const renderStudentView = () => (
    <div className="animate-in fade-in space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-slate-900/40 backdrop-blur-sm rounded-[2.5rem] border border-slate-800 p-8 shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
            <div className="p-6 bg-slate-800/30 rounded-3xl border border-slate-700/50">
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Total Commitment</p>
              <h4 className="text-3xl font-black text-white">₹{feeRecord.totalFee.toLocaleString()}</h4>
            </div>
            <div className="p-6 bg-emerald-500/10 rounded-3xl border border-emerald-500/20">
              <p className="text-[10px] font-black text-emerald-500 uppercase tracking-widest mb-2">Synchronized</p>
              <h4 className="text-3xl font-black text-emerald-400">₹{feeRecord.paidFee.toLocaleString()}</h4>
            </div>
            <div className="p-6 bg-rose-500/10 rounded-3xl border border-rose-500/20">
              <p className="text-[10px] font-black text-rose-500 uppercase tracking-widest mb-2">Outstanding</p>
              <h4 className="text-3xl font-black text-rose-400">₹{studentDue.toLocaleString()}</h4>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-end mb-2">
              <span className="text-sm font-black text-slate-400 uppercase tracking-widest">Financial Clearance</span>
              <span className="text-2xl font-black text-indigo-500">{studentProgress.toFixed(1)}%</span>
            </div>
            <div className="h-4 bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-indigo-600 transition-all duration-1000" style={{ width: `${studentProgress}%` }}></div>
            </div>
            <p className="text-[11px] text-slate-500 font-bold text-center">DEADLINE: {feeRecord.dueDate}</p>
          </div>
        </div>

        <button 
          onClick={() => setIsPaying(true)} 
          className="bg-indigo-600 rounded-[2.5rem] p-10 flex flex-col items-center justify-center text-white shadow-2xl shadow-indigo-600/30 hover:bg-indigo-500 hover:scale-[1.02] transition-all group"
        >
           <i className="fas fa-credit-card text-5xl mb-6 group-hover:rotate-12 transition-transform"></i>
           <h4 className="text-2xl font-black uppercase tracking-tighter">Clear Dues</h4>
           <p className="text-[10px] font-black uppercase tracking-widest mt-2 opacity-60 text-center">SECURE ENCRYPTED GATEWAY</p>
        </button>
      </div>
      
      <div className="bg-slate-900/40 backdrop-blur-sm rounded-[2.5rem] border border-slate-800 overflow-hidden shadow-2xl">
        <div className="p-8 border-b border-slate-800">
          <h3 className="text-xl font-black text-white uppercase tracking-widest">Transaction History</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-800/20 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                <th className="px-8 py-5">Receipt ID</th>
                <th className="px-8 py-5">Amount</th>
                <th className="px-8 py-5">Date</th>
                <th className="px-8 py-5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {feeRecord.history.map(p => (
                <tr key={p.id} className="hover:bg-slate-800/10">
                  <td className="px-8 py-5 text-slate-400 font-mono text-xs">#{p.id}</td>
                  <td className="px-8 py-5 text-white font-black">₹{p.amount.toLocaleString()}</td>
                  <td className="px-8 py-5 text-slate-500 text-xs font-bold">{p.date}</td>
                  <td className="px-8 py-5"><span className="px-3 py-1 bg-emerald-500/10 text-emerald-500 text-[10px] font-black uppercase rounded-lg">Verified</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderStaffView = () => (
    <div className="animate-in fade-in space-y-8">
      <div className="bg-slate-900/40 backdrop-blur-sm rounded-[2.5rem] border border-slate-800 p-10 shadow-2xl">
        <div className="flex items-center space-x-6 mb-10">
          <div className="w-20 h-20 bg-emerald-500/10 rounded-3xl flex items-center justify-center text-emerald-500 border border-emerald-500/20">
            <i className="fas fa-money-check-dollar text-4xl"></i>
          </div>
          <div>
            <h3 className="text-3xl font-black text-white uppercase tracking-tight">Salary Ledger</h3>
            <p className="text-slate-500 font-medium">Verified payroll synchronization for the current fiscal cycle.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <div className="p-8 bg-slate-800/30 rounded-[2rem] border border-slate-700/50">
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Monthly Base</p>
            <h4 className="text-3xl font-black text-white">₹{(user.role === UserRole.PRINCIPAL ? 150000 : 85000).toLocaleString()}</h4>
          </div>
          <div className="p-8 bg-indigo-500/10 rounded-[2rem] border border-indigo-500/20">
            <p className="text-[10px] font-black text-indigo-500 uppercase tracking-widest mb-2">Next Disbursement</p>
            <h4 className="text-3xl font-black text-indigo-400">05 MAR 2024</h4>
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl border border-slate-800">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-800/40 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                <th className="px-8 py-5">Month Cycle</th>
                <th className="px-8 py-5">Amount Credited</th>
                <th className="px-8 py-5">Date</th>
                <th className="px-8 py-5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {mockSalaries.map(s => (
                <tr key={s.id} className="hover:bg-slate-800/20 transition-colors">
                  <td className="px-8 py-5 text-white font-bold">{s.month}</td>
                  <td className="px-8 py-5 text-emerald-400 font-black">₹{s.amount.toLocaleString()}</td>
                  <td className="px-8 py-5 text-slate-500 text-xs font-bold">{s.date}</td>
                  <td className="px-8 py-5">
                    <span className="px-3 py-1 bg-emerald-500/10 text-emerald-500 text-[10px] font-black uppercase rounded-lg border border-emerald-500/20">
                      {s.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const sendFeeReminder = (student: User) => {
    const record = allFeeRecords[student.id] || { totalFee: 85000, paidFee: 0 };
    const pending = record.totalFee - record.paidFee;
    
    const reminder: Notice = {
      id: Date.now().toString(),
      title: 'URGENT: Fee Payment Reminder',
      content: `Dear ${student.name}, our records indicate an outstanding balance of ₹${pending.toLocaleString()} for your ${student.course} program. Please synchronize your dues at the earliest to avoid service interruption.`,
      date: new Date().toISOString().split('T')[0],
      author: 'Accounts Administration',
      authorId: user.id,
      targetRoles: [UserRole.STUDENT],
      targetDepartments: [student.department!],
      targetCourses: [student.course!],
      targetUserId: student.id,
      isPinned: true
    };

    StorageService.saveNotice(reminder);
    alert(`SUCCESS: Targeted fee reminder transmitted to ${student.name}'s node.`);
  };

  const renderPrincipalOversight = () => {
    // Filter students by course if it's a "dept head" context, 
    // but for Principal/Admin we usually show all or based on their cluster.
    const students = (Object.values(allUsers) as User[]).filter(u => {
      if (u.role !== UserRole.STUDENT) return false;
      if (user.role === UserRole.ADMIN) {
        return u.course === adminCourse && u.department === adminDept;
      }
      return u.course === user.course;
    });
    const totalExpected = students.length * 85000; // Assuming base fee
    let totalCollected = 0;
    
    students.forEach(s => {
      const record = allFeeRecords[s.id];
      if (record) {
        totalCollected += record.paidFee;
      }
    });

    const pendingAmount = totalExpected - totalCollected;
    const collectionRate = totalExpected > 0 ? (totalCollected / totalExpected) * 100 : 0;

    return (
      <div className="animate-in fade-in space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-900/40 p-8 rounded-[2.5rem] border border-slate-800 shadow-xl">
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Total Expected Revenue</p>
            <h4 className="text-3xl font-black text-white">₹{totalExpected.toLocaleString()}</h4>
          </div>
          <div className="bg-emerald-500/10 p-8 rounded-[2.5rem] border border-emerald-500/20 shadow-xl">
            <p className="text-[10px] font-black text-emerald-500 uppercase tracking-widest mb-2">Total Collected</p>
            <h4 className="text-3xl font-black text-emerald-400">₹{totalCollected.toLocaleString()}</h4>
          </div>
          <div className="bg-rose-500/10 p-8 rounded-[2.5rem] border border-rose-500/20 shadow-xl">
            <p className="text-[10px] font-black text-rose-500 uppercase tracking-widest mb-2">Total Outstanding</p>
            <h4 className="text-3xl font-black text-rose-400">₹{pendingAmount.toLocaleString()}</h4>
          </div>
        </div>

        <div className="bg-slate-900/40 backdrop-blur-sm rounded-[2.5rem] border border-slate-800 overflow-hidden shadow-2xl">
          <div className="p-8 border-b border-slate-800 flex justify-between items-center">
            <h3 className="text-xl font-black text-white uppercase tracking-widest">Student Fee Matrix</h3>
            <div className="px-4 py-2 bg-indigo-600/20 rounded-xl border border-indigo-500/30 text-indigo-400 text-[10px] font-black uppercase tracking-widest">
              Collection Rate: {collectionRate.toFixed(1)}%
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-800/40 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                  <th className="px-8 py-5">Student Node</th>
                  <th className="px-8 py-5">Course</th>
                  <th className="px-8 py-5">Paid</th>
                  <th className="px-8 py-5">Pending</th>
                  <th className="px-8 py-5">Status</th>
                  <th className="px-8 py-5">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/50">
                {students.map(s => {
                  const record = allFeeRecords[s.id] || { totalFee: 85000, paidFee: 0 };
                  const pending = record.totalFee - record.paidFee;
                  const isCleared = pending <= 0;
                  return (
                    <tr key={s.id} className="hover:bg-slate-800/20 transition-colors">
                      <td className="px-8 py-5">
                        <p className="text-white font-bold">{s.name}</p>
                        <p className="text-[10px] text-slate-500 font-mono">{s.email}</p>
                      </td>
                      <td className="px-8 py-5 text-slate-400 text-xs font-black uppercase">{s.course}</td>
                      <td className="px-8 py-5 text-emerald-400 font-black">₹{record.paidFee.toLocaleString()}</td>
                      <td className="px-8 py-5 text-rose-400 font-black">₹{pending.toLocaleString()}</td>
                      <td className="px-8 py-5">
                        <span className={`px-3 py-1 text-[10px] font-black uppercase rounded-lg border ${isCleared ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : 'bg-amber-500/10 text-amber-500 border-amber-500/20'}`}>
                          {isCleared ? 'Cleared' : 'Defaulter'}
                        </span>
                      </td>
                      <td className="px-8 py-5">
                        {!isCleared && (
                          <button 
                            onClick={() => sendFeeReminder(s)}
                            className="p-2 bg-rose-500/10 text-rose-500 rounded-lg border border-rose-500/20 hover:bg-rose-500 hover:text-white transition-all group"
                            title="Send Fee Reminder"
                          >
                            <i className="fas fa-bell"></i>
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  const renderPayrollOversight = () => {
    const staffMembers = (Object.values(allUsers) as User[]).filter(u => 
      [UserRole.FACULTY, UserRole.HOD, UserRole.PRINCIPAL, UserRole.ADMIN].includes(u.role)
    );

    return (
      <div className="animate-in fade-in space-y-8">
        <div className="bg-slate-900/40 backdrop-blur-sm rounded-[2.5rem] border border-slate-800 overflow-hidden shadow-2xl">
          <div className="p-8 border-b border-slate-800 flex justify-between items-center">
            <h3 className="text-xl font-black text-white uppercase tracking-widest">Payroll Oversight Matrix</h3>
            <div className="px-4 py-2 bg-emerald-600/20 rounded-xl border border-emerald-500/30 text-emerald-400 text-[10px] font-black uppercase tracking-widest">
              Total Staff: {staffMembers.length}
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-800/40 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                  <th className="px-8 py-5">Staff Node</th>
                  <th className="px-8 py-5">Role</th>
                  <th className="px-8 py-5">Monthly Base</th>
                  <th className="px-8 py-5">Last Disbursement</th>
                  <th className="px-8 py-5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/50">
                {staffMembers.map(s => {
                  const salary = s.role === UserRole.PRINCIPAL ? 150000 : 85000;
                  return (
                    <tr key={s.id} className="hover:bg-slate-800/20 transition-colors">
                      <td className="px-8 py-5">
                        <p className="text-white font-bold">{s.name}</p>
                        <p className="text-[10px] text-slate-500 font-mono">{s.email}</p>
                      </td>
                      <td className="px-8 py-5 text-slate-400 text-xs font-black uppercase">{s.role}</td>
                      <td className="px-8 py-5 text-emerald-400 font-black">₹{salary.toLocaleString()}</td>
                      <td className="px-8 py-5 text-slate-500 text-xs font-bold">05 FEB 2024</td>
                      <td className="px-8 py-5">
                        <span className="px-3 py-1 bg-emerald-500/10 text-emerald-500 text-[10px] font-black uppercase rounded-lg border border-emerald-500/20">
                          Credited
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  const tabs = isStudent 
    ? ['fees', 'scholarships'] 
    : user.role === UserRole.ADMIN
      ? ['oversight', 'payroll', 'salary']
      : isPrincipalOrAdmin 
        ? ['oversight', 'salary'] 
        : ['salary'];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
      {/* Sub-Nav */}
      <div className="flex bg-slate-900/40 p-1.5 rounded-2xl border border-slate-800 w-fit gap-2">
        {tabs.map(t => (
          <button 
            key={t}
            onClick={() => setActiveTab(t)} 
            className={`px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all ${activeTab === t ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
          >
            {t === 'oversight' ? 'Fee Oversight' : t === 'fees' ? 'My Fees' : t === 'salary' ? 'My Salary' : t === 'payroll' ? 'Payroll Oversight' : t}
          </button>
        ))}
      </div>

      {activeTab === 'fees' && isStudent && renderStudentView()}
      {activeTab === 'salary' && isStaff && renderStaffView()}
      {activeTab === 'oversight' && isPrincipalOrAdmin && renderPrincipalOversight()}
      {activeTab === 'payroll' && user.role === UserRole.ADMIN && renderPayrollOversight()}
      
      {activeTab === 'scholarships' && isStudent && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in fade-in">
           <div className="bg-slate-900/40 p-10 rounded-[2.5rem] border border-slate-800 flex flex-col justify-between">
              <div>
                <div className="w-16 h-16 bg-amber-500/10 rounded-2xl flex items-center justify-center text-amber-500 mb-8 border border-amber-500/20">
                  <i className="fas fa-award text-3xl"></i>
                </div>
                <h3 className="text-2xl font-black text-white uppercase tracking-tight mb-2">Merit Incentive</h3>
                <p className="text-slate-500 font-medium leading-relaxed">System has detected eligibility for the Academic Merit Program based on your SGPA (9.2).</p>
              </div>
              <button className="mt-8 py-4 bg-indigo-600 text-white rounded-xl font-black text-[10px] uppercase tracking-widest" onClick={() => alert('Application Transmitted to Accounts Office')}>APPLY NOW</button>
           </div>
           <div className="bg-slate-900/40 p-10 rounded-[2.5rem] border border-slate-800 opacity-60">
              <div className="w-16 h-16 bg-indigo-500/10 rounded-2xl flex items-center justify-center text-indigo-400 mb-8 border border-indigo-500/20">
                <i className="fas fa-hand-holding-dollar text-3xl"></i>
              </div>
              <h3 className="text-2xl font-black text-white uppercase tracking-tight mb-2">Govt Aid Sync</h3>
              <p className="text-slate-500 font-medium leading-relaxed">State-level scholarship synchronization will open in August 2024.</p>
              <button disabled className="mt-8 py-4 bg-slate-800 text-slate-500 rounded-xl font-black text-[10px] uppercase tracking-widest cursor-not-allowed">LOCKED</button>
           </div>
        </div>
      )}

      <Modal isOpen={isPaying} onClose={() => setIsPaying(false)} title="Financial Portal Sync">
        <form onSubmit={handlePayment} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Payment Amount (INR)</label>
            <input required type="number" value={payAmount} onChange={(e) => setPayAmount(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 text-2xl font-black text-slate-900 focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="0.00" />
          </div>
          <button type="submit" className="w-full bg-emerald-600 text-white py-5 rounded-[1.5rem] font-black shadow-xl hover:bg-emerald-500 transition-all uppercase tracking-[0.2em]">TRANSMIT FUNDS</button>
        </form>
      </Modal>
    </div>
  );
};

export default Financials;
