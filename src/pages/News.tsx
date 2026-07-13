import React, { useState } from 'react';
import { EVENTS } from '../data/mockData';
import { Calendar, Tag, MapPin, Clock, Search, Sparkles } from 'lucide-react';

export const News: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = ['All', 'Academic', 'Sports', 'Cultural', 'Holiday'];

  // Filter events
  const filteredEvents = EVENTS.filter(event => {
    const matchesCategory = activeCategory === 'All' || event.category === activeCategory;
    const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          event.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case 'Academic': return 'bg-blue-50 text-schoolBlue border-blue-150';
      case 'Sports': return 'bg-orange-50 text-schoolCoral border-orange-150';
      case 'Cultural': return 'bg-pink-50 text-pink-700 border-pink-150';
      case 'Holiday': return 'bg-emerald-50 text-schoolTeal border-emerald-150';
      default: return 'bg-slate-50 text-slate-600 border-slate-200';
    }
  };

  return (
    <div className="space-y-12 pb-16">
      {/* Banner */}
      <section className="bg-gradient-to-r from-schoolTeal to-slate-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl font-extrabold flex items-center justify-center">
            <Calendar className="mr-3 text-schoolYellow shrink-0" size={32} />
            Newsroom & Notice Board
          </h1>
          <p className="text-slate-300 mt-3 max-w-xl mx-auto">
            Stay updated with upcoming student tournaments, term calendars, holidays, and academic announcements.
          </p>
        </div>
      </section>

      {/* Filter and Search */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl font-bold text-xs border transition-all duration-200 ${
                  activeCategory === cat
                    ? 'bg-schoolBlue border-schoolBlue text-white shadow-md'
                    : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-600'
                }`}
              >
                {cat === 'All' ? 'All Notices' : cat}
              </button>
            ))}
          </div>

          {/* Search box */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-3 text-slate-400" size={16} />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search announcements..."
              className="w-full text-xs border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 focus:outline-none focus:border-schoolBlue font-semibold text-slate-700"
            />
          </div>
        </div>
      </section>

      {/* Notices List */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {filteredEvents.length === 0 ? (
          <div className="text-center py-16 bg-white border border-slate-200/60 rounded-3xl text-slate-400 space-y-2">
            <Search className="mx-auto text-slate-300" size={40} />
            <p className="font-bold text-sm">No notices or events match search conditions.</p>
            <p className="text-xs text-slate-300">Try checking spelling tags.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredEvents.map((event) => {
              const eventDate = new Date(event.date);
              return (
                <div
                  key={event.id}
                  className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-5"
                >
                  {/* Date Badge Banner */}
                  <div className="bg-slate-50 border border-slate-200/60 rounded-2xl p-4 flex flex-col justify-center items-center font-bold text-center shrink-0 w-24 h-24 mx-auto sm:mx-0">
                    <span className="text-xs text-slate-400 font-semibold uppercase">
                      {eventDate.toLocaleString('default', { month: 'short' })}
                    </span>
                    <span className="text-3xl leading-none text-schoolBlue font-extrabold mt-0.5">
                      {eventDate.getDate()}
                    </span>
                    <span className="text-[10px] text-slate-400 font-bold tracking-wide mt-1">
                      {eventDate.getFullYear()}
                    </span>
                  </div>

                  {/* Content details */}
                  <div className="flex-grow flex flex-col justify-between space-y-3">
                    <div className="space-y-1">
                      <div className="flex items-center justify-between flex-wrap gap-2">
                        <span className={`text-[9px] border px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider ${getCategoryColor(event.category)}`}>
                          {event.category}
                        </span>
                        <div className="flex items-center text-[10px] text-slate-400 font-bold">
                          <Clock size={12} className="mr-1 text-slate-400 shrink-0" />
                          <span>8:30 AM - 2:00 PM</span>
                        </div>
                      </div>
                      <h3 className="font-extrabold text-slate-800 text-base leading-snug">
                        {event.title}
                      </h3>
                      <p className="text-xs text-slate-500 leading-relaxed pt-1">
                        {event.description}
                      </p>
                    </div>

                    {/* Venue tag */}
                    <div className="flex items-center text-[10px] text-slate-400 font-bold border-t border-slate-50 pt-3">
                      <MapPin size={12} className="mr-1 text-schoolCoral shrink-0" />
                      <span>Venue: Main School Campus Auditoriums</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* FAQ Accordion Section Preview */}
      <section className="bg-slate-100/50 py-16 border-y border-slate-200/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-schoolBlue-dark">Frequently Asked Questions</h2>
            <p className="text-slate-500 mt-2">Find quick guides on school schedules, admissions, and logistics.</p>
          </div>

          <div className="space-y-4">
            <FaqItem
              question="What is the CBSE school affiliation registration details?"
              answer="We Indiraparastha International School is fully affiliated with the Central Board of Secondary Education (CBSE), New Delhi, under affiliation number 2730999. The curriculum is mapped meticulously with NCERT guidelines."
            />
            <FaqItem
              question="What safety mechanisms are installed for GPS transport safety?"
              answer="Every school bus is equipped with a high-fidelity GPS tracking device, CCTV surveillance, emergency alarm triggers, and monitored by a senior transport administrator. Parents receive automated SMS alerts when buses enter routing boundaries."
            />
            <FaqItem
              question="Do you offer scholarship options for high-school candidates?"
              answer="Yes, the school offers academic scholarship waivers on tuition fees to students securing Grade points above 9.5 or outstanding medals in national athletic meets."
            />
            <FaqItem
              question="How do I access student reports or lab files?"
              answer="All grading cards, assignments, and curriculum calendars are updated on the school digital cloud. Parents receive customized logins to view student portfolios."
            />
          </div>
        </div>
      </section>
    </div>
  );
};

// Internal Accordion helper
const FaqItem: React.FC<{ question: string; answer: string }> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="bg-white border border-slate-200/60 rounded-2xl overflow-hidden shadow-sm transition-all duration-300">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full text-left p-5 font-bold text-slate-800 flex justify-between items-center hover:bg-slate-50 transition-colors text-sm sm:text-base"
      >
        <span>{question}</span>
        <span className={`text-slate-400 transform transition-transform duration-300 font-extrabold text-lg shrink-0 ml-4 ${isOpen ? 'rotate-180' : ''}`}>
          ↓
        </span>
      </button>
      {isOpen && (
        <div className="p-5 border-t border-slate-100 bg-slate-50/50 text-xs sm:text-sm text-slate-500 leading-relaxed animate-in slide-in-from-top-1 duration-200">
          {answer}
        </div>
      )}
    </div>
  );
};
