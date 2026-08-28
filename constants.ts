
import { UserRole, Department, Course, Notice, LostItem, Resource, FeeRecord, Attendance, TimetableEntry, PlacementDrive, LibraryBook } from './types';

export const MOCK_NOTICES: Notice[] = [
  {
    id: '1',
    title: 'Semester Exams Rescheduled',
    content: 'The end-semester examinations for the B.Tech 3rd year have been postponed by one week.',
    date: '2024-05-20',
    author: 'Principal Office',
    targetRoles: [UserRole.STUDENT],
    targetDepartments: [Department.CSE, Department.ECE, Department.MECH],
    targetCourses: [Course.BTECH],
    isPinned: true,
  }
];

export const MOCK_LOST_ITEMS: LostItem[] = [
  {
    id: 'l1',
    title: 'Black Laptop Charger',
    description: 'Found a 65W Dell charger in the library reading room.',
    location: 'Central Library',
    date: '2024-05-22',
    contact: 'Library Counter',
    status: 'Found',
  }
];

export const MOCK_RESOURCES: Resource[] = [
  {
    id: 'r1',
    title: 'Data Structures Lecture Notes',
    subject: 'Data Structures',
    department: Department.CSE,
    course: Course.BTECH,
    link: '#',
    uploader: 'Dr. Anita Sharma',
    date: '2024-05-15',
  }
];

export const MOCK_FEES: Record<string, FeeRecord> = {
  'demo-student': {
    userId: 'demo-student',
    totalFee: 120000,
    paidFee: 80000,
    dueDate: '2024-12-15',
    history: [
      { id: 'p1', amount: 50000, date: '2024-01-10', status: 'Completed', method: 'Online' },
      { id: 'p2', amount: 30000, date: '2024-03-05', status: 'Completed', method: 'UPI' },
    ]
  }
};

export const MOCK_ATTENDANCE: Attendance[] = [
  { subject: 'Data Structures', attended: 42, total: 45 },
  { subject: 'Operating Systems', attended: 35, total: 45 },
  { subject: 'Database Systems', attended: 40, total: 45 },
  { subject: 'Computer Networks', attended: 30, total: 45 },
];

export const MOCK_TIMETABLE: TimetableEntry[] = [
  { day: 'Monday', slots: [{ time: '09:00 AM', subject: 'Data Structures', room: 'L-101' }, { time: '11:00 AM', subject: 'Operating Systems', room: 'L-202' }] },
  { day: 'Tuesday', slots: [{ time: '10:00 AM', subject: 'Database Systems', room: 'L-105' }, { time: '02:00 PM', subject: 'Computer Networks', room: 'Lab-1' }] },
  { day: 'Wednesday', slots: [{ time: '09:00 AM', subject: 'Software Engineering', room: 'L-301' }, { time: '11:00 AM', subject: 'Theory of Computation', room: 'L-302' }] },
  { day: 'Thursday', slots: [{ time: '10:00 AM', subject: 'Artificial Intelligence', room: 'L-401' }, { time: '02:00 PM', subject: 'Machine Learning', room: 'Lab-2' }] },
  { day: 'Friday', slots: [{ time: '09:00 AM', subject: 'Compiler Design', room: 'L-501' }, { time: '11:00 AM', subject: 'Cloud Computing', room: 'L-502' }] },
  { day: 'Saturday', slots: [{ time: '10:00 AM', subject: 'Project Work', room: 'Lab-3' }, { time: '01:00 PM', subject: 'Seminar', room: 'Seminar Hall' }] },
];

export const MOCK_PLACEMENTS: PlacementDrive[] = [
  { id: 'pl1', company: 'Google', role: 'SWE Intern', package: '18 LPA', date: '2024-06-15', status: 'Open' },
  { id: 'pl2', company: 'Microsoft', role: 'Support Engineer', package: '12 LPA', date: '2024-06-20', status: 'Applied' },
];

export const MOCK_LIBRARY: LibraryBook[] = [
  { id: 'b1', title: 'Introduction to Algorithms', author: 'Cormen', status: 'Issued', dueDate: '2024-06-01' },
  { id: 'b2', title: 'Modern Operating Systems', author: 'Tanenbaum', status: 'Available' },
];

export const MOCK_FACULTY = [
  { name: 'Dr. John Doe', dept: Department.CSE, role: 'Professor & HOD', email: 'john.doe@college.edu' },
];
