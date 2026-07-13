import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { DEPARTMENTS, TEACHERS, SUPPORT_SERVICES } from '../data/mockData';
import { getDepartmentColor, getDepartmentBorderColor, getDepartmentHoverColor } from '../utils/theme';
import { DynamicIcon } from '../components/DynamicIcon';
import { Sparkles, Calendar, BookOpen, GraduationCap } from 'lucide-react';

export const Departments: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedDeptId = searchParams.get('dept') || DEPARTMENTS[0].id;

  const currentDept = DEPARTMENTS.find(d => d.id === selectedDeptId) || DEPARTMENTS[0];
  const deptTeachers = TEACHERS.filter(t => t.departmentId === currentDept.id);

  const handleDeptSelect = (id: string) => {
    setSearchParams({ dept: id });
  };

  return (
    <div className="space-y-12 pb-16">
      {/* Header Banner */}
      <section className="bg-gradient-to-r from-schoolBlue-dark to-slate-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl font-extrabold">Academic Wings & Support Staff</h1>
          <p className="text-slate-300 mt-3 max-w-xl mx-auto">
            Explore our specialized educational curriculum wings, credentialed faculty members, and support units.
          </p>
        </div>
      </section>

      {/* Main Container */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Left Side: Department Selection Menu */}
        <div className="lg:col-span-1 space-y-4">
          <h3 className="text-slate-800 font-extrabold text-lg uppercase tracking-wider mb-4 border-b-2 pb-2 border-slate-200">
            Departments
          </h3>
          <div className="flex flex-col space-y-2">
            {DEPARTMENTS.map((dept) => {
              const isSelected = dept.id === currentDept.id;
              const colorClasses = getDepartmentColor(dept.id);
              return (
                <button
                  key={dept.id}
                  onClick={() => handleDeptSelect(dept.id)}
                  className={`w-full text-left px-4 py-3.5 rounded-2xl font-bold flex items-center justify-between border transition-all duration-200 ${
                    isSelected
                      ? `${colorClasses} shadow-md scale-[1.02]`
                      : 'bg-white hover:bg-slate-50 text-slate-600 border-slate-200'
                  }`}
                >
                  <span className="flex items-center">
                    <DynamicIcon name={dept.iconName} className="mr-3 shrink-0" size={20} />
                    {dept.name}
                  </span>
                  <span className="text-[10px] bg-white/40 border border-black/10 px-2 py-0.5 rounded-full font-bold">
                    K-12
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Side: Active Department Details & Faculty */}
        <div className="lg:col-span-3 space-y-8">
          {/* Department Card Details */}
          <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm p-8 space-y-6 relative overflow-hidden">
            {/* Dynamic Background Tint based on department color */}
            <div className={`absolute top-0 right-0 w-48 h-48 rounded-full blur-3xl opacity-10 -mr-10 -mt-10 bg-current`}></div>

            <div className="flex items-center space-x-3">
              <div className={`p-3.5 rounded-2xl border ${getDepartmentColor(currentDept.id)}`}>
                <DynamicIcon name={currentDept.iconName} size={30} />
              </div>
              <div>
                <h2 className="text-2xl font-extrabold text-slate-800">
                  Department of {currentDept.name}
                </h2>
                <p className="text-xs text-schoolCoral font-bold tracking-wider uppercase">
                  Active CBSE Program Wing
                </p>
              </div>
            </div>

            <p className="text-sm text-slate-500 leading-relaxed">
              {currentDept.description}
            </p>

            <div className="space-y-3">
              <h4 className="font-extrabold text-slate-800 text-sm flex items-center">
                <BookOpen size={16} className="mr-2 text-schoolBlue" />
                Subjects & Syllabus Covered:
              </h4>
              <div className="flex flex-wrap gap-2">
                {currentDept.subjects.map((sub, idx) => (
                  <span
                    key={idx}
                    className="bg-slate-50 border border-slate-200/60 text-slate-600 font-bold text-xs px-3.5 py-1.5 rounded-xl hover:bg-slate-100 transition-colors"
                  >
                    {sub}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Department Faculty Listing */}
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-extrabold text-slate-800 border-b pb-2">
                Educators & Teachers in {currentDept.name}
              </h3>
              <p className="text-xs text-slate-400 mt-1">Qualified professionals leading academic excellence.</p>
            </div>

            {deptTeachers.length === 0 ? (
              <div className="bg-slate-50 rounded-2xl p-8 text-center text-slate-400 text-sm">
                No teacher profiles registered for this department currently.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {deptTeachers.map((teacher) => (
                  <div
                    key={teacher.id}
                    className={`bg-white border rounded-3xl p-6 shadow-sm flex flex-col justify-between ${getDepartmentHoverColor(currentDept.id)} border-slate-100 hover:shadow-md transition-all duration-300`}
                  >
                    <div className="flex space-x-4">
                      <div className="w-20 h-20 rounded-2xl overflow-hidden shrink-0 border border-slate-100 bg-slate-200">
                        <img
                          src={teacher.photo}
                          alt={teacher.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-extrabold text-slate-800 text-base">{teacher.name}</h4>
                        <p className="text-xs text-slate-400 font-medium">{teacher.designation}</p>
                        <span className={`text-[10px] border px-2 py-0.5 rounded-full font-bold uppercase ${getDepartmentColor(currentDept.id)}`}>
                          {teacher.subject}
                        </span>
                      </div>
                    </div>
                    <div className="mt-4 pt-4 border-t border-slate-50 text-xs text-slate-500 leading-relaxed">
                      <p className="font-semibold text-slate-700">Qualification:</p>
                      <p className="italic text-slate-400 mb-2">{teacher.qualification}</p>
                      <p>{teacher.bio}</p>
                      <p className="mt-2 font-bold text-schoolBlue">Experience: {teacher.experience} Years</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Support & Professional Services section */}
      <section className="bg-slate-100/50 py-16 border-y border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-3xl font-extrabold text-schoolBlue-dark">Welfare & Support Staff</h2>
            <p className="text-slate-500 mt-2">Specialized services and administrators dedicated to student health, counseling, and logistical safety.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SUPPORT_SERVICES.map((service) => (
              <div
                key={service.id}
                className="bg-white border border-slate-200/60 rounded-3xl p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow"
              >
                <div className="space-y-4">
                  <span className="text-[10px] bg-teal-50 text-schoolTeal font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                    {service.name}
                  </span>
                  <div className="flex space-x-3 items-center">
                    <div className="w-12 h-12 rounded-xl overflow-hidden bg-slate-200 shrink-0">
                      <img
                        src={service.photo}
                        alt={service.staffName}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="font-extrabold text-slate-800 text-sm">{service.staffName}</h4>
                      <p className="text-[11px] text-slate-400">{service.role}</p>
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {service.description}
                  </p>
                </div>
                <div className="mt-4 pt-4 border-t border-slate-100 text-[11px] text-slate-400 space-y-1">
                  <p><span className="font-bold text-slate-600">Qualification:</span> {service.qualification}</p>
                  <p><span className="font-bold text-slate-600">Experience:</span> {service.experience} Years</p>
                  <p className="italic mt-1 leading-normal">"{service.bio}"</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
