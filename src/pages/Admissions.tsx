import React, { useState, useEffect } from 'react';
import { useAppState } from '../context/AppStateContext';
import { DEPARTMENTS } from '../data/mockData';
import { ClipboardList, FileText, CheckCircle, FileUp, Sparkles, GraduationCap, Lock, Mail, Key, LogIn, UserPlus, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../utils/supabaseClient';

export const Admissions: React.FC = () => {
  const { registrations, addRegistration } = useAppState();
  const { user, signIn, signUp } = useAuth();

  const [studentName, setStudentName] = useState('');
  const [dob, setDob] = useState('');
  const [gender, setGender] = useState('Male');
  const [grade, setGrade] = useState('Grade 1');
  const [parentName, setParentName] = useState('');
  const [relationship, setRelationship] = useState('Father');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [previousSchool, setPreviousSchool] = useState('');
  const [previousGrade, setPreviousGrade] = useState('');
  const [stream, setStream] = useState('');
  const [documentName, setDocumentName] = useState('');
  const [documentFile, setDocumentFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [successModal, setSuccessModal] = useState<any>(null);

  // Auth local state
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [authMsg, setAuthMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Db registrations state
  const [dbRegistrations, setDbRegistrations] = useState<any[]>([]);
  const [loadingRegs, setLoadingRegs] = useState(false);

  const steps = [
    { num: '1', title: 'Online Registration', desc: 'Fill the multi-field seat reservation form online.' },
    { num: '2', title: 'Document Review', desc: 'Submit previous transcripts and birth certificates.' },
    { num: '3', title: 'Assessment / Interaction', desc: 'Undergo cognitive assessments and direct teacher dialogue.' },
    { num: '4', title: 'Fee Clearance & Admission', desc: 'Secure the seats by paying initial term fees.' }
  ];

  const tuitionFees = [
    { level: 'Primary Wing (Grade 1 - 5)', tuition: '₹12,500 / Term', sports: '₹2,000 / Term', lab: '—', total: '₹14,500' },
    { level: 'Middle Wing (Grade 6 - 8)', tuition: '₹16,000 / Term', sports: '₹2,500 / Term', lab: '₹1,500 / Term', total: '₹20,000' },
    { level: 'High School (Grade 9 - 10)', tuition: '₹21,000 / Term', sports: '₹2,500 / Term', lab: '₹2,500 / Term', total: '₹26,000' },
    { level: 'Senior Secondary (Grade 11 - 12)', tuition: '₹28,500 / Term', sports: '₹3,000 / Term', lab: '₹4,500 / Term', total: '₹36,000' }
  ];

  const handleDocumentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setDocumentFile(file);
      setDocumentName(file.name);
    }
  };

  const validate = () => {
    const tempErrors: Record<string, string> = {};
    if (!studentName.trim()) tempErrors.studentName = 'Student name is required';
    if (!dob) tempErrors.dob = 'Date of birth is required';
    if (!parentName.trim()) tempErrors.parentName = 'Parent name is required';

    const phoneRegex = /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/;
    if (!phone.trim()) {
      tempErrors.phone = 'Phone number is required';
    } else if (!phoneRegex.test(phone)) {
      tempErrors.phone = 'Invalid phone format (e.g. +91 99999 88888)';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      tempErrors.email = 'Email address is required';
    } else if (!emailRegex.test(email)) {
      tempErrors.email = 'Invalid email address format';
    }

    if (!address.trim()) tempErrors.address = 'Correspondence address is required';

    if (['Grade 11', 'Grade 12'].includes(grade) && !stream) {
      tempErrors.stream = 'Select a stream option for High School level';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const fetchRegistrations = async () => {
    if (!user) {
      setDbRegistrations([]);
      return;
    }
    setLoadingRegs(true);
    try {
      const { data, error } = await supabase
        .from('registrations')
        .select('*')
        .order('submitted_at', { ascending: false });

      if (error) {
        console.error('Error fetching registrations:', error);
      } else if (data) {
        const mapped = data.map((item: any) => ({
          id: item.id,
          studentName: item.student_name,
          dob: item.dob,
          gender: item.gender,
          grade: item.grade,
          parentName: item.parent_name,
          relationship: item.relationship,
          phone: item.phone,
          email: item.email,
          address: item.address,
          previousSchool: item.previous_school || undefined,
          previousGrade: item.previous_grade || undefined,
          stream: item.stream || undefined,
          documentName: item.document_name || undefined,
          submittedAt: item.submitted_at
        }));
        setDbRegistrations(mapped);
      }
    } catch (err) {
      console.error('Error in fetchRegistrations:', err);
    } finally {
      setLoadingRegs(false);
    }
  };

  useEffect(() => {
    fetchRegistrations();
  }, [user]);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthMsg(null);

    if (!authEmail.trim() || !authPassword.trim()) {
      setAuthMsg({ type: 'error', text: 'Email and password are required' });
      setAuthLoading(false);
      return;
    }

    if (authPassword.length < 6) {
      setAuthMsg({ type: 'error', text: 'Password must be at least 6 characters' });
      setAuthLoading(false);
      return;
    }

    try {
      if (authMode === 'signin') {
        const { error } = await signIn(authEmail, authPassword);
        if (error) {
          setAuthMsg({ type: 'error', text: error.message || 'Failed to sign in' });
        } else {
          setAuthMsg({ type: 'success', text: 'Successfully signed in!' });
        }
      } else {
        const { error } = await signUp(authEmail, authPassword);
        if (error) {
          setAuthMsg({ type: 'error', text: error.message || 'Failed to sign up' });
        } else {
          setAuthMsg({
            type: 'success',
            text: 'Registration successful! Please check your email inbox to verify your account.'
          });
        }
      }
    } catch (err: any) {
      setAuthMsg({ type: 'error', text: err.message || 'Authentication error occurred' });
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    if (!user) {
      alert('You must be signed in to submit registrations.');
      return;
    }

    setUploading(true);

    const uniqueId = `REG-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    let documentUrl: string | null = null;
    let finalDocumentName: string | null = documentName || null;

    // --- Step 1: Upload document file to Supabase Storage (if provided) ---
    if (documentFile) {
      try {
        const fileExt = documentFile.name.split('.').pop();
        const filePath = `${user.id}/${uniqueId}.${fileExt}`;

        const { error: uploadError } = await supabase.storage
          .from('registration-docs')
          .upload(filePath, documentFile, {
            cacheControl: '3600',
            upsert: false,
            contentType: documentFile.type
          });

        if (uploadError) {
          console.error('File upload error:', uploadError);
          alert('Document upload failed: ' + uploadError.message + '\nRegistration will continue without the document.');
        } else {
          // Get the public URL
          const { data: urlData } = supabase.storage
            .from('registration-docs')
            .getPublicUrl(filePath);
          documentUrl = urlData.publicUrl;
          finalDocumentName = documentFile.name;
        }
      } catch (uploadErr: any) {
        console.error('Unexpected upload error:', uploadErr);
      }
    }

    const registrationData = {
      studentName,
      dob,
      gender,
      grade,
      parentName,
      relationship,
      phone,
      email,
      address,
      previousSchool: previousSchool || undefined,
      previousGrade: previousGrade || undefined,
      stream: stream || undefined,
      documentName: finalDocumentName || undefined
    };

    const supabaseReg = {
      id: uniqueId,
      user_id: user.id,
      student_name: studentName,
      dob,
      gender,
      grade,
      parent_name: parentName,
      relationship,
      phone,
      email,
      address,
      previous_school: previousSchool || null,
      previous_grade: previousGrade || null,
      stream: stream || null,
      document_name: finalDocumentName,
      document_url: documentUrl,
      submitted_at: new Date().toISOString()
    };

    try {
      // --- Step 2: Save registration record to database ---
      const { error: dbError } = await supabase.from('registrations').insert([supabaseReg]);
      if (dbError) {
        console.error('Error saving registration to Supabase:', dbError);
        alert('Error saving registration to database: ' + dbError.message);
        setUploading(false);
        return;
      }

      // --- Step 3: Upsert user profile with form data ---
      await supabase.from('user_profiles').upsert({
        id: user.id,
        email: user.email || '',
        full_name: parentName,
        phone: phone,
        updated_at: new Date().toISOString()
      }, { onConflict: 'id' });

      // Add to local state via context
      addRegistration(registrationData);

      // Refresh DB list
      fetchRegistrations();

      // Show success modal
      setSuccessModal({
        id: uniqueId,
        ...registrationData,
        documentUrl,
        submittedAt: supabaseReg.submitted_at
      });

      // Reset form fields
      setStudentName('');
      setDob('');
      setGender('Male');
      setGrade('Grade 1');
      setParentName('');
      setRelationship('Father');
      setPhone('');
      setEmail('');
      setAddress('');
      setPreviousSchool('');
      setPreviousGrade('');
      setStream('');
      setDocumentName('');
      setDocumentFile(null);
      setErrors({});
    } catch (err: any) {
      console.error('Database connection error:', err);
      alert('Could not submit form: ' + err.message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-16 pb-16">
      {/* Banner */}
      <section className="bg-gradient-to-r from-schoolCoral to-slate-900 text-white py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl font-extrabold">Admission Registration Desk</h1>
          <p className="text-slate-300 mt-3 max-w-xl mx-auto">
            Book or reserve your child's seats at We Indiraparastha. Review steps, schedules, and tuition fee details.
          </p>
        </div>
      </section>

      {/* Steps Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-extrabold text-schoolBlue-dark">The Admission Process</h2>
          <p className="text-slate-500 mt-2">Follow these 4 simple steps to secure enrollment.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s, idx) => (
            <div key={idx} className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow">
              <span className="text-6xl font-extrabold text-slate-100 absolute -right-3 -top-2 select-none group-hover:text-schoolCoral/10 transition-colors">
                0{s.num}
              </span>
              <div className="relative z-10 space-y-3">
                <span className="bg-schoolCoral/15 text-schoolCoral font-extrabold w-8 h-8 rounded-full flex items-center justify-center text-sm">
                  {s.num}
                </span>
                <h3 className="font-extrabold text-slate-800 text-base">{s.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Main Registration Area (Form & Admin Preview) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Form Container */}
        <div className="lg:col-span-8 bg-white border border-slate-200/60 shadow-xl rounded-3xl p-6 sm:p-10 space-y-8">
          <div className="flex items-center space-x-3 pb-4 border-b border-slate-100">
            <ClipboardList className="text-schoolCoral" size={28} />
            <div>
              <h2 className="text-2xl font-extrabold text-slate-800">Seat Registration Form</h2>
              <p className="text-xs text-slate-400 mt-0.5">Please provide authentic candidate and contact coordinates.</p>
            </div>
          </div>

          {user ? (
            <form onSubmit={handleSubmit} className="space-y-6">
            {/* Student Info Group */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-schoolBlue uppercase tracking-wider">
                1. Student Profile Details
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-600">Full Name *</label>
                  <input
                    type="text"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="E.g., Ishita Roy"
                    className="w-full text-xs border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-schoolBlue font-semibold"
                  />
                  {errors.studentName && <p className="text-[10px] text-red-500 font-bold">{errors.studentName}</p>}
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-600">Date of Birth *</label>
                  <input
                    type="date"
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                    className="w-full text-xs border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-schoolBlue font-semibold text-slate-600"
                  />
                  {errors.dob && <p className="text-[10px] text-red-500 font-bold">{errors.dob}</p>}
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-600">Gender *</label>
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                    className="w-full text-xs border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-schoolBlue font-semibold text-slate-600"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-600">Applying for Grade *</label>
                  <select
                    value={grade}
                    onChange={(e) => setGrade(e.target.value)}
                    className="w-full text-xs border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-schoolBlue font-semibold text-slate-600"
                  >
                    {[...Array(12)].map((_, i) => (
                      <option key={i} value={`Grade ${i + 1}`}>Grade {i + 1}</option>
                    ))}
                  </select>
                </div>

                {['Grade 11', 'Grade 12'].includes(grade) && (
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-600">Choose Stream Selection *</label>
                    <select
                      value={stream}
                      onChange={(e) => setStream(e.target.value)}
                      className="w-full text-xs border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-schoolBlue font-semibold text-slate-600"
                    >
                      <option value="">-- Choose Stream --</option>
                      <option value="Science">Science (Physics, Chem, Math/Bio)</option>
                      <option value="Commerce">Commerce (Accountancy, BST, Economics)</option>
                      <option value="Arts">Humanities / Arts</option>
                    </select>
                    {errors.stream && <p className="text-[10px] text-red-500 font-bold">{errors.stream}</p>}
                  </div>
                )}
              </div>
            </div>

            {/* Parent Info Group */}
            <div className="space-y-4 pt-2">
              <h3 className="text-sm font-bold text-schoolBlue uppercase tracking-wider">
                2. Guardian Coordinates
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-600">Parent/Guardian Full Name *</label>
                  <input
                    type="text"
                    value={parentName}
                    onChange={(e) => setParentName(e.target.value)}
                    placeholder="E.g., Subodh Roy"
                    className="w-full text-xs border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-schoolBlue font-semibold"
                  />
                  {errors.parentName && <p className="text-[10px] text-red-500 font-bold">{errors.parentName}</p>}
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-600">Relationship *</label>
                  <select
                    value={relationship}
                    onChange={(e) => setRelationship(e.target.value)}
                    className="w-full text-xs border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-schoolBlue font-semibold text-slate-600"
                  >
                    <option value="Father">Father</option>
                    <option value="Mother">Mother</option>
                    <option value="Guardian">Legal Guardian</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-600">Contact Phone Number *</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="E.g., +91 99887 76655"
                    className="w-full text-xs border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-schoolBlue font-semibold"
                  />
                  {errors.phone && <p className="text-[10px] text-red-500 font-bold">{errors.phone}</p>}
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-600">Email Address *</label>
                  <input
                    type="text"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="E.g., parent@example.com"
                    className="w-full text-xs border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-schoolBlue font-semibold"
                  />
                  {errors.email && <p className="text-[10px] text-red-500 font-bold">{errors.email}</p>}
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-600">Correspondence Address *</label>
                <textarea
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Street details, landmarks, City, Pincode"
                  rows={3}
                  className="w-full text-xs border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-schoolBlue font-semibold resize-none"
                />
                {errors.address && <p className="text-[10px] text-red-500 font-bold">{errors.address}</p>}
              </div>
            </div>

            {/* Academic History & Documents */}
            <div className="space-y-4 pt-2">
              <h3 className="text-sm font-bold text-schoolBlue uppercase tracking-wider">
                3. Historical Academic Background
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-600">Previous School Name (If any)</label>
                  <input
                    type="text"
                    value={previousSchool}
                    onChange={(e) => setPreviousSchool(e.target.value)}
                    placeholder="E.g., Bal Bharati Public School"
                    className="w-full text-xs border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-schoolBlue font-semibold"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-600">Previous Grade GPA / Score</label>
                  <input
                    type="text"
                    value={previousGrade}
                    onChange={(e) => setPreviousGrade(e.target.value)}
                    placeholder="E.g., 90% or A Grade"
                    className="w-full text-xs border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-schoolBlue font-semibold"
                  />
                </div>
              </div>

              {/* Mock Upload Field */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-600">Upload Birth Certificate / Marksheet <span className="text-slate-400 font-normal">(PDF, JPG, PNG — Max 5MB)</span></label>
                <div className={`flex items-center justify-center border-2 border-dashed rounded-2xl p-4 bg-slate-50 relative group transition-colors ${
                  documentFile ? 'border-schoolTeal bg-teal-50/30' : 'border-slate-200'
                }`}>
                  <input
                    type="file"
                    onChange={handleDocumentChange}
                    accept="application/pdf,image/jpeg,image/jpg,image/png,image/webp"
                    className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                  />
                  <div className="text-center space-y-1.5">
                    <FileUp size={24} className={`mx-auto transition-colors ${
                      documentFile ? 'text-schoolTeal' : 'text-slate-400 group-hover:text-schoolCoral'
                    }`} />
                    <p className={`text-[10px] font-bold uppercase tracking-wider ${
                      documentFile ? 'text-schoolTeal' : 'text-slate-400'
                    }`}>
                      {documentFile ? documentFile.name : 'Click to select or drop files here'}
                    </p>
                    {documentFile ? (
                      <p className="text-[9px] text-schoolTeal font-semibold">
                        {(documentFile.size / 1024).toFixed(1)} KB — Will be uploaded to cloud on submit
                      </p>
                    ) : (
                      <p className="text-[9px] text-slate-300 font-semibold">PDF, JPG, PNG, WEBP (Max 5MB)</p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={uploading}
              className="w-full bg-schoolCoral hover:bg-schoolCoral-dark text-white font-bold py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center space-x-2 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {uploading ? (
                <>
                  <span className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  <span>{documentFile ? 'Uploading & Saving...' : 'Saving Registration...'}</span>
                </>
              ) : (
                <span>Submit Seat Registration</span>
              )}
            </button>
            </form>
          ) : (
            <div className="space-y-6">
              <div className="bg-blue-50/50 border border-blue-100 rounded-2xl p-5 flex items-start space-x-3 text-slate-700">
                <AlertCircle className="text-schoolBlue shrink-0 mt-0.5" size={20} />
                <div className="text-xs space-y-1">
                  <p className="font-bold text-slate-800">Authentication Required</p>
                  <p className="text-slate-600 leading-relaxed">
                    You can browse the school's courses, faculties, and departments freely. However, to fill and submit the seat registration form, you must sign in or create an account. This helps us verify parent profiles.
                  </p>
                </div>
              </div>

              <div className="max-w-md mx-auto bg-slate-50 border border-slate-200/60 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
                <div className="flex border-b border-slate-200">
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode('signin');
                      setAuthMsg(null);
                    }}
                    className={`flex-1 pb-3 text-sm font-bold border-b-2 transition-all cursor-pointer ${
                      authMode === 'signin'
                        ? 'border-schoolBlue text-schoolBlue'
                        : 'border-transparent text-slate-400 hover:text-slate-600'
                    }`}
                  >
                    Sign In
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode('signup');
                      setAuthMsg(null);
                    }}
                    className={`flex-1 pb-3 text-sm font-bold border-b-2 transition-all cursor-pointer ${
                      authMode === 'signup'
                        ? 'border-schoolBlue text-schoolBlue'
                        : 'border-transparent text-slate-400 hover:text-slate-600'
                    }`}
                  >
                    Create Account
                  </button>
                </div>

                <form onSubmit={handleAuthSubmit} className="space-y-4">
                  {authMsg && (
                    <div
                      className={`text-xs p-3.5 rounded-xl border flex items-start space-x-2.5 ${
                        authMsg.type === 'success'
                          ? 'bg-emerald-50 border-emerald-100 text-emerald-800'
                          : 'bg-red-50 border-red-100 text-red-800'
                      }`}
                    >
                      <AlertCircle className="shrink-0 mt-0.5" size={16} />
                      <span className="font-semibold leading-relaxed">{authMsg.text}</span>
                    </div>
                  )}

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-600">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-3.5 text-slate-400" size={16} />
                      <input
                        type="email"
                        value={authEmail}
                        onChange={(e) => setAuthEmail(e.target.value)}
                        placeholder="parent@example.com"
                        required
                        className="w-full text-xs border border-slate-200 rounded-xl pl-11 pr-4 py-3.5 focus:outline-none focus:border-schoolBlue font-semibold bg-white text-slate-700"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-600">Password</label>
                    <div className="relative">
                      <Key className="absolute left-4 top-3.5 text-slate-400" size={16} />
                      <input
                        type="password"
                        value={authPassword}
                        onChange={(e) => setAuthPassword(e.target.value)}
                        placeholder="••••••••"
                        required
                        className="w-full text-xs border border-slate-200 rounded-xl pl-11 pr-4 py-3.5 focus:outline-none focus:border-schoolBlue font-semibold bg-white text-slate-700"
                      />
                    </div>
                    {authMode === 'signup' && (
                      <p className="text-[10px] text-slate-400 font-medium">Must be at least 6 characters</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={authLoading}
                    className="w-full bg-schoolBlue hover:bg-schoolBlue-dark text-white font-bold py-3.5 rounded-xl shadow-md transition-all flex items-center justify-center space-x-2 text-xs uppercase tracking-wider disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {authLoading ? (
                      <span className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                    ) : authMode === 'signin' ? (
                      <>
                        <LogIn size={16} />
                        <span>Sign In</span>
                      </>
                    ) : (
                      <>
                        <UserPlus size={16} />
                        <span>Register Account</span>
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>

        {/* Dynamic Recent Registrations List (Admin View) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-slate-900 text-white rounded-3xl p-6 shadow-md border border-slate-800 space-y-4">
            <h3 className="text-base font-extrabold text-white flex items-center border-b border-slate-800 pb-3">
              <Sparkles size={18} className="text-schoolYellow mr-2 shrink-0 animate-spin" />
              Live Seat Tracking (Admin Desk)
            </h3>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Below table syncs in real-time as parents register candidate applications. Local state data preserves these registrations.
            </p>

            <div className="space-y-3 max-h-[480px] overflow-y-auto pr-1">
              {!user ? (
                <div className="text-center py-8 text-slate-500 text-xs">
                  Please sign in to track your seat registrations in real-time.
                </div>
              ) : loadingRegs ? (
                <div className="text-center py-8 text-slate-400 text-xs flex flex-col items-center justify-center space-y-2">
                  <span className="h-5 w-5 border-2 border-schoolTeal border-t-transparent rounded-full animate-spin"></span>
                  <span>Fetching records...</span>
                </div>
              ) : dbRegistrations.length === 0 ? (
                <div className="text-center py-8 text-slate-500 text-xs">
                  You haven't registered any candidates yet.
                </div>
              ) : (
                dbRegistrations.map((reg) => (
                  <div
                    key={reg.id}
                    className="bg-slate-800/80 rounded-2xl p-4 border border-slate-700/50 space-y-2 flex flex-col justify-between hover:border-schoolTeal/60 transition-colors"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-extrabold text-sm text-slate-100">{reg.studentName}</h4>
                        <p className="text-[10px] text-schoolTeal font-bold">{reg.grade}</p>
                      </div>
                      <span className="text-[9px] bg-slate-700 text-slate-300 px-2 py-0.5 rounded font-mono font-bold shrink-0">
                        {reg.id}
                      </span>
                    </div>
                    <div className="text-[10px] text-slate-400 space-y-1">
                      <p><span className="font-semibold text-slate-300">Guardian:</span> {reg.parentName} ({reg.relationship})</p>
                      <p><span className="font-semibold text-slate-300">Phone:</span> {reg.phone}</p>
                    </div>
                    <div className="flex justify-between items-center text-[9px] text-slate-500 border-t border-slate-700/50 pt-2 mt-1">
                      <span>Submitted:</span>
                      <span>{new Date(reg.submittedAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Tuition Fee Structure Table */}
      <section className="bg-slate-100/50 py-16 border-y border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-extrabold text-schoolBlue-dark">Tuition Fee Overview</h2>
            <p className="text-slate-500 mt-2">Transparent fee charts categorized by schooling wings.</p>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm overflow-hidden max-w-5xl mx-auto">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200/60 text-slate-700 font-extrabold">
                    <th className="py-4 px-6">Wing Class Levels</th>
                    <th className="py-4 px-6">Tuition Fee</th>
                    <th className="py-4 px-6">Sports & Wellness</th>
                    <th className="py-4 px-6">Laboratory Charge</th>
                    <th className="py-4 px-6 text-right">Term Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-semibold text-slate-600">
                  {tuitionFees.map((fee, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                      <td className="py-4 px-6 font-bold text-slate-800">{fee.level}</td>
                      <td className="py-4 px-6">{fee.tuition}</td>
                      <td className="py-4 px-6">{fee.sports}</td>
                      <td className="py-4 px-6">{fee.lab}</td>
                      <td className="py-4 px-6 text-right font-extrabold text-schoolTeal-dark">{fee.total}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="bg-slate-50 p-4 text-[10px] text-slate-400 text-center font-semibold">
              * Term tuition fees are billed bi-annually. Transportation charges apply extra based on GPS routing ranges.
            </div>
          </div>
        </div>
      </section>

      {/* Success Modal */}
      {successModal && (
        <div className="fixed inset-0 bg-slate-900/65 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-8 text-center space-y-5 shadow-2xl border border-slate-100">
            <div className="bg-teal-50 text-schoolTeal w-16 h-16 rounded-full flex items-center justify-center mx-auto border-2 border-teal-100">
              <CheckCircle size={36} />
            </div>
            <div className="space-y-1">
              <h3 className="text-xl font-extrabold text-slate-800">Seat Reservation Successful!</h3>
              <p className="text-xs text-slate-400 font-medium">All data has been securely saved to the cloud database.</p>
            </div>
            <div className="bg-slate-50 rounded-2xl p-4 border text-left space-y-2 text-xs text-slate-600 font-semibold">
              <p><span className="font-bold text-slate-800">Booking ID:</span> <span className="font-mono text-schoolCoral font-extrabold">{successModal.id}</span></p>
              <p><span className="font-bold text-slate-800">Candidate:</span> {successModal.studentName} ({successModal.grade})</p>
              <p><span className="font-bold text-slate-800">Parent/Guardian:</span> {successModal.parentName}</p>
              {successModal.documentUrl ? (
                <p className="flex items-start space-x-1.5">
                  <span className="font-bold text-slate-800 shrink-0">Document:</span>
                  <a
                    href={successModal.documentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-schoolBlue hover:text-schoolTeal underline break-all transition-colors"
                  >
                    View Uploaded File ↗
                  </a>
                </p>
              ) : successModal.documentName ? (
                <p><span className="font-bold text-slate-800">Document:</span> {successModal.documentName}</p>
              ) : null}
              <div className="mt-2 pt-2 border-t border-slate-100 flex items-center space-x-2">
                <span className="h-2 w-2 bg-emerald-400 rounded-full animate-pulse shrink-0"></span>
                <span className="text-[10px] text-emerald-600 font-bold">Saved to Supabase Database & Storage</span>
              </div>
              <p><span className="font-bold text-slate-800">Next Step:</span> Bring birth certificate prints and two passport-size photos during interaction visits.</p>
            </div>
            <button
              onClick={() => setSuccessModal(null)}
              className="bg-schoolBlue hover:bg-schoolBlue-dark text-white font-bold w-full py-3 rounded-xl shadow-md text-xs uppercase tracking-wider transition-colors cursor-pointer"
            >
              Close Confirmation
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
