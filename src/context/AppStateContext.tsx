import React, { createContext, useContext, useState, useEffect } from 'react';
import { Registration, Student } from '../types';
import { STUDENTS as INITIAL_STUDENTS } from '../data/mockData';

interface AppStateContextType {
  registrations: Registration[];
  addRegistration: (registration: Omit<Registration, 'id' | 'submittedAt'>) => Registration;
  students: Student[];
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

const AppStateContext = createContext<AppStateContextType | undefined>(undefined);

export const AppStateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Try to load registrations from localStorage, or initialize with mock items
  const [registrations, setRegistrations] = useState<Registration[]>(() => {
    const saved = localStorage.getItem('school_registrations');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Error parsing registrations', e);
      }
    }
    // Default initial mock registrations
    return [
      {
        id: 'REG-2026-9874',
        studentName: 'Vihaan Saxena',
        dob: '2015-05-18',
        gender: 'Male',
        grade: 'Grade 6',
        parentName: 'Alok Saxena',
        relationship: 'Father',
        phone: '+91 98321 09876',
        email: 'alok.saxena@example.com',
        address: 'Sec-15, Rohini, New Delhi',
        previousSchool: 'Lotus Valley Public School',
        previousGrade: 'Grade 5 (A Grade)',
        submittedAt: '2026-07-10T11:20:00.000Z'
      },
      {
        id: 'REG-2026-1245',
        studentName: 'Riya Singhal',
        dob: '2012-11-04',
        gender: 'Female',
        grade: 'Grade 9',
        parentName: 'Sanjay Singhal',
        relationship: 'Father',
        phone: '+91 99112 23344',
        email: 'sanjay.singhal@example.com',
        address: 'GK-2, New Delhi',
        previousSchool: 'Modern School Barakhamba',
        previousGrade: 'Grade 8 (92%)',
        submittedAt: '2026-07-12T14:45:00.000Z'
      }
    ];
  });

  const [students, setStudents] = useState<Student[]>(INITIAL_STUDENTS);
  const [searchQuery, setSearchQuery] = useState('');

  // Sync registrations to localStorage
  useEffect(() => {
    localStorage.setItem('school_registrations', JSON.stringify(registrations));
  }, [registrations]);

  const addRegistration = (newReg: Omit<Registration, 'id' | 'submittedAt'>) => {
    const uniqueId = `REG-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const formattedReg: Registration = {
      ...newReg,
      id: uniqueId,
      submittedAt: new Date().toISOString()
    };

    setRegistrations((prev) => [formattedReg, ...prev]);

    // Also dynamically add this student into the active mock student registry
    // to simulate a live database integration!
    const newStudent: Student = {
      name: newReg.studentName,
      studentId: `IIS-2026-${Math.floor(500 + Math.random() * 500)}`,
      grade: newReg.grade,
      section: 'A',
      department: newReg.stream || 'General',
      admissionDate: new Date().toISOString().split('T')[0],
      guardianName: newReg.parentName,
      guardianContact: newReg.phone,
      attendancePercent: 100, // New student starts with perfect attendance
      achievements: ['Newly Registered / Admission Confirmed']
    };

    setStudents((prev) => [newStudent, ...prev]);

    return formattedReg;
  };

  return (
    <AppStateContext.Provider
      value={{
        registrations,
        addRegistration,
        students,
        searchQuery,
        setSearchQuery
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
};

export const useAppState = () => {
  const context = useContext(AppStateContext);
  if (!context) {
    throw new Error('useAppState must be used within an AppStateProvider');
  }
  return context;
};
