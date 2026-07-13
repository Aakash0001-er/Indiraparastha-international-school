import React from 'react';
import { BookOpen, Award, Compass, Heart, Users, Sparkles, ChevronRight } from 'lucide-react';

export const Academics: React.FC = () => {
  const curriculumWings = [
    {
      title: 'Primary Wing (Grades I - V)',
      tagline: 'Foundational & Inquiry-based learning',
      focus: 'Emphasizes interactive numerical calculations, reading capabilities, science inquiry models, and visual fine arts. We focus on conceptual clarity and motor skills through gamified scripts.',
      subjects: ['English Language', 'Mathematics', 'Environmental Studies', 'General Knowledge', 'Second Language', 'Art & Craft']
    },
    {
      title: 'Middle School (Grades VI - VIII)',
      tagline: 'Analytical & Experiential pedagogy',
      focus: 'Bridging logic with application. Focuses on specialized laboratory physics/chemistry/biology concepts, computational algebra, history and geography systems, coding, and team sports.',
      subjects: ['English Lit & Gram', 'Pure Mathematics', 'Physics, Chemistry, Biology', 'History, Civics, Geography', 'Third Language (French/German)', 'ICT/Coding']
    },
    {
      title: 'Senior Secondary (Grades IX - XII)',
      tagline: 'Specialization & Rigorous preparation',
      focus: 'Prepares students for CBSE board evaluations and college entrance standards. Offers distinct stream selections (Science, Commerce, Arts) with intensive practice and laboratory projects.',
      subjects: ['Elective English', 'Physics/Chemistry/Bio/CS', 'Accountancy/BST/Economics', 'Math/Applied Statistics', 'Political Science/History/Psychology']
    }
  ];

  const gradingSystem = [
    { grade: 'A1', range: '91% - 100%', points: '10.0', desc: 'Outstanding achievement across assessment trials.' },
    { grade: 'A2', range: '81% - 90%', points: '9.0', desc: 'Excellent performance, showing strong analytical skills.' },
    { grade: 'B1', range: '71% - 80%', points: '8.0', desc: 'Very good, with solid understanding of concepts.' },
    { grade: 'B2', range: '61% - 70%', points: '7.0', desc: 'Good work, capability to improve with guidance.' },
    { grade: 'C1', range: '51% - 60%', points: '6.0', desc: 'Satisfactory, basic understanding of core modules.' },
    { grade: 'D', range: '33% - 40%', points: '4.0', desc: 'Passing threshold. Needs reinforcement counseling.' }
  ];

  const coCurricular = [
    { icon: <Cpu className="text-schoolBlue" />, title: 'Robotics & AI Club', desc: 'Designing solar power generators, programming Arduino kits, and competing in state leagues.' },
    { icon: <Award className="text-schoolCoral" />, title: 'Model United Nations', desc: 'Honing diplomacy, geopolitical reasoning, and debating skills on global problems.' },
    { icon: <Palette className="text-schoolTeal" />, title: 'Symphony & Canvas Art', desc: 'Orchestrating classical violins, vocal chorals, and preparing canvases for exhibitions.' },
    { icon: <Dribbble className="text-schoolYellow-dark" />, title: 'Sports Academies', desc: 'Coaching leagues for basketball, soccer, swimming galas, and professional athletic meets.' }
  ];

  // Helper icons
  const icons: Record<string, React.ReactNode> = {
    'Robotics & AI Club': <Compass className="text-schoolBlue" size={24} />,
    'Model United Nations': <Users className="text-schoolCoral" size={24} />,
    'Symphony & Canvas Art': <Sparkles className="text-schoolTeal" size={24} />,
    'Sports Academies': <Award className="text-schoolYellow-dark" size={24} />
  };

  return (
    <div className="space-y-16 pb-16">
      {/* Banner Header */}
      <section className="bg-gradient-to-r from-schoolTeal to-slate-900 text-white py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl font-extrabold">Academics & Pedagogy</h1>
          <p className="text-slate-300 mt-3 max-w-xl mx-auto">
            Explore our curriculum wings, grading frameworks, co-curricular societies, and exam patterns at We Indraprastha.
          </p>
        </div>
      </section>

      {/* Curriculum Overviews */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-extrabold text-schoolBlue-dark">Curriculum Hierarchy</h2>
          <p className="text-slate-500 mt-2">Customized education models aligning CBSE guidelines with international perspectives.</p>
        </div>

        <div className="space-y-8">
          {curriculumWings.map((wing, idx) => (
            <div
              key={idx}
              className="bg-white border border-slate-100 rounded-3xl shadow-sm hover:shadow-md transition-shadow p-8 flex flex-col lg:flex-row lg:items-start lg:space-x-8"
            >
              <div className="lg:w-1/3 mb-6 lg:mb-0 space-y-2">
                <span className="text-xs bg-blue-50 text-schoolBlue font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                  Syllabus Segment
                </span>
                <h3 className="text-2xl font-extrabold text-slate-800 pt-2">{wing.title}</h3>
                <p className="text-xs font-semibold text-schoolCoral tracking-wide uppercase">{wing.tagline}</p>
              </div>
              <div className="lg:w-2/3 space-y-5">
                <p className="text-sm text-slate-500 leading-relaxed">{wing.focus}</p>
                <div>
                  <h4 className="font-extrabold text-slate-800 text-sm mb-3">Key Subjects:</h4>
                  <div className="flex flex-wrap gap-2">
                    {wing.subjects.map((sub, sIdx) => (
                      <span
                        key={sIdx}
                        className="bg-slate-50 border border-slate-200/60 rounded-xl px-3 py-1 text-xs text-slate-600 font-bold flex items-center hover:bg-slate-100 transition-colors cursor-default"
                      >
                        <ChevronRight size={12} className="mr-1 text-schoolTeal shrink-0" />
                        {sub}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Grading & Exams section */}
      <section className="bg-slate-100/50 py-16 border-y border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Text panel */}
          <div className="lg:col-span-1 space-y-4 self-center">
            <span className="text-xs bg-orange-50 text-schoolCoral font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
              Assessment Standards
            </span>
            <h2 className="text-3xl font-extrabold text-schoolBlue-dark">CBSE Evaluation Pattern</h2>
            <p className="text-sm text-slate-500 leading-relaxed">
              We Indiraparastha practices Continuous and Comprehensive Evaluation (CCE). The academic year is divided into two terms, each containing two Formative Assessments (FA) and one Summative Assessment (SA).
            </p>
            <div className="bg-white p-5 rounded-2xl border border-slate-200/60 text-xs text-slate-500 space-y-2">
              <p className="font-bold text-slate-800">Key Dates:</p>
              <p>• Term 1 Examinations: Mid-September</p>
              <p>• Term 2 Examinations: Early March</p>
              <p>• Mock Board Tests (Grade X/XII): Jan-Feb</p>
            </div>
          </div>

          {/* Table panel */}
          <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200/60 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200/60 text-slate-700 font-extrabold">
                    <th className="py-4 px-6">Grade Scale</th>
                    <th className="py-4 px-6">Mark Range</th>
                    <th className="py-4 px-6">Grade Point</th>
                    <th className="py-4 px-6 hidden sm:table-cell">Remarks</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {gradingSystem.map((g, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                      <td className="py-3 px-6 font-bold text-schoolBlue">{g.grade}</td>
                      <td className="py-3 px-6 text-slate-600 font-semibold">{g.range}</td>
                      <td className="py-3 px-6 text-slate-800 font-extrabold">{g.points}</td>
                      <td className="py-3 px-6 text-slate-400 text-xs hidden sm:table-cell">{g.desc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Co-Curricular & Clubs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-extrabold text-schoolBlue-dark">Beyond Academics</h2>
          <p className="text-slate-500 mt-2">Nurturing specific student skills, critical thinking, and coordination through active clubs.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {coCurricular.map((club, idx) => (
            <div
              key={idx}
              className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm flex items-start space-x-5 hover:shadow-md transition-shadow group"
            >
              <div className="bg-slate-50 p-4 rounded-2xl group-hover:bg-blue-50 transition-colors shrink-0">
                {icons[club.title] || <BookOpen size={24} />}
              </div>
              <div>
                <h3 className="font-extrabold text-slate-800 text-lg mb-1">{club.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{club.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
