import React, { useState } from 'react';
import { useAppState } from '../context/AppStateContext';
import { getDepartmentBadgeColor } from '../utils/theme';
import { Search, Filter, Eye, X, Award, Activity, Heart, Clock } from 'lucide-react';

export const Students: React.FC = () => {
  const { students } = useAppState();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGrade, setSelectedGrade] = useState('All');
  const [selectedDept, setSelectedDept] = useState('All');
  const [activeStudentModal, setActiveStudentModal] = useState<any>(null);

  // Extract unique grades for filters
  const grades = ['All', ...Array.from(new Set(students.map(s => s.grade))).sort((a, b) => {
    const numA = parseInt(a.replace(/^\D+/g, ''));
    const numB = parseInt(b.replace(/^\D+/g, ''));
    return numA - numB;
  })];

  // Extract unique streams/departments for filters
  const depts = ['All', ...Array.from(new Set(students.map(s => s.department || 'General')))];

  // Apply filters
  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          student.studentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          student.guardianName.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesGrade = selectedGrade === 'All' || student.grade === selectedGrade;

    const currentDeptValue = student.department || 'General';
    const matchesDept = selectedDept === 'All' || currentDeptValue === selectedDept;

    return matchesSearch && matchesGrade && matchesDept;
  });

  return (
    <div className="space-y-12 pb-16">
      {/* Banner */}
      <section className="bg-gradient-to-r from-schoolBlue to-slate-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl font-extrabold font-sans">Active Student Registry</h1>
          <p className="text-slate-300 mt-3 max-w-xl mx-auto">
            Search and view academic achievements, attendance summaries, and student portfolios.
          </p>
        </div>
      </section>

      {/* Filter and Search Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm p-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          {/* Search Inputs */}
          <div className="md:col-span-6 relative">
            <Search className="absolute left-4 top-3.5 text-slate-400" size={18} />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by student name, ID, or guardian..."
              className="w-full text-xs border border-slate-200 rounded-2xl pl-12 pr-4 py-3.5 focus:outline-none focus:border-schoolBlue font-semibold text-slate-700"
            />
          </div>

          {/* Grade Dropdown */}
          <div className="md:col-span-3 relative">
            <select
              value={selectedGrade}
              onChange={(e) => setSelectedGrade(e.target.value)}
              className="w-full text-xs border border-slate-200 rounded-2xl px-4 py-3.5 focus:outline-none focus:border-schoolBlue font-bold text-slate-600 appearance-none bg-no-repeat bg-right"
              style={{ backgroundImage: 'url("data:image/svg+xml;charset=UTF-8,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%2364748B\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3E%3Cpolyline points=\'6 9 12 15 18 9\'%3E%3C/polyline%3E%3C/svg%3E")', backgroundPosition: 'calc(100% - 16px) center', backgroundSize: '16px' }}
            >
              {grades.map((g, i) => (
                <option key={i} value={g}>{g === 'All' ? 'Filter by Grade: All' : g}</option>
              ))}
            </select>
          </div>

          {/* Department Dropdown */}
          <div className="md:col-span-3 relative">
            <select
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value)}
              className="w-full text-xs border border-slate-200 rounded-2xl px-4 py-3.5 focus:outline-none focus:border-schoolBlue font-bold text-slate-600 appearance-none bg-no-repeat bg-right"
              style={{ backgroundImage: 'url("data:image/svg+xml;charset=UTF-8,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%2364748B\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3E%3Cpolyline points=\'6 9 12 15 18 9\'%3E%3C/polyline%3E%3C/svg%3E")', backgroundPosition: 'calc(100% - 16px) center', backgroundSize: '16px' }}
            >
              {depts.map((d, i) => (
                <option key={i} value={d}>{d === 'All' ? 'Filter by Stream: All' : d}</option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Students Data Grid/Table */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm overflow-hidden">
          {filteredStudents.length === 0 ? (
            <div className="text-center py-16 text-slate-400 space-y-2">
              <Search className="mx-auto text-slate-300" size={40} />
              <p className="font-bold text-sm">No student records match active filter options.</p>
              <p className="text-xs text-slate-300">Try adjusting your spelling or category query.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200/60 text-slate-700 font-extrabold uppercase tracking-wide">
                    <th className="py-4 px-6">Student Name</th>
                    <th className="py-4 px-6">Student ID</th>
                    <th className="py-4 px-6">Class Wing</th>
                    <th className="py-4 px-6">Stream / Dept</th>
                    <th className="py-4 px-6 hidden md:table-cell">Admission Term</th>
                    <th className="py-4 px-6 text-right">View Portfolio</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-semibold text-slate-600">
                  {filteredStudents.map((student) => (
                    <tr key={student.studentId} className="hover:bg-slate-50/50 transition-colors">
                      <td className="py-4 px-6">
                        <div>
                          <p className="font-bold text-slate-800">{student.name}</p>
                          <p className="text-[10px] text-slate-400 md:hidden">ID: {student.studentId}</p>
                        </div>
                      </td>
                      <td className="py-4 px-6 font-mono text-xs">{student.studentId}</td>
                      <td className="py-4 px-6 font-bold text-schoolBlue">{student.grade} - {student.section}</td>
                      <td className="py-4 px-6">
                        <span className={`text-[10px] border px-2 py-0.5 rounded-full font-bold uppercase ${getDepartmentBadgeColor(student.department || 'General')}`}>
                          {student.department || 'General'}
                        </span>
                      </td>
                      <td className="py-4 px-6 hidden md:table-cell text-slate-400">{student.admissionDate}</td>
                      <td className="py-4 px-6 text-right">
                        <button
                          onClick={() => setActiveStudentModal(student)}
                          className="bg-slate-50 hover:bg-schoolBlue hover:text-white p-2 rounded-xl border border-slate-200 text-slate-500 transition-all duration-200"
                        >
                          <Eye size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>

      {/* Portfolio Details Modal */}
      {activeStudentModal && (
        <div className="fixed inset-0 bg-slate-900/65 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-6 shadow-2xl border border-slate-100 relative animate-in fade-in zoom-in-95 duration-200">
            {/* Close Button */}
            <button
              onClick={() => setActiveStudentModal(null)}
              className="absolute right-4 top-4 p-2 bg-slate-50 hover:bg-slate-100 rounded-xl text-slate-500 transition-colors"
            >
              <X size={18} />
            </button>

            {/* Modal Header */}
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-schoolBlue to-schoolTeal flex items-center justify-center text-white font-extrabold text-2xl">
                {activeStudentModal.name.charAt(0)}
              </div>
              <div className="space-y-1">
                <h3 className="text-xl font-extrabold text-slate-800 leading-tight">{activeStudentModal.name}</h3>
                <p className="text-xs text-slate-400 font-bold font-mono">ID: {activeStudentModal.studentId}</p>
                <div className="flex space-x-2 pt-0.5">
                  <span className="text-[10px] bg-blue-50 text-schoolBlue font-bold px-2 py-0.5 rounded">
                    {activeStudentModal.grade} - {activeStudentModal.section}
                  </span>
                  <span className={`text-[10px] border px-2 py-0.5 rounded font-bold uppercase ${getDepartmentBadgeColor(activeStudentModal.department || 'General')}`}>
                    {activeStudentModal.department || 'General'}
                  </span>
                </div>
              </div>
            </div>

            {/* Profile Grid */}
            <div className="grid grid-cols-2 gap-4 border-y border-slate-100 py-4 text-xs font-semibold text-slate-600">
              <div className="space-y-1">
                <p className="text-slate-400 text-[10px] uppercase font-bold tracking-wider">Guardian Name</p>
                <p className="text-slate-800">{activeStudentModal.guardianName}</p>
              </div>
              <div className="space-y-1">
                <p className="text-slate-400 text-[10px] uppercase font-bold tracking-wider">Guardian Contact</p>
                <p className="text-slate-800">{activeStudentModal.guardianContact}</p>
              </div>
              <div className="space-y-1">
                <p className="text-slate-400 text-[10px] uppercase font-bold tracking-wider">Date of Admission</p>
                <p className="text-slate-800">{activeStudentModal.admissionDate}</p>
              </div>
              <div className="space-y-1">
                <p className="text-slate-400 text-[10px] uppercase font-bold tracking-wider">Attendance Rate</p>
                <div className="flex items-center space-x-2">
                  <span className={`font-extrabold text-sm ${activeStudentModal.attendancePercent >= 90 ? 'text-emerald-600' : 'text-amber-500'}`}>
                    {activeStudentModal.attendancePercent}%
                  </span>
                  <span className="text-[9px] text-slate-400">(Term average)</span>
                </div>
              </div>
            </div>

            {/* Achievements List */}
            <div className="space-y-3">
              <h4 className="text-slate-800 font-extrabold text-sm flex items-center">
                <Award size={16} className="text-schoolYellow-dark mr-2 shrink-0" />
                Co-Curricular Achievements & Medals:
              </h4>
              {activeStudentModal.achievements && activeStudentModal.achievements.length > 0 ? (
                <ul className="space-y-2">
                  {activeStudentModal.achievements.map((ach: string, idx: number) => (
                    <li
                      key={idx}
                      className="bg-slate-50 border border-slate-100 rounded-xl px-4 py-2.5 text-xs text-slate-600 font-semibold flex items-start"
                    >
                      <span className="text-schoolCoral font-bold mr-2 shrink-0">•</span>
                      {ach}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-slate-400 italic">No special portfolio medals loaded in active term.</p>
              )}
            </div>

            {/* Footer buttons */}
            <button
              onClick={() => setActiveStudentModal(null)}
              className="bg-slate-900 hover:bg-slate-800 text-white font-bold w-full py-3 rounded-xl shadow-md text-xs uppercase tracking-wider transition-colors"
            >
              Close Profile Portfolio
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
