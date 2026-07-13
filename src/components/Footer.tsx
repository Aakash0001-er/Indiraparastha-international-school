import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, MapPin, Phone, Mail, Clock } from 'lucide-react';

const Facebook = ({ size = 24 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const Twitter = ({ size = 24 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const Instagram = ({ size = 24 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const Linkedin = ({ size = 24 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300 border-t-4 border-schoolTeal">
      {/* Top Footer Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
        {/* About & Branding Column */}
        <div className="space-y-4">
          <Link to="/" className="flex items-center space-x-2">
            <div className="bg-gradient-to-tr from-schoolBlue to-schoolTeal p-2 rounded-xl text-white">
              <GraduationCap size={24} />
            </div>
            <div>
              <span className="text-white text-lg font-bold">We Indraprastha</span>
              <p className="text-[10px] text-schoolTeal font-semibold uppercase tracking-wider">
                International School
              </p>
            </div>
          </Link>
          <p className="text-sm text-slate-400 leading-relaxed">
            Nurturing young minds through holistic education, state-of-the-art infrastructure, and values of global citizenship. Empowering minds, shaping futures.
          </p>
          <div className="flex space-x-4 pt-2">
            <a href="#" className="p-2 bg-slate-800 rounded-lg hover:bg-schoolCoral hover:text-white transition-colors">
              <Facebook size={18} />
            </a>
            <a href="#" className="p-2 bg-slate-800 rounded-lg hover:bg-schoolCoral hover:text-white transition-colors">
              <Twitter size={18} />
            </a>
            <a href="#" className="p-2 bg-slate-800 rounded-lg hover:bg-schoolCoral hover:text-white transition-colors">
              <Instagram size={18} />
            </a>
            <a href="#" className="p-2 bg-slate-800 rounded-lg hover:bg-schoolCoral hover:text-white transition-colors">
              <Linkedin size={18} />
            </a>
          </div>
        </div>

        {/* Quick Navigation Links */}
        <div>
          <h3 className="text-white font-bold text-base mb-4 relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-12 after:bg-schoolCoral">
            Quick Links
          </h3>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link to="/about" className="hover:text-schoolYellow hover:underline transition-all">About Our Legacy</Link>
            </li>
            <li>
              <Link to="/academics" className="hover:text-schoolYellow hover:underline transition-all">Academics & Grading</Link>
            </li>
            <li>
              <Link to="/departments" className="hover:text-schoolYellow hover:underline transition-all">Academic Departments</Link>
            </li>
            <li>
              <Link to="/admissions" className="hover:text-schoolYellow hover:underline transition-all">Admissions Guidelines</Link>
            </li>
            <li>
              <Link to="/students" className="hover:text-schoolYellow hover:underline transition-all">Student Directory</Link>
            </li>
            <li>
              <Link to="/news" className="hover:text-schoolYellow hover:underline transition-all">Latest News & Notice Board</Link>
            </li>
          </ul>
        </div>

        {/* Departments Quick Filter */}
        <div>
          <h3 className="text-white font-bold text-base mb-4 relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-12 after:bg-schoolTeal">
            Main Wings
          </h3>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link to="/departments?dept=science" className="hover:text-schoolYellow hover:underline transition-all">Department of Science</Link>
            </li>
            <li>
              <Link to="/departments?dept=mathematics" className="hover:text-schoolYellow hover:underline transition-all">Department of Mathematics</Link>
            </li>
            <li>
              <Link to="/departments?dept=computer_science" className="hover:text-schoolYellow hover:underline transition-all">Computer Science & AI Hub</Link>
            </li>
            <li>
              <Link to="/departments?dept=arts_music" className="hover:text-schoolYellow hover:underline transition-all">Fine Arts & Symphony</Link>
            </li>
            <li>
              <Link to="/departments?dept=physical_education" className="hover:text-schoolYellow hover:underline transition-all">Physical Education & Sports</Link>
            </li>
            <li>
              <Link to="/about#infrastructure" className="hover:text-schoolYellow hover:underline transition-all">Modern Smart Labs</Link>
            </li>
          </ul>
        </div>

        {/* Contact Info Column */}
        <div className="space-y-3">
          <h3 className="text-white font-bold text-base mb-4 relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-12 after:bg-schoolYellow">
            Get In Touch
          </h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start">
              <MapPin size={18} className="mr-3 text-schoolCoral shrink-0 mt-0.5" />
              <span>Plot No. 12, Institutional Area, Sector-24, Rohini, New Delhi, 110085</span>
            </li>
            <li className="flex items-center">
              <Phone size={18} className="mr-3 text-schoolTeal shrink-0" />
              <span>+91 11 4567 8900, +91 99999 88888</span>
            </li>
            <li className="flex items-center">
              <Mail size={18} className="mr-3 text-schoolYellow shrink-0" />
              <span>info@indiraprastha.edu.in</span>
            </li>
            <li className="flex items-center">
              <Clock size={18} className="mr-3 text-slate-400 shrink-0" />
              <span>Office Hours: 8:00 AM - 3:00 PM</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright & Disclaimer Bar */}
      <div className="bg-slate-950 text-slate-500 text-xs py-5 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center space-y-3 md:space-y-0">
          <div>
            &copy; {currentYear} We Indraprastha International School. All Rights Reserved.
          </div>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-slate-300">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300">Terms of Use</a>
            <a href="#" className="hover:text-slate-300">CBSE Mandatory Disclosure Documents</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
