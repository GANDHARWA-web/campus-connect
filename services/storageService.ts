
import { Notice, LostItem, Resource, Note, FeeRecord, User, UserRole, Department, Course, DailyAttendance, Attendance, TimetableEntry, Assignment } from '../types';
import { MOCK_NOTICES, MOCK_LOST_ITEMS, MOCK_RESOURCES, MOCK_FEES, MOCK_TIMETABLE } from '../constants';

const KEYS = {
  NOTICES: 'cc_db_notices',
  ALERTS: 'cc_db_alerts',
  LOST_ITEMS: 'cc_db_lost_items',
  RESOURCES: 'cc_db_resources',
  FEES: 'cc_db_fees',
  USERS: 'cc_db_user_registry',
  ACTIVE_SESSION: 'cc_active_session',
  NOTES_PREFIX: 'cc_notes_',
  ATTENDANCE: 'cc_db_attendance',
  TIMETABLE: 'cc_db_timetable',
  ASSIGNMENTS: 'cc_db_assignments'
};

const getPersistentData = <T>(key: string, mockData: T): T => {
  const data = localStorage.getItem(key);
  if (!data) {
    localStorage.setItem(key, JSON.stringify(mockData));
    return mockData;
  }
  return JSON.parse(data);
};

export const StorageService = {
  // --- AUTH & USER REGISTRY ---
  getAllUsers: (): Record<string, User & { password?: string }> => {
    return getPersistentData<Record<string, any>>(KEYS.USERS, {});
  },

  registerUser: (userData: User & { password?: string }): { success: boolean; message: string } => {
    const users = StorageService.getAllUsers();
    
    if (users[userData.email]) {
      return { success: false, message: 'Email node already exists in registry.' };
    }

    if (userData.role === UserRole.PRINCIPAL) {
      const existingPrincipal = Object.values(users).find(
        u => u.role === UserRole.PRINCIPAL && u.course === userData.course
      );
      if (existingPrincipal) {
        return { success: false, message: `A Principal is already registered for the ${userData.course} program.` };
      }
    }

    if (userData.role === UserRole.FACULTY) {
      userData.isApproved = false;
    } else {
      userData.isApproved = true;
    }

    users[userData.email] = userData;
    localStorage.setItem(KEYS.USERS, JSON.stringify(users));
    return { success: true, message: 'Node registered successfully.' };
  },

  loginUser: (email: string, password: string): User | null => {
    const users = StorageService.getAllUsers();
    const user = users[email];
    if (user && user.password === password) {
      localStorage.setItem(KEYS.ACTIVE_SESSION, JSON.stringify(user));
      return user;
    }
    return null;
  },

  approveFaculty: (email: string) => {
    const users = StorageService.getAllUsers();
    if (users[email]) {
      users[email].isApproved = true;
      localStorage.setItem(KEYS.USERS, JSON.stringify(users));
      window.dispatchEvent(new Event('storage_update'));
    }
  },

  getPendingFaculty: (): User[] => {
    const users = StorageService.getAllUsers();
    return Object.values(users).filter(u => u.role === UserRole.FACULTY && !u.isApproved);
  },

  getCurrentUser: (): User | null => {
    const session = localStorage.getItem(KEYS.ACTIVE_SESSION);
    if (!session) return null;
    const sessionData = JSON.parse(session);
    const users = StorageService.getAllUsers();
    return users[sessionData.email] || null;
  },

  logoutUser: () => {
    localStorage.removeItem(KEYS.ACTIVE_SESSION);
  },

  // --- ALERTS (Emergency) ---
  getAlerts: (): { id: string; message: string; course: Course }[] => {
    return getPersistentData(KEYS.ALERTS, []);
  },
  saveAlert: (alert: { id: string; message: string; course: Course }) => {
    const alerts = StorageService.getAlerts();
    const updated = [alert, ...alerts].slice(0, 5); 
    localStorage.setItem(KEYS.ALERTS, JSON.stringify(updated));
    window.dispatchEvent(new Event('storage_update'));
  },
  deleteAlert: (id: string | number) => {
    const alerts = StorageService.getAlerts();
    const updated = alerts.filter(a => a.id.toString() !== id.toString());
    localStorage.setItem(KEYS.ALERTS, JSON.stringify(updated));
    window.dispatchEvent(new Event('storage_update'));
  },

  // --- NOTICES ---
  getNotices: (): Notice[] => getPersistentData(KEYS.NOTICES, MOCK_NOTICES),
  saveNotice: (notice: Notice) => {
    const notices = StorageService.getNotices();
    const updated = [notice, ...notices];
    localStorage.setItem(KEYS.NOTICES, JSON.stringify(updated));
    window.dispatchEvent(new Event('storage_update'));
  },
  deleteNotice: (id: string) => {
    const notices = StorageService.getNotices();
    const updated = notices.filter(n => n.id.toString() !== id.toString());
    localStorage.setItem(KEYS.NOTICES, JSON.stringify(updated));
    window.dispatchEvent(new Event('storage_update'));
  },

  // --- LOST & FOUND ---
  getLostItems: (): LostItem[] => getPersistentData(KEYS.LOST_ITEMS, MOCK_LOST_ITEMS),
  saveLostItem: (item: LostItem) => {
    const items = StorageService.getLostItems();
    localStorage.setItem(KEYS.LOST_ITEMS, JSON.stringify([item, ...items]));
    window.dispatchEvent(new Event('storage_update'));
  },
  deleteLostItem: (id: string) => {
    const items = StorageService.getLostItems().filter(i => i.id !== id);
    localStorage.setItem(KEYS.LOST_ITEMS, JSON.stringify(items));
    window.dispatchEvent(new Event('storage_update'));
  },

  // --- RESOURCES ---
  getResources: (): Resource[] => getPersistentData(KEYS.RESOURCES, MOCK_RESOURCES),
  saveResource: (resource: Resource) => {
    const resources = StorageService.getResources();
    localStorage.setItem(KEYS.RESOURCES, JSON.stringify([resource, ...resources]));
    window.dispatchEvent(new Event('storage_update'));
  },
  deleteResource: (id: string) => {
    const resources = StorageService.getResources().filter(r => r.id !== id);
    localStorage.setItem(KEYS.RESOURCES, JSON.stringify(resources));
    window.dispatchEvent(new Event('storage_update'));
  },

  // --- OTHER ---
  getAllFeeRecords: (): Record<string, FeeRecord> => {
    return getPersistentData<Record<string, FeeRecord>>(KEYS.FEES, MOCK_FEES);
  },
  getFeeRecord: (userId: string): FeeRecord => {
    const feesMap = StorageService.getAllFeeRecords();
    return feesMap[userId] || { userId, totalFee: 85000, paidFee: 0, dueDate: '2024-12-31', history: [] };
  },
  updateFeeRecord: (userId: string, record: FeeRecord) => {
    const feesMap = getPersistentData<Record<string, FeeRecord>>(KEYS.FEES, MOCK_FEES);
    feesMap[userId] = record;
    localStorage.setItem(KEYS.FEES, JSON.stringify(feesMap));
    window.dispatchEvent(new Event('storage_update'));
  },
  getUserNotes: (userId: string): Note[] => JSON.parse(localStorage.getItem(KEYS.NOTES_PREFIX + userId) || '[]'),
  saveUserNote: (userId: string, note: Note) => {
    const notes = StorageService.getUserNotes(userId);
    localStorage.setItem(KEYS.NOTES_PREFIX + userId, JSON.stringify([note, ...notes]));
  },
  deleteUserNote: (userId: string, noteId: string) => {
    const notes = StorageService.getUserNotes(userId).filter(n => n.id !== noteId);
    localStorage.setItem(KEYS.NOTES_PREFIX + userId, JSON.stringify(notes));
  },

  updateUserProfile: (email: string, updates: Partial<User & { password?: string }>) => {
    const users = StorageService.getAllUsers();
    if (users[email]) {
      users[email] = { ...users[email], ...updates };
      localStorage.setItem(KEYS.USERS, JSON.stringify(users));
      
      // Update session if it's the current user
      const session = localStorage.getItem(KEYS.ACTIVE_SESSION);
      if (session) {
        const sessionData = JSON.parse(session);
        if (sessionData.email === email) {
          localStorage.setItem(KEYS.ACTIVE_SESSION, JSON.stringify(users[email]));
        }
      }
      
      window.dispatchEvent(new Event('storage_update'));
    }
  },

  // --- ATTENDANCE ---
  getDailyAttendance: (): DailyAttendance[] => getPersistentData(KEYS.ATTENDANCE, []),
  saveDailyAttendance: (records: DailyAttendance[]) => {
    const existing = StorageService.getDailyAttendance();
    localStorage.setItem(KEYS.ATTENDANCE, JSON.stringify([...records, ...existing]));
    window.dispatchEvent(new Event('storage_update'));
  },
  getStudentAttendanceStats: (studentId: string): Attendance[] => {
    const allRecords = StorageService.getDailyAttendance().filter(r => r.studentId === studentId);
    const subjects = Array.from(new Set(allRecords.map(r => r.subject)));
    
    return subjects.map(subject => {
      const subjectRecords = allRecords.filter(r => r.subject === subject);
      const attended = subjectRecords.filter(r => r.status === 'Present').length;
      return {
        subject,
        attended,
        total: subjectRecords.length
      };
    });
  },

  // --- TIMETABLE ---
  getTimetable: (course: Course, department: Department): TimetableEntry[] => {
    const key = `${KEYS.TIMETABLE}_${course}_${department}`;
    return getPersistentData(key, MOCK_TIMETABLE);
  },
  saveTimetable: (course: Course, department: Department, timetable: TimetableEntry[]) => {
    const key = `${KEYS.TIMETABLE}_${course}_${department}`;
    localStorage.setItem(key, JSON.stringify(timetable));
    window.dispatchEvent(new Event('storage_update'));
  },

  // --- ASSIGNMENTS ---
  getAssignments: (): Assignment[] => getPersistentData(KEYS.ASSIGNMENTS, []),
  saveAssignment: (assignment: Assignment) => {
    const assignments = StorageService.getAssignments();
    localStorage.setItem(KEYS.ASSIGNMENTS, JSON.stringify([assignment, ...assignments]));
    window.dispatchEvent(new Event('storage_update'));
  },
  deleteAssignment: (id: string) => {
    const assignments = StorageService.getAssignments().filter(a => a.id !== id);
    localStorage.setItem(KEYS.ASSIGNMENTS, JSON.stringify(assignments));
    window.dispatchEvent(new Event('storage_update'));
  }
};
