import React from 'react';
import { Target, Eye, Sparkles, Award, ShieldAlert, BookOpen, Music, ShieldCheck } from 'lucide-react';

export const About: React.FC = () => {
  const values = [
    { icon: <ShieldCheck size={28} className="text-schoolBlue" />, title: 'Integrity', desc: 'Inculcating strong moral principles, honesty, and accountability in everyday activities.' },
    { icon: <Sparkles size={28} className="text-schoolCoral" />, title: 'Excellence', desc: 'Striving for highest benchmarks in academic research, innovation, and career preparations.' },
    { icon: <Target size={28} className="text-schoolTeal" />, title: 'Empathy', desc: 'Promoting mutual respect, cultural awareness, and emotional intelligence.' },
    { icon: <Award size={28} className="text-schoolYellow-dark" />, title: 'Leadership', desc: 'Equipping candidates with critical thinking, resilience, and coordination capacity.' }
  ];

  const milestones = [
    { year: '2008', title: 'Foundation Stone', desc: 'We Indraprastha was inaugurated with 120 primary grade students.' },
    { year: '2012', title: 'Secondary Wing Accreditations', desc: 'Affiliated with the Central Board of Secondary Education (CBSE) for high-schooling.' },
    { year: '2016', title: 'Science & Robotics Lab Launch', desc: 'Unveiled advanced physics, chemistry, biology, and computational coding labs.' },
    { year: '2020', title: 'Global Digital Campus Accreditations', desc: 'Incorporated smart displays, virtual learning boards, and cloud classroom servers.' },
    { year: '2025', title: 'Green Campus Gold Certification', desc: 'Recognized for 100% solar operations, rainwater systems, and paperless logistics.' }
  ];

  const facilities = [
    {
      title: 'Advanced Scientific Labs',
      desc: 'Separate, fully-equipped physics, chemistry, and biology labs designed for high-school experimentation.',
      img: 'https://images.unsplash.com/photo-1564981797816-1043664bf78d?w=400&auto=format&fit=crop&q=80'
    },
    {
      title: 'Smart Library Center',
      desc: 'Contains over 30,000 reference books, journals, scientific papers, and high-speed digital research terminals.',
      img: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=400&auto=format&fit=crop&q=80'
    },
    {
      title: 'Sports Turf & Swimming Pool',
      desc: 'Olympic-sized swimming pools, covered synthetic basketball courts, and professional football turf.',
      img: 'https://images.unsplash.com/photo-1571844307560-f55aed61e718?w=400&auto=format&fit=crop&q=80'
    },
    {
      title: 'Robotics & AI Lab Hub',
      desc: 'Equipped with 3D printers, IoT microprocessors, and robotic kits to support computational algorithms.',
      img: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&auto=format&fit=crop&q=80'
    }
  ];

  return (
    <div className="space-y-16 pb-16">
      {/* Banner Header */}
      <section className="bg-gradient-to-r from-schoolBlue-dark to-slate-900 text-white py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl font-extrabold">About Our Legacy</h1>
          <p className="text-slate-300 mt-3 max-w-xl mx-auto">
            Discover the values, infrastructure, and pedagogical methods that make We Indraprastha International School an elite educational center.
          </p>
        </div>
      </section>

      {/* Vision & Mission Core */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-md flex items-start space-x-5">
          <div className="bg-blue-50 p-4 rounded-2xl text-schoolBlue shrink-0">
            <Target size={36} />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-800">Our Mission</h2>
            <p className="text-sm text-slate-500 leading-relaxed mt-3">
              To provide an inclusive, stimulating learning environment where students master analytical capabilities, develop global coordinates, build personal confidence, and lead ethical, productive lives.
            </p>
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-md flex items-start space-x-5">
          <div className="bg-teal-50 p-4 rounded-2xl text-schoolTeal shrink-0">
            <Eye size={36} />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-800">Our Vision</h2>
            <p className="text-sm text-slate-500 leading-relaxed mt-3">
              To stand as a leading global academy that champions academic breakthroughs, creative expression, technological innovations, and physical wellness to shape responsible leaders for tomorrow.
            </p>
          </div>
        </div>
      </section>

      {/* Message from Principal */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-slate-100/50 rounded-3xl border border-slate-200/50 p-8 md:p-12 flex flex-col md:flex-row items-center space-y-8 md:space-y-0 md:space-x-12">
        <div className="w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-white shadow-lg shrink-0">
          <img
            src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&auto=format&fit=crop&q=80"
            alt="Dr. Malini Iyer, Principal"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex-grow space-y-4">
          <h2 className="text-3xl font-extrabold text-schoolBlue-dark">From the Principal's Desk</h2>
          <blockquote className="text-slate-600 leading-relaxed text-base italic border-l-4 border-schoolCoral pl-4">
            "Education is not merely the acquisition of facts, but the training of the mind to think critically, innovate fearlessly, and act compassionately. At We Indraprastha, we encourage our children to embrace failures as stepping stones, ask challenging questions, and grow into thoughtful, resilient global citizens."
          </blockquote>
          <div>
            <h4 className="font-extrabold text-slate-800 text-lg">Dr. Malini Iyer</h4>
            <p className="text-xs text-schoolTeal font-bold uppercase tracking-wider">
              Principal, We Indraprastha International School
            </p>
            <p className="text-xs text-slate-400 mt-1">Ph.D. in Education Management, Harvard GSE</p>
          </div>
        </div>
      </section>

      {/* Core Values Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-3xl font-extrabold text-schoolBlue-dark">Our Pillars of Ethics</h2>
          <p className="text-slate-500 mt-2">These foundational values guide our students and teachers through every academic session.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, i) => (
            <div key={i} className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm text-center space-y-3">
              <div className="bg-slate-50 p-3 rounded-full inline-block">
                {v.icon}
              </div>
              <h3 className="font-bold text-slate-800 text-lg">{v.title}</h3>
              <p className="text-xs text-slate-500 leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Milestones History Timeline */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-extrabold text-schoolBlue-dark">Our Journey & Milestones</h2>
          <p className="text-slate-500 mt-2">A legacy built of diligence, growth, and student success over the years.</p>
        </div>

        <div className="relative border-l-2 border-slate-200 ml-4 md:ml-32 space-y-12">
          {milestones.map((m, idx) => (
            <div key={idx} className="relative pl-8 md:pl-12 group">
              {/* Timeline marker */}
              <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-white border-2 border-schoolBlue group-hover:bg-schoolCoral transition-colors"></div>
              {/* Year badge left side for md screen */}
              <div className="hidden md:block absolute -left-32 top-0.5 text-right w-24 text-schoolBlue font-extrabold text-xl">
                {m.year}
              </div>
              <div>
                <span className="md:hidden block text-schoolBlue font-extrabold text-lg mb-1">{m.year}</span>
                <h3 className="text-lg font-bold text-slate-800">{m.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed mt-1">{m.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Modern Campus Infrastructure */}
      <section id="infrastructure" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-extrabold text-schoolBlue-dark">State-Of-The-Art Infrastructure</h2>
          <p className="text-slate-500 mt-2">Providing facilities designed to optimize learning security and athletic progress.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {facilities.map((fac, idx) => (
            <div
              key={idx}
              className="bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-md flex flex-col sm:flex-row group hover:shadow-lg transition-shadow"
            >
              <div className="w-full sm:w-48 h-48 sm:h-auto shrink-0 relative overflow-hidden bg-slate-200">
                <img
                  src={fac.img}
                  alt={fac.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6 flex flex-col justify-center">
                <h3 className="font-extrabold text-slate-800 text-lg mb-2">{fac.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{fac.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
