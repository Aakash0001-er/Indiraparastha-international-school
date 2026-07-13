import React, { useState } from 'react';
import { TEACHERS, DEPARTMENTS } from '../data/mockData';
import { getDepartmentBadgeColor, getDepartmentHoverColor } from '../utils/theme';
import { Search, Filter, GraduationCap, Clock, Award, Star } from 'lucide-react';

export const Faculty: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDept, setSelectedDept] = useState('All');

  // Filter logic
  const filteredTeachers = TEACHERS.filter(teacher => {
    const matchesSearch = teacher.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          teacher.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          teacher.qualification.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesDept = selectedDept === 'All' || teacher.departmentId === selectedDept;

    return matchesSearch && matchesDept;
  });

  const getDeptName = (deptId: string) => {
    const dept = DEPARTMENTS.find(d => d.id === deptId);
    return dept ? dept.name : 'General';
  };

  return (
    <div className="space-y-12 pb-16">
      {/* Banner */}
      <section className="bg-gradient-to-r from-schoolBlue-dark to-slate-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl font-extrabold">Faculty & Educators Directory</h1>
          <p className="text-slate-300 mt-3 max-w-xl mx-auto">
            Meet the experienced educators driving academic standards and student success at We Indraprastha.
          </p>
        </div>
      </section>

      {/* Filter and Search Container */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm p-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          {/* Search bar */}
          <div className="md:col-span-8 relative">
            <Search className="absolute left-4 top-3.5 text-slate-400" size={18} />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by educator name, qualification, or specialized subject..."
              className="w-full text-xs border border-slate-200 rounded-2xl pl-12 pr-4 py-3.5 focus:outline-none focus:border-schoolBlue font-semibold text-slate-700"
            />
          </div>

          {/* Department filter */}
          <div className="md:col-span-4 relative">
            <select
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value)}
              className="w-full text-xs border border-slate-200 rounded-2xl px-4 py-3.5 focus:outline-none focus:border-schoolBlue font-bold text-slate-600 appearance-none bg-no-repeat bg-right"
              style={{ backgroundImage: 'url("data:image/svg+xml;charset=UTF-8,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%2364748B\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3E%3Cpolyline points=\'6 9 12 15 18 9\'%3E%3C/polyline%3E%3C/svg%3E")', backgroundPosition: 'calc(100% - 16px) center', backgroundSize: '16px' }}
            >
              <option value="All">Filter by Department: All</option>
              {DEPARTMENTS.map((dept) => (
                <option key={dept.id} value={dept.id}>{dept.name}</option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Directory Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {filteredTeachers.length === 0 ? (
          <div className="text-center py-16 bg-white border border-slate-200/60 rounded-3xl text-slate-400 space-y-2">
            <Search className="mx-auto text-slate-300" size={40} />
            <p className="font-bold text-sm">No teacher records match active filter options.</p>
            <p className="text-xs text-slate-300">Try adjusting your query fields.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTeachers.map((teacher) => {
              const deptName = getDeptName(teacher.departmentId);
              const badgeColors = getDepartmentBadgeColor(deptName);
              return (
                <div
                  key={teacher.id}
                  className={`bg-white border border-slate-100 rounded-3xl p-6 shadow-sm flex flex-col justify-between hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group`}
                >
                  <div className="space-y-4">
                    {/* Header: Photo and Info */}
                    <div className="flex space-x-4">
                      <div className="w-20 h-20 rounded-2xl overflow-hidden shrink-0 border border-slate-100 bg-slate-150">
                        <img
                          src={teacher.photo}
                          alt={teacher.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="space-y-1">
                        <h3 className="font-extrabold text-slate-800 text-base leading-snug">
                          {teacher.name}
                        </h3>
                        <p className="text-xs text-slate-400 font-semibold">{teacher.designation}</p>
                        <span className={`text-[9px] border px-2 py-0.5 rounded-full font-bold uppercase ${badgeColors} inline-block`}>
                          Dept of {deptName}
                        </span>
                      </div>
                    </div>

                    {/* Qualifications & Bio */}
                    <div className="text-xs text-slate-500 leading-relaxed space-y-2">
                      <div className="flex items-start">
                        <GraduationCap size={15} className="mr-2 text-schoolBlue shrink-0 mt-0.5" />
                        <span className="font-semibold text-slate-700 italic">{teacher.qualification}</span>
                      </div>
                      <div className="flex items-start">
                        <Clock size={15} className="mr-2 text-schoolTeal shrink-0 mt-0.5" />
                        <span className="font-bold text-slate-600">Experience: {teacher.experience} Years</span>
                      </div>
                      <p className="pt-2 border-t border-slate-50 text-[11px]">
                        {teacher.bio}
                      </p>
                    </div>
                  </div>

                  {/* Subject Tag footer */}
                  <div className="mt-4 pt-4 border-t border-slate-50 flex justify-between items-center text-[10px] font-bold text-slate-400">
                    <span>Active Syllabus:</span>
                    <span className="text-schoolCoral uppercase tracking-wide bg-orange-50 px-2.5 py-1 rounded-xl">
                      {teacher.subject}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
