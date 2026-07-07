export interface User {
  id: string;
  uid?: string;
  name?: string;
  email: string;
  role: 'student' | 'faculty' | 'admin' | 'recruiter' | 'tpo' | 'readonly' | string;
  department?: string;
  facultyId?: string;
  cgpa?: number;
  branch?: string;
  skills?: string;
  isVerified?: boolean; // Document verification status
  createdAt?: any; // Firestore Timestamp
}

export interface Company {
  id: string;
  name: string;
  hrContact: string;
  hrEmail: string;
  industry: string;
  pastHires: number;
  createdAt?: any;
}

export interface PlacementDrive {
  id: string;
  companyId: string;
  companyName: string;
  jobTitle: string;
  date: string;
  venue: string;
  rounds: string[];
  eligibility: {
    minCGPA: number;
    branches: string[];
    maxBacklogs: number;
  };
  status: 'upcoming' | 'ongoing' | 'completed';
  createdAt?: any;
}

export interface Job {
  id: string;
  company: string;
  title: string;
  type: string;
  location: string;
  skills?: string;
  stipend?: string;
  ctc?: string;
  minCGPA?: number;
  createdAt?: any;
}

export interface NotificationItem {
  id: string;
  title: string;
  description: string;
  from: string;
  target?: string;
  badge?: number;
  role?: string;
  createdAt?: any;
}

export interface Post {
  id: string;
  title: string;
  description: string;
  from: string;
  role?: string;
  createdAt?: any;
}
