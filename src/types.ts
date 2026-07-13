export interface Teacher {
  id: string;
  name: string;
  photo: string;
  designation: string;
  qualification: string;
  experience: number; // in years
  bio: string;
  departmentId: string;
  subject: string;
}

export interface Student {
  name: string;
  studentId: string;
  grade: string;
  section: string;
  department?: string; // e.g. Science, Commerce, Arts (for high schoolers)
  admissionDate: string;
  guardianName: string;
  guardianContact: string;
  attendancePercent?: number;
  achievements?: string[];
}

export interface Department {
  id: string;
  name: string;
  description: string;
  subjects: string[];
  color: string; // e.g. green, blue, pink, orange (for dynamic tags)
  iconName: string; // Lucide icon identifier
}

export interface SupportService {
  id: string;
  name: string;
  description: string;
  staffName: string;
  qualification: string;
  role: string;
  experience: number;
  bio: string;
  photo: string;
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  rating: number;
  content: string;
  relation: string; // e.g. Parent of Grade 4 Student
}

export interface SchoolEvent {
  id: string;
  title: string;
  description: string;
  date: string;
  category: 'Sports' | 'Cultural' | 'Academic' | 'Holiday';
}

export interface GalleryImage {
  id: string;
  url: string;
  caption: string;
  category: 'Campus' | 'Events' | 'Sports' | 'Cultural' | 'Science' | 'Annual';
}

export interface Registration {
  id: string;
  studentName: string;
  dob: string;
  gender: string;
  grade: string;
  parentName: string;
  relationship: string;
  phone: string;
  email: string;
  address: string;
  previousSchool?: string;
  previousGrade?: string;
  stream?: string;
  submittedAt: string;
  documentName?: string;
}
