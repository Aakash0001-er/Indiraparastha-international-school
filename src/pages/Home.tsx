import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Users, Cpu, Award, BookOpen, Star, Calendar, ArrowRight, Sparkles, School } from 'lucide-react';
import { TESTIMONIALS, EVENTS, DEPARTMENTS } from '../data/mockData';

export const Home: React.FC = () => {
  // Simple animation for counters
  const [studentsCount, setStudentsCount] = useState(0);
  const [teachersCount, setTeachersCount] = useState(0);
  const [yearsCount, setYearsCount] = useState(0);

  useEffect(() => {
    const duration = 1200; // ms
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Easing function
      const easeOutQuad = (t: number) => t * (2 - t);
      const easedProgress = easeOutQuad(progress);

      setStudentsCount(Math.floor(easedProgress * 1500));
      setTeachersCount(Math.floor(easedProgress * 85));
      setYearsCount(Math.floor(easedProgress * 18));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, []);

  const whyChooseUs = [
    {
      icon: <Users className="text-schoolBlue" size={32} />,
      title: 'Expert Pedagogy',
      desc: 'Highly trained educators driving innovative CBSE curriculum methods.'
    },
    {
      icon: <Cpu className="text-schoolTeal" size={32} />,
      title: 'Smart Classrooms',
      desc: 'Equipped with digital boards, virtual labs, and AI programming modules.'
    },
    {
      icon: <ShieldCheck className="text-schoolYellow" size={32} />,
      title: 'Safe & Secure Campus',
      desc: 'GPS bus tracking, 24/7 CCTV surveillance, and specialized nurse desks.'
    },
    {
      icon: <Award className="text-schoolCoral" size={32} />,
      title: 'Holistic Growth',
      desc: 'Dedicated programs for robotics, fine arts, classical music, and athletics.'
    }
  ];

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="relative text-white gradient-bg overflow-hidden py-24 px-4 sm:px-6 lg:px-8">
        {/* Abstract background shapes */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-black/10 rounded-full blur-3xl -ml-20 -mb-20"></div>

        <div className="max-w-7xl mx-auto flex flex-col items-center text-center relative z-10">
          <div className="inline-flex items-center space-x-2 bg-white/15 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide uppercase border border-white/20 mb-6 backdrop-blur-sm animate-bounce">
            <Sparkles size={14} className="text-schoolYellow" />
            <span>Admissions Open for Academic Year 2026-27</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-none mb-6">
            We Indraprastha <br />
            <span className="text-schoolYellow">International School</span>
          </h1>

          <p className="max-w-2xl text-lg sm:text-xl text-slate-100 mb-8 font-medium">
            Empowering Minds, Shaping Futures. We foster educational excellence, creativity, and robust moral values in K-12 learning wings.
          </p>

          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <Link
              to="/admissions"
              className="bg-schoolCoral hover:bg-schoolCoral-dark text-white font-bold px-8 py-3.5 rounded-xl shadow-lg hover:scale-105 transition-all text-center"
            >
              Register / Admission Form
            </Link>
            <Link
              to="/about"
              className="bg-white/15 hover:bg-white/25 text-white border border-white/30 font-bold px-8 py-3.5 rounded-xl backdrop-blur-sm hover:scale-105 transition-all text-center"
            >
              Explore Our Campus
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Counter Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 relative z-20">
        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-8 md:p-10 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          <div className="border-r border-slate-100 last:border-0 p-4">
            <p className="text-4xl md:text-5xl font-extrabold text-schoolBlue animate-count">{yearsCount}+</p>
            <p className="text-xs sm:text-sm font-bold text-slate-500 uppercase tracking-wide mt-2">Years of Legacy</p>
          </div>
          <div className="border-r border-slate-100 last:border-0 p-4">
            <p className="text-4xl md:text-5xl font-extrabold text-schoolTeal animate-count">{studentsCount}+</p>
            <p className="text-xs sm:text-sm font-bold text-slate-500 uppercase tracking-wide mt-2">Active Students</p>
          </div>
          <div className="border-r border-slate-100 last:border-0 p-4">
            <p className="text-4xl md:text-5xl font-extrabold text-schoolCoral animate-count">{teachersCount}+</p>
            <p className="text-xs sm:text-sm font-bold text-slate-500 uppercase tracking-wide mt-2">Specialist Teachers</p>
          </div>
          <div className="p-4">
            <p className="text-4xl md:text-5xl font-extrabold text-schoolYellow-dark animate-count">100%</p>
            <p className="text-xs sm:text-sm font-bold text-slate-500 uppercase tracking-wide mt-2">CBSE Pass Rate</p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-schoolBlue-dark">Why We Indiraparastha?</h2>
          <p className="text-slate-500 font-medium mt-3">
            Providing comprehensive educational models designed to mold global leaders, logical thinkers, and innovators of tomorrow.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyChooseUs.map((item, idx) => (
            <div
              key={idx}
              className="bg-white border border-slate-100 rounded-2xl p-6 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="bg-slate-50 p-4 rounded-xl inline-block mb-4 group-hover:bg-blue-50 transition-colors">
                {item.icon}
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-2">{item.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Academic Wings Preview */}
      <section className="bg-slate-100/50 py-16 border-y border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10">
            <div>
              <h2 className="text-3xl font-extrabold text-schoolBlue-dark">Academic Programs Overview</h2>
              <p className="text-slate-500 mt-2">Discover our specialized departments and academic excellence pillars.</p>
            </div>
            <Link
              to="/departments"
              className="text-schoolTeal hover:text-schoolBlue font-bold text-sm flex items-center mt-4 md:mt-0 group"
            >
              <span>View All Academic Wings</span>
              <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {DEPARTMENTS.slice(0, 3).map((dept) => (
              <div
                key={dept.id}
                className="bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden flex flex-col h-full hover:shadow-lg transition-shadow"
              >
                <div className="bg-schoolBlue text-white p-6 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full blur-xl -mr-5 -mt-5"></div>
                  <h3 className="text-xl font-bold">{dept.name}</h3>
                  <span className="text-xs bg-white/20 px-2 py-0.5 rounded font-semibold mt-2 inline-block">
                    K-12 Syllabus
                  </span>
                </div>
                <div className="p-6 flex-grow flex flex-col justify-between">
                  <p className="text-sm text-slate-500 leading-relaxed mb-4">
                    {dept.description.substring(0, 120)}...
                  </p>
                  <Link
                    to={`/departments?dept=${dept.id}`}
                    className="text-schoolCoral hover:text-schoolCoral-dark font-bold text-sm inline-flex items-center"
                  >
                    Explore Subjects & Teachers
                    <ArrowRight size={14} className="ml-1" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Notice Board & Events Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* News & Notices */}
        <div>
          <h2 className="text-2xl font-extrabold text-schoolBlue-dark mb-6 border-b pb-3">Notice Board</h2>
          <div className="space-y-4">
            {EVENTS.slice(0, 3).map((event) => (
              <div
                key={event.id}
                className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm hover:shadow-md transition-shadow flex space-x-4 items-start"
              >
                <div className="bg-blue-50 text-schoolBlue p-3 rounded-xl flex flex-col justify-center items-center font-bold text-center shrink-0 w-16">
                  <span className="text-xs text-slate-400 font-semibold uppercase">
                    {new Date(event.date).toLocaleString('default', { month: 'short' })}
                  </span>
                  <span className="text-xl leading-none text-schoolBlue-dark">
                    {new Date(event.date).getDate()}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] bg-slate-100 text-slate-600 font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                    {event.category}
                  </span>
                  <h3 className="text-base font-bold text-slate-800 mt-1 hover:text-schoolBlue transition-colors">
                    <Link to="/news">{event.title}</Link>
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    {event.description.substring(0, 100)}...
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div>
          <h2 className="text-2xl font-extrabold text-schoolBlue-dark mb-6 border-b pb-3">
            Voices of Trust (Parents & Alums)
          </h2>
          <div className="space-y-4">
            {TESTIMONIALS.slice(0, 2).map((test) => (
              <div key={test.id} className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
                <div className="flex space-x-1 mb-3">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} size={16} className="fill-schoolYellow text-schoolYellow" />
                  ))}
                </div>
                <p className="text-sm text-slate-600 leading-relaxed italic mb-4">
                  "{test.content}"
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-bold text-slate-800">{test.author}</span>
                  <span className="text-xs bg-teal-50 text-schoolTeal font-semibold px-2 py-0.5 rounded">
                    {test.relation}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call To Action admissions banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-tr from-slate-900 via-schoolBlue-dark to-slate-900 text-white rounded-3xl p-8 md:p-12 shadow-xl relative overflow-hidden flex flex-col md:flex-row md:items-center md:justify-between space-y-6 md:space-y-0">
          <div className="absolute top-0 right-0 w-80 h-80 bg-schoolTeal/10 rounded-full blur-3xl -mr-10 -mt-10"></div>
          <div className="max-w-xl relative z-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold">Ready to Join Indraprastha?</h2>
            <p className="text-slate-300 text-sm sm:text-base mt-2 leading-relaxed">
              Unlock a future of infinite possibilities for your child. Explore our fee structure, visit the campus, or reserve your seat today.
            </p>
          </div>
          <div className="flex shrink-0 relative z-10">
            <Link
              to="/admissions"
              className="bg-schoolCoral hover:bg-schoolCoral-dark text-white font-bold px-8 py-3.5 rounded-xl shadow-md hover:scale-105 transform transition-all text-center w-full md:w-auto"
            >
              Begin Admissions Process
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
