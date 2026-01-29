// Mock data for College ERM modules

export type AdmissionStatus =
  | "submitted"
  | "documents_pending"
  | "verified"
  | "merit_listed"
  | "seat_allocated"
  | "fee_paid"
  | "confirmed"
  | "rejected";

export interface Application {
  id: string;
  applicantName: string;
  email: string;
  phone: string;
  program: string;
  category: string;
  status: AdmissionStatus;
  appliedAt: string;
  meritRank?: number;
  documentsVerified: boolean;
}

export interface Student {
  id: string;
  studentId: string;
  name: string;
  email: string;
  program: string;
  semester: number;
  advisor: string;
  status: "active" | "probation" | "graduated" | "dropped";
  enrolledAt: string;
}

export interface Course {
  id: string;
  code: string;
  title: string;
  department: string;
  credits: number;
  instructor: string;
  capacity: number;
  enrolled: number;
  schedule: string;
}

export interface AttendanceRecord {
  id: string;
  date: string;
  studentId: string;
  studentName: string;
  courseId: string;
  courseName: string;
  status: "present" | "absent" | "late" | "leave";
}

export interface Exam {
  id: string;
  courseCode: string;
  courseName: string;
  date: string;
  slot: string;
  hall: string;
  status: "scheduled" | "completed" | "results_published";
}

export interface FeeRecord {
  id: string;
  studentId: string;
  studentName: string;
  type: string;
  amount: number;
  dueDate: string;
  status: "pending" | "paid" | "overdue" | "waived";
  paidAt?: string;
}

export interface StaffMember {
  id: string;
  empId: string;
  name: string;
  department: string;
  role: string;
  email: string;
  joinDate: string;
  leaveBalance: number;
  workload: string;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  isbn: string;
  category: string;
  copies: number;
  available: number;
  location: string;
}

export interface LibraryTransaction {
  id: string;
  bookTitle: string;
  borrowerId: string;
  borrowerName: string;
  issuedAt: string;
  dueDate: string;
  returnedAt?: string;
  fine?: number;
}

const programs = ["B.Tech CSE", "B.Tech ECE", "BBA", "B.Com", "BA", "B.Sc"];
const categories = ["General", "OBC", "SC", "ST", "EWS"];
const departments = ["Engineering", "Humanities", "Business", "Science", "Health"];

function randomDate(start: Date, end: Date): string {
  return new Date(
    start.getTime() + Math.random() * (end.getTime() - start.getTime())
  ).toISOString().split("T")[0];
}

export const applications: Application[] = Array.from({ length: 24 }, (_, i) => {
  const statuses: AdmissionStatus[] = [
    "submitted",
    "documents_pending",
    "verified",
    "merit_listed",
    "seat_allocated",
    "fee_paid",
    "confirmed",
    "rejected",
  ];
  return {
    id: `APP-${1001 + i}`,
    applicantName: ["Maya Patel", "Jonas Reeve", "Elena Ruiz", "Avery Chen", "Rahul Singh", "Sofia Kim", "Liam O'Brien", "Zara Ahmed"][i % 8] + (i >= 8 ? ` ${Math.floor(i / 8) + 1}` : ""),
    email: `applicant${i + 1}@example.com`,
    phone: `+91 98${String(10000000 + i).slice(0, 8)}`,
    program: programs[i % programs.length],
    category: categories[i % categories.length],
    status: statuses[i % statuses.length],
    appliedAt: randomDate(new Date("2025-12-01"), new Date("2026-01-20")),
    meritRank: i % 4 === 0 ? 10 + (i % 50) : undefined,
    documentsVerified: i % 3 !== 0,
  };
});

export const students: Student[] = Array.from({ length: 20 }, (_, i) => ({
  id: `s-${i + 1}`,
  studentId: `STU${2024001 + i}`,
  name: ["Maya Patel", "Jonas Reeve", "Elena Ruiz", "Avery Chen", "Rahul Singh", "Sofia Kim", "Liam O'Brien", "Zara Ahmed", "Noah Park", "Emma Lopez"][i % 10] + (i >= 10 ? ` ${Math.floor(i / 10) + 1}` : ""),
  email: `student${i + 1}@college.edu`,
  program: programs[i % programs.length],
  semester: (i % 8) + 1,
  advisor: ["Dr. Lewis", "Prof. Ortega", "Dr. Malik", "Dr. Kim", "Dr. Singh"][i % 5],
  status: i % 10 === 7 ? "probation" : "active",
  enrolledAt: "2024-07-01",
}));

export const courses: Course[] = Array.from({ length: 18 }, (_, i) => ({
  id: `c-${i + 1}`,
  code: [`CS101`, `EC201`, `BBA301`, `MA101`, `PSY201`, `NUR240`, `CS210`, `EC202`, `BBA302`][i % 9] + (i >= 9 ? `-${i}` : ""),
  title: ["Data Structures", "Signals & Systems", "Marketing", "Calculus", "Psychology 101", "Healthcare Admin", "Database Systems", "Digital Circuits", "Finance"][i % 9],
  department: departments[i % departments.length],
  credits: [3, 4, 3, 4, 3][i % 5],
  instructor: ["Dr. Singh", "Prof. Hart", "Dr. Ngo", "Dr. Rahman", "Prof. Cole"][i % 5],
  capacity: 30 + (i % 3) * 10,
  enrolled: 20 + (i % 15),
  schedule: ["Mon 9-10, Wed 9-10", "Tue 11-12, Thu 11-12", "Mon 2-4"][i % 3],
}));

export const feeRecords: FeeRecord[] = [
  { id: "f1", studentId: "STU2024001", studentName: "Maya Patel", type: "Tuition", amount: 45000, dueDate: "2026-01-31", status: "pending" },
  { id: "f2", studentId: "STU2024002", studentName: "Jonas Reeve", type: "Tuition", amount: 45000, dueDate: "2026-01-31", status: "paid", paidAt: "2026-01-15" },
  { id: "f3", studentId: "STU2024003", studentName: "Elena Ruiz", type: "Lab", amount: 5000, dueDate: "2026-01-20", status: "overdue" },
  { id: "f4", studentId: "STU2024004", studentName: "Avery Chen", type: "Tuition", amount: 45000, dueDate: "2026-01-31", status: "pending" },
  { id: "f5", studentId: "STU2024005", studentName: "Rahul Singh", type: "Hostel", amount: 25000, dueDate: "2026-01-15", status: "paid", paidAt: "2026-01-10" },
];

export const staff: StaffMember[] = [
  { id: "e1", empId: "EMP1001", name: "Dr. Aisha Rahman", department: "Engineering", role: "Professor", email: "aisha@college.edu", joinDate: "2018-07-01", leaveBalance: 12, workload: "4 courses" },
  { id: "e2", empId: "EMP1002", name: "Prof. Andrew Cole", department: "Humanities", role: "Associate Prof", email: "andrew@college.edu", joinDate: "2019-03-01", leaveBalance: 18, workload: "3 courses" },
  { id: "e3", empId: "EMP1003", name: "Dr. Priya Menon", department: "Business", role: "Professor", email: "priya@college.edu", joinDate: "2017-08-01", leaveBalance: 8, workload: "2 courses" },
  { id: "e4", empId: "EMP1004", name: "Dr. Raj Singh", department: "Engineering", role: "Professor", email: "raj@college.edu", joinDate: "2016-01-01", leaveBalance: 5, workload: "4 courses" },
];

export const books: Book[] = [
  { id: "b1", title: "Introduction to Algorithms", author: "Cormen et al", isbn: "978-0262046305", category: "CS", copies: 10, available: 4, location: "A-101" },
  { id: "b2", title: "Digital Signal Processing", author: "Oppenheim", isbn: "978-0132141072", category: "ECE", copies: 6, available: 2, location: "A-102" },
  { id: "b3", title: "Principles of Marketing", author: "Kotler", isbn: "978-0134492513", category: "Business", copies: 8, available: 5, location: "B-201" },
];

export const libraryTransactions: LibraryTransaction[] = [
  { id: "lt1", bookTitle: "Introduction to Algorithms", borrowerId: "STU2024001", borrowerName: "Maya Patel", issuedAt: "2026-01-10", dueDate: "2026-01-24", fine: undefined },
  { id: "lt2", bookTitle: "Digital Signal Processing", borrowerId: "STU2024002", borrowerName: "Jonas Reeve", issuedAt: "2026-01-05", dueDate: "2026-01-19", returnedAt: "2026-01-18", fine: 0 },
  { id: "lt3", bookTitle: "Principles of Marketing", borrowerId: "STU2024003", borrowerName: "Elena Ruiz", issuedAt: "2025-12-28", dueDate: "2026-01-11", fine: 50 },
];

export const exams: Exam[] = [
  { id: "ex1", courseCode: "CS101", courseName: "Data Structures", date: "2026-02-10", slot: "9:00 AM", hall: "Hall A", status: "scheduled" },
  { id: "ex2", courseCode: "EC201", courseName: "Signals & Systems", date: "2026-02-11", slot: "2:00 PM", hall: "Hall B", status: "scheduled" },
  { id: "ex3", courseCode: "BBA301", courseName: "Marketing", date: "2026-02-09", slot: "9:00 AM", hall: "Hall C", status: "completed" },
];
