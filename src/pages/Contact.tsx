import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle, Sparkles } from 'lucide-react';

export const Contact: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const tempErrors: Record<string, string> = {};
    if (!name.trim()) tempErrors.name = 'Please provide your full name';
    if (!subject.trim()) tempErrors.subject = 'Subject field is required';
    if (!message.trim()) tempErrors.message = 'Please type your message description';

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      tempErrors.email = 'Email address is required';
    } else if (!emailRegex.test(email)) {
      tempErrors.email = 'Invalid email address format';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    // Mock API submission success
    setSuccess(true);
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
    setErrors({});
  };

  const departmentsContact = [
    { title: 'General Admissions Desk', email: 'admissions@indiraprastha.edu.in', phone: 'Extn: 102' },
    { title: 'Accounts & Tuition Office', email: 'accounts@indiraprastha.edu.in', phone: 'Extn: 104' },
    { title: 'Administrative Support Desk', email: 'admin@indiraprastha.edu.in', phone: 'Extn: 100' },
    { title: 'Principal Coordinator Desk', email: 'principal@indiraprastha.edu.in', phone: 'Extn: 111' }
  ];

  return (
    <div className="space-y-12 pb-16">
      {/* Banner */}
      <section className="bg-gradient-to-r from-schoolBlue-dark to-slate-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl font-extrabold font-sans">Contact Our Desks</h1>
          <p className="text-slate-300 mt-3 max-w-xl mx-auto">
            Get in touch with admissions, administration, transport desks, or plan a campus visit.
          </p>
        </div>
      </section>

      {/* Contact Grid details & Forms */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Side: Contact details */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-3">
            <h2 className="text-2xl font-extrabold text-schoolBlue-dark">Administrative Office Coordinates</h2>
            <p className="text-slate-500 text-sm leading-relaxed">
              We look forward to welcoming you to our campus. Visits are scheduled between 9:00 AM and 2:00 PM on working days.
            </p>
          </div>

          {/* Quick info list */}
          <div className="space-y-4">
            <div className="bg-white border border-slate-100 rounded-3xl p-5 shadow-sm flex items-start space-x-4">
              <div className="bg-blue-50 p-3 rounded-2xl text-schoolBlue shrink-0">
                <MapPin size={22} />
              </div>
              <div className="text-sm">
                <h4 className="font-extrabold text-slate-800">Campus Location Address</h4>
                <p className="text-slate-500 mt-1">Plot No. 12, Institutional Area, Sector-24, Rohini, New Delhi, 110085</p>
              </div>
            </div>

            <div className="bg-white border border-slate-100 rounded-3xl p-5 shadow-sm flex items-start space-x-4">
              <div className="bg-orange-50 p-3 rounded-2xl text-schoolCoral shrink-0">
                <Phone size={22} />
              </div>
              <div className="text-sm">
                <h4 className="font-extrabold text-slate-800">Helplines & Direct Calls</h4>
                <p className="text-slate-500 mt-1">+91 11 4567 8900, +91 99999 88888</p>
              </div>
            </div>

            <div className="bg-white border border-slate-100 rounded-3xl p-5 shadow-sm flex items-start space-x-4">
              <div className="bg-teal-50 p-3 rounded-2xl text-schoolTeal shrink-0">
                <Mail size={22} />
              </div>
              <div className="text-sm">
                <h4 className="font-extrabold text-slate-800">Official Correspondence Email</h4>
                <p className="text-slate-500 mt-1">info@indiraprastha.edu.in</p>
              </div>
            </div>

            <div className="bg-white border border-slate-100 rounded-3xl p-5 shadow-sm flex items-start space-x-4">
              <div className="bg-amber-50 p-3 rounded-2xl text-schoolYellow-dark shrink-0">
                <Clock size={22} />
              </div>
              <div className="text-sm">
                <h4 className="font-extrabold text-slate-800">Working Office Hours</h4>
                <p className="text-slate-500 mt-1">Monday - Saturday: 8:00 AM - 3:00 PM (Closed on Holidays)</p>
              </div>
            </div>
          </div>

          {/* Department Contact Grid */}
          <div className="bg-slate-900 text-white rounded-3xl p-6 shadow-md border border-slate-800 space-y-4">
            <h3 className="text-base font-extrabold text-white pb-3 border-b border-slate-800">
              Department Direct Lines
            </h3>
            <div className="divide-y divide-slate-800 text-xs">
              {departmentsContact.map((dept, idx) => (
                <div key={idx} className="py-3 first:pt-0 last:pb-0 flex justify-between items-center flex-wrap gap-2">
                  <div>
                    <p className="font-bold text-slate-100">{dept.title}</p>
                    <p className="text-slate-400 font-mono mt-0.5">{dept.email}</p>
                  </div>
                  <span className="bg-slate-800 text-slate-300 font-mono font-bold px-2 py-0.5 rounded text-[10px]">
                    {dept.phone}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Form & Map Placeholder */}
        <div className="lg:col-span-7 space-y-8">
          <div className="bg-white border border-slate-200/60 shadow-xl rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="border-b pb-3 border-slate-100">
              <h3 className="text-xl font-extrabold text-slate-800">Send an Inquiry Ticket</h3>
              <p className="text-xs text-slate-400 mt-0.5">We reply to query messages within 24 operational hours.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-600">Full Name *</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="E.g., Alok Singhal"
                    className="w-full text-xs border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-schoolBlue font-semibold text-slate-700"
                  />
                  {errors.name && <p className="text-[10px] text-red-500 font-bold">{errors.name}</p>}
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-600">Email Address *</label>
                  <input
                    type="text"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="E.g., alok@example.com"
                    className="w-full text-xs border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-schoolBlue font-semibold text-slate-700"
                  />
                  {errors.email && <p className="text-[10px] text-red-500 font-bold">{errors.email}</p>}
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-600">Subject / Category *</label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="E.g., Admission Inquiry Grade 9"
                  className="w-full text-xs border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-schoolBlue font-semibold text-slate-700"
                />
                {errors.subject && <p className="text-[10px] text-red-500 font-bold">{errors.subject}</p>}
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-600">Message Description *</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Detail your request or scheduling queries..."
                  rows={4}
                  className="w-full text-xs border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-schoolBlue font-semibold text-slate-700 resize-none"
                />
                {errors.message && <p className="text-[10px] text-red-500 font-bold">{errors.message}</p>}
              </div>

              <button
                type="submit"
                className="bg-schoolCoral hover:bg-schoolCoral-dark text-white font-bold w-full py-3 rounded-xl shadow-md flex items-center justify-center text-xs sm:text-sm uppercase tracking-wide transition-all transform hover:-translate-y-0.5"
              >
                <Send size={15} className="mr-2" /> Submit Inquiry Ticket
              </button>
            </form>
          </div>

          {/* Map box placeholder */}
          <div className="bg-white border border-slate-200/60 rounded-3xl overflow-hidden shadow-sm aspect-video relative group">
            {/* Mock Map Image */}
            <img
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&auto=format&fit=crop&q=80"
              alt="Rohini Sector 24 Map coordinates"
              className="w-full h-full object-cover grayscale opacity-85 group-hover:grayscale-0 transition-all duration-500"
            />
            {/* Interactive Badge on map */}
            <div className="absolute inset-0 flex items-center justify-center bg-slate-900/10 hover:bg-slate-900/0 transition-all">
              <div className="bg-white/95 border border-slate-100 rounded-2xl shadow-xl px-5 py-3 text-center max-w-xs space-y-1 backdrop-blur-sm animate-bounce">
                <MapPin size={24} className="mx-auto text-schoolCoral" />
                <h4 className="font-extrabold text-slate-800 text-xs">We Indraprastha</h4>
                <p className="text-[9px] text-slate-400 font-semibold leading-normal">Sector 24 Institutional Area, Rohini, New Delhi</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Success Modal */}
      {success && (
        <div className="fixed inset-0 bg-slate-900/65 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-8 text-center space-y-4 shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95 duration-200">
            <div className="bg-teal-50 text-schoolTeal w-16 h-16 rounded-full flex items-center justify-center mx-auto border-2 border-teal-100">
              <CheckCircle size={36} />
            </div>
            <div>
              <h3 className="text-xl font-extrabold text-slate-800">Inquiry Ticket Created!</h3>
              <p className="text-xs text-slate-400 mt-1 font-semibold leading-relaxed">
                Thank you for contacting us. An administrator from our Rohini desk will reach you via email shortly.
              </p>
            </div>
            <button
              onClick={() => setSuccess(false)}
              className="bg-schoolBlue hover:bg-schoolBlue-dark text-white font-bold w-full py-3 rounded-xl shadow-md text-xs uppercase tracking-wider transition-colors"
            >
              Close Confirmation
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
