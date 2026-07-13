import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, GraduationCap, Phone, Mail, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, signOut } = useAuth();

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About Us' },
    { path: '/academics', label: 'Academics' },
    { path: '/departments', label: 'Departments' },
    { path: '/students', label: 'Students' },
    { path: '/faculty', label: 'Faculty' },
    { path: '/gallery', label: 'Gallery' },
    { path: '/news', label: 'News & Events' },
    { path: '/contact', label: 'Contact Us' }
  ];

  return (
    <>
      {/* Top Header Bar */}
      <div className="bg-schoolBlue text-white text-xs sm:text-sm py-2 px-4 border-b border-blue-900 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <span className="flex items-center">
              <Phone size={14} className="mr-2 text-schoolYellow" />
              +91 11 4567 8900
            </span>
            <span className="flex items-center">
              <Mail size={14} className="mr-2 text-schoolYellow" />
              info@indiraprastha.edu.in
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <span className="bg-schoolCoral px-2 py-0.5 rounded text-xs font-semibold animate-pulse text-white">
              CBSE Affiliated - No. 2730999
            </span>
            <Link to="/contact" className="hover:text-schoolYellow transition-colors">
              Help Desk
            </Link>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <nav className="sticky top-0 z-50 bg-white shadow-md border-b-2 border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center">
              <Link to="/" className="flex items-center space-x-2 group">
                <div className="bg-gradient-to-tr from-schoolBlue to-schoolTeal p-2 rounded-xl text-white group-hover:scale-105 transition-transform">
                  <GraduationCap size={28} />
                </div>
                <div>
                  <h1 className="text-lg sm:text-xl font-bold leading-tight text-schoolBlue-dark">
                    We Indraprastha
                  </h1>
                  <p className="text-[10px] sm:text-xs text-schoolTeal font-medium tracking-wide uppercase">
                    International School
                  </p>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center space-x-1 xl:space-x-2">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    `px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                      isActive
                        ? 'text-schoolBlue bg-blue-50 border-b-2 border-schoolBlue'
                        : 'text-slate-600 hover:text-schoolBlue hover:bg-slate-50'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden lg:flex items-center space-x-4">
              {user ? (
                <div className="flex items-center space-x-2 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl shadow-sm">
                  <div className="bg-schoolBlue/10 p-1.5 rounded-lg text-schoolBlue">
                    <User size={14} />
                  </div>
                  <span className="text-xs font-bold text-slate-700 max-w-[120px] truncate" title={user.email}>
                    {user.email}
                  </span>
                  <button
                    onClick={() => signOut()}
                    className="text-xs font-bold text-slate-400 hover:text-red-500 hover:bg-red-50 px-2 py-1 rounded-lg transition-all cursor-pointer"
                  >
                    Sign Out
                  </button>
                </div>
              ) : null}
              <Link
                to="/admissions"
                className="bg-schoolCoral hover:bg-schoolCoral-dark text-white font-bold px-6 py-2.5 rounded-xl shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200"
              >
                {user ? 'Apply Now' : 'Sign In to Register'}
              </Link>
            </div>

            {/* Mobile Hamburger Toggle */}
            <div className="flex lg:hidden items-center">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="inline-flex items-center justify-center p-2 rounded-xl text-slate-500 hover:text-schoolBlue hover:bg-slate-100 focus:outline-none"
              >
                {isOpen ? <X size={26} /> : <Menu size={26} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer Menu */}
        {isOpen && (
          <div className="lg:hidden bg-white border-t border-slate-100 shadow-inner">
            <div className="px-2 pt-2 pb-4 space-y-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `block px-4 py-2.5 rounded-xl text-base font-bold transition-all ${
                      isActive
                        ? 'text-schoolBlue bg-blue-50 border-l-4 border-schoolBlue'
                        : 'text-slate-600 hover:text-schoolBlue hover:bg-slate-50'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <div className="pt-4 px-4 space-y-3">
                {user && (
                  <div className="flex items-center justify-center space-x-2 bg-slate-50 border border-slate-100 p-2.5 rounded-xl">
                    <User size={16} className="text-schoolBlue" />
                    <span className="text-sm font-bold text-slate-700 truncate">{user.email}</span>
                  </div>
                )}
                <Link
                  to="/admissions"
                  onClick={() => setIsOpen(false)}
                  className="block w-full text-center bg-schoolCoral hover:bg-schoolCoral-dark text-white font-bold py-3 rounded-xl shadow-md transition-colors"
                >
                  {user ? 'Apply Now / Register' : 'Sign In to Register'}
                </Link>
                {user && (
                  <button
                    onClick={() => {
                      setIsOpen(false);
                      signOut();
                    }}
                    className="block w-full text-center border border-slate-200 hover:border-red-200 text-slate-500 hover:text-red-500 font-bold py-2.5 rounded-xl transition-all cursor-pointer"
                  >
                    Sign Out
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
};
