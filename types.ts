
export enum UserRole {
  STUDENT = 'Student',
  FACULTY = 'Faculty',
  HOD = 'HOD',
  PRINCIPAL = 'Principal',
  ADMIN = 'Admin'
}

export enum Department {
  CSE = 'Computer Science',
  ECE = 'Electronics',
  MECH = 'Mechanical',
  CIVIL = 'Civil',
  PHARMACY = 'Pharmacy',
  MBA = 'Business Administration'
}

export enum Course {
  DIPLOMA = 'Diploma',
  BTECH = 'B.Tech',
  MTECH = 'M.Tech',
  PHARMACY = 'Pharmacy',
  MBA = 'MBA'
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
  department?: Department;
  course?: Course;
  email: string;
  passwordHint?: string;
  isApproved?: boolean; // For faculty verification
}

export interface DailyAttendance {
  id: string;
  studentId: string;
  subject: string;
  date: string;
  status: 'Present' | 'Absent';
  markedBy: string;
}

export interface Attendance {
  subject: string;
  attended: number;
  total: number;
}

export interface TimetableEntry {
  day: string;
  slots: { time: string; subject: string; room: string }[];
}

export interface PlacementDrive {
  id: string;
  company: string;
  role: string;
  package: string;
  date: string;
  status: 'Open' | 'Closed' | 'Applied';
}

export interface LibraryBook {
  id: string;
  title: string;
  author: string;
  status: 'Available' | 'Issued';
  dueDate?: string;
}

export interface Notice {
  id: string;
  title: string;
  content: string;
  date: string;
  author: string;
  authorId?: string;
  targetRoles: UserRole[];
  targetDepartments: Department[];
  targetCourses: Course[];
  targetUserId?: string;
  isPinned: boolean;
}

export interface LostItem {
  id: string;
  title: string;
  description: string;
  location: string;
  date: string;
  contact: string;
  status: 'Lost' | 'Found';
  authorId?: string;
}

export interface Resource {
  id: string;
  title: string;
  subject: string;
  department: Department;
  course: Course;
  link: string;
  uploader: string;
  uploaderId?: string;
  date: string;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  date: string;
  color?: string;
}

export interface FeePayment {
  id: string;
  amount: number;
  date: string;
  status: 'Completed' | 'Pending';
  method: string;
}

export interface FeeRecord {
  userId: string;
  totalFee: number;
  paidFee: number;
  dueDate: string;
  history: FeePayment[];
}

export interface Assignment {
  id: string;
  title: string;
  subject: string;
  description: string;
  dueDate: string;
  department: Department;
  course: Course;
  uploader: string;
  uploaderId: string;
  date: string;
}
