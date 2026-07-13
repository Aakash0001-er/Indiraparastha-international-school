import { Department, Teacher, Student, SupportService, Testimonial, SchoolEvent, GalleryImage } from '../types';

export const DEPARTMENTS: Department[] = [
  {
    id: 'science',
    name: 'Science',
    description: 'Fostering analytical thinking, inquiry-based learning, and experimental exploration across Physics, Chemistry, and Biology in state-of-the-art laboratory environments.',
    subjects: ['Physics', 'Chemistry', 'Biology', 'Environmental Science'],
    color: 'emerald',
    iconName: 'Beaker'
  },
  {
    id: 'mathematics',
    name: 'Mathematics',
    description: 'Developing quantitative reasoning, logical deduction, and complex problem-solving abilities from basic arithmetic to advanced calculus.',
    subjects: ['Algebra', 'Geometry', 'Calculus', 'Trigonometry', 'Probability & Statistics'],
    color: 'blue',
    iconName: 'Binary'
  },
  {
    id: 'english',
    name: 'English',
    description: 'Enhancing literary analysis, linguistic excellence, and critical communication skills through classic and contemporary global literature.',
    subjects: ['English Literature', 'Creative Writing', 'Grammar & Composition', 'Public Speaking'],
    color: 'violet',
    iconName: 'BookOpen'
  },
  {
    id: 'social_studies',
    name: 'Social Studies',
    description: 'Cultivating informed global citizens by examining world history, global geographies, civic structures, and economic principles.',
    subjects: ['World History', 'Human Geography', 'Civics & Political Science', 'Economics'],
    color: 'amber',
    iconName: 'Globe'
  },
  {
    id: 'computer_science',
    name: 'Computer Science',
    description: 'Empowering students to innovate through software engineering, web development, algorithm design, and hands-on robotics.',
    subjects: ['Python Programming', 'Web Development', 'Data Structures', 'Robotics & AI'],
    color: 'indigo',
    iconName: 'Cpu'
  },
  {
    id: 'arts_music',
    name: 'Arts & Music',
    description: 'Inspiring visual and auditory creativity through painting, sculpture, instrumental music, vocal training, and theatrical performances.',
    subjects: ['Fine Arts', 'Classical & Modern Music', 'Drama & Theatre Arts', 'Dance'],
    color: 'pink',
    iconName: 'Palette'
  },
  {
    id: 'physical_education',
    name: 'Physical Education',
    description: 'Promoting lifelong fitness, physical dexterity, sportsmanship, and teamwork through multi-disciplinary sporting fields.',
    subjects: ['Athletics', 'Basketball & Soccer', 'Swimming & Gymnastics', 'Yoga & Wellness'],
    color: 'orange',
    iconName: 'Dribbble'
  },
  {
    id: 'languages',
    name: 'Languages',
    description: 'Opening doors to international perspective and rich cultural heritages through secondary languages.',
    subjects: ['French', 'Spanish', 'German', 'Hindi', 'Mandarin'],
    color: 'teal',
    iconName: 'Languages'
  },
  {
    id: 'commerce',
    name: 'Commerce',
    description: 'Preparing high schoolers for economics, finance, corporate policies, and entrepreneurial endeavors.',
    subjects: ['Accountancy', 'Business Studies', 'Financial Markets', 'Entrepreneurship'],
    color: 'cyan',
    iconName: 'TrendingUp'
  }
];

export const TEACHERS: Teacher[] = [
  {
    id: 't1',
    name: 'Dr. Ramesh Sharma',
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80',
    designation: 'Head of Department & Senior Lecturer',
    qualification: 'Ph.D. in Organic Chemistry, IISc Bangalore',
    experience: 16,
    bio: 'Dr. Sharma is dedicated to rendering chemical equations practical and exciting. He runs the high school Chemistry Club and guides regional science fairs.',
    departmentId: 'science',
    subject: 'Chemistry'
  },
  {
    id: 't2',
    name: 'Mrs. Ananya Sen',
    photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop&q=80',
    designation: 'Senior Mathematics Advisor',
    qualification: 'M.Sc. in Applied Mathematics, Delhi University',
    experience: 12,
    bio: 'Mrs. Sen simplifies complex calculus and geometry equations. She specializes in training students for national and international Math Olympiads.',
    departmentId: 'mathematics',
    subject: 'Calculus & Algebra'
  },
  {
    id: 't3',
    name: 'Mr. David Miller',
    photo: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300&auto=format&fit=crop&q=80',
    designation: 'Senior English Literature Educator',
    qualification: 'M.A. in English Literature, Oxford University',
    experience: 14,
    bio: 'Mr. Miller is passionate about helping students explore theater and creative writing. He coordinates the school newsletter and the annual debating championship.',
    departmentId: 'english',
    subject: 'English Literature'
  },
  {
    id: 't4',
    name: 'Miss Priya Nair',
    photo: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&auto=format&fit=crop&q=80',
    designation: 'Social Studies & Geography Lead',
    qualification: 'M.A. in World History, JNU',
    experience: 9,
    bio: 'Priya focuses on making history come alive through interactive roleplays and visual maps. She organizes mock UN conferences and local history walks.',
    departmentId: 'social_studies',
    subject: 'World History & Civics'
  },
  {
    id: 't5',
    name: 'Mr. Amit Verma',
    photo: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300&auto=format&fit=crop&q=80',
    designation: 'Computer Science Instructor',
    qualification: 'B.Tech in Computer Science, IIT Bombay',
    experience: 8,
    bio: 'Amit has a background in tech startup coaching. He heads the AI Innovation Hub and coaches students in competitive coding and robotics championships.',
    departmentId: 'computer_science',
    subject: 'Python & Robotics'
  },
  {
    id: 't6',
    name: 'Mrs. Sarah Fernandez',
    photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&auto=format&fit=crop&q=80',
    designation: 'Fine Arts Coordinator',
    qualification: 'Master of Fine Arts (MFA), Shantiniketan',
    experience: 11,
    bio: 'Sarah coordinates the annual canvas exhibition and pottery workshops. She believes art helps children communicate thoughts words cannot capture.',
    departmentId: 'arts_music',
    subject: 'Fine Arts & Sculpture'
  },
  {
    id: 't7',
    name: 'Coach Vikram Rathore',
    photo: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=300&auto=format&fit=crop&q=80',
    designation: 'Physical Education Director',
    qualification: 'Master of Physical Education (M.P.Ed), LNUPE Gwalior',
    experience: 15,
    bio: 'Coach Rathore is an ex-national athlete who manages the school basketball and athletics squad. He instills values of endurance and discipline.',
    departmentId: 'physical_education',
    subject: 'Sports & Athletics'
  },
  {
    id: 't8',
    name: 'Mrs. Elena Dupont',
    photo: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=300&auto=format&fit=crop&q=80',
    designation: 'Lead Foreign Language Teacher',
    qualification: 'M.A. in French Studies, Sorbonne University',
    experience: 10,
    bio: 'Mrs. Dupont aims to expand students vocabularies and cultures. She designs language-immersion interactive scripts and foreign culinary sessions.',
    departmentId: 'languages',
    subject: 'French & German'
  },
  {
    id: 't9',
    name: 'Mr. Rajesh Goel',
    photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&auto=format&fit=crop&q=80',
    designation: 'Senior Commerce Lecturer',
    qualification: 'M.Com, Chartered Accountant (FCA)',
    experience: 13,
    bio: 'Mr. Goel advises students on accounting setups, investment practices, and global entrepreneurship. He leads the Young Investor Club.',
    departmentId: 'commerce',
    subject: 'Accountancy & Economics'
  },
  {
    id: 't10',
    name: 'Dr. Michael Powell',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80',
    designation: 'Physics Specialist',
    qualification: 'Ph.D. in Physics, Stanford University',
    experience: 7,
    bio: 'Dr. Powell manages the Astrophysics club and telescope view sessions. He loves introducing quantum physics in simple, storytelling formats.',
    departmentId: 'science',
    subject: 'Physics'
  },
  {
    id: 't11',
    name: 'Miss Kritika Reddy',
    photo: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=300&auto=format&fit=crop&q=80',
    designation: 'Biology Teacher',
    qualification: 'M.Sc. in Biotechnology, JIPMER',
    experience: 6,
    bio: 'Miss Reddy engages middle-schoolers in botanical field trips and genetic research models. She runs the school Eco-club.',
    departmentId: 'science',
    subject: 'Biology'
  },
  {
    id: 't12',
    name: 'Mr. Sanjay Jha',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&auto=format&fit=crop&q=80',
    designation: 'Statistics Specialist',
    qualification: 'M.Sc. in Statistics, ISI Kolkata',
    experience: 10,
    bio: 'Mr. Jha makes data analysis, probability games, and algebraic theories enjoyable and logical for senior students.',
    departmentId: 'mathematics',
    subject: 'Probability & Statistics'
  },
  {
    id: 't13',
    name: 'Mrs. Deepa Krishnan',
    photo: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=300&auto=format&fit=crop&q=80',
    designation: 'Social Studies Teacher',
    qualification: 'M.A. in Political Science, Mumbai University',
    experience: 11,
    bio: 'Mrs. Krishnan analyzes political structures and constitutional processes through interactive debate sessions.',
    departmentId: 'social_studies',
    subject: 'Civics & Political Science'
  },
  {
    id: 't14',
    name: 'Mr. Oliver Harris',
    photo: 'https://images.unsplash.com/photo-1489980508314-941910ded1f4?w=300&auto=format&fit=crop&q=80',
    designation: 'Music Instructor',
    qualification: 'Degree in Classical Music, Royal College of Music, London',
    experience: 9,
    bio: 'Mr. Harris leads the school symphony orchestra, teaching piano, violin, and vocal chords to students across all grade levels.',
    departmentId: 'arts_music',
    subject: 'Classical Music'
  },
  {
    id: 't15',
    name: 'Miss Clara Vance',
    photo: 'https://images.unsplash.com/photo-1594744803329-e58b31de215f?w=300&auto=format&fit=crop&q=80',
    designation: 'Full Stack Web Instructor',
    qualification: 'M.S. in Software Engineering, Carnegie Mellon',
    experience: 5,
    bio: 'Clara loves code syntax, user interfaces, and databases. She runs the school coding bootcamp and develops apps with students.',
    departmentId: 'computer_science',
    subject: 'Web Development & UI/UX'
  }
];

export const SUPPORT_SERVICES: SupportService[] = [
  {
    id: 's1',
    name: 'Guidance & Counseling',
    description: 'Providing cognitive guidance, psychological counseling, stress relief, and academic selection coaching to ensure mental and emotional wellness.',
    staffName: 'Dr. Shalini Mehta',
    qualification: 'Ph.D. in Child Psychology, NIMHANS',
    role: 'Chief Student Counselor',
    experience: 14,
    bio: 'Dr. Mehta conducts group stress-management workshops and holds individual counseling sessions to foster student development and career clarity.',
    photo: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=300&auto=format&fit=crop&q=80'
  },
  {
    id: 's2',
    name: 'Library & Information Services',
    description: 'Managing our collection of 30,000+ volumes, scientific magazines, digital subscriptions, and research study zones.',
    staffName: 'Mrs. Margaret D\'Souza',
    qualification: 'Master of Library Science (M.Lib.Sc)',
    role: 'Chief Librarian',
    experience: 18,
    bio: 'Mrs. D\'Souza is passionate about cultivating reading habits. She hosts book review panels, author visits, and reading challenges.',
    photo: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=300&auto=format&fit=crop&q=80'
  },
  {
    id: 's3',
    name: 'Health & Medical Services',
    description: 'Equipped with a modern 4-bed clinic, pediatric medical equipment, first-aid support, and ambulance standby.',
    staffName: 'Nurse Susan Andrews',
    qualification: 'B.Sc. in Nursing, CMC Vellore',
    role: 'Resident School Nurse',
    experience: 10,
    bio: 'Nurse Susan conducts yearly physical checkups, treats school-time sports injuries, and manages medical emergency alerts.',
    photo: 'https://images.unsplash.com/photo-1579684389782-64d84b5e901a?w=300&auto=format&fit=crop&q=80'
  },
  {
    id: 's4',
    name: 'IT Support & Digital Innovation Hub',
    description: 'Maintaining campus-wide high-speed Wi-Fi, cloud accounts, 3D printing equipment, and smart displays in every classroom.',
    staffName: 'Mr. Rohan Kulkarni',
    qualification: 'M.C.A, System Engineering Specialist',
    role: 'IT Infrastructure Administrator',
    experience: 8,
    bio: 'Rohan ensures tech labs function reliably. He handles the school server setup, data security, and hardware diagnostics.',
    photo: 'https://images.unsplash.com/photo-1500048993953-d23a436266cf?w=300&auto=format&fit=crop&q=80'
  },
  {
    id: 's5',
    name: 'Transport Operations',
    description: 'Monitoring 35 GPS-equipped buses covering all city coordinates with surveillance and emergency systems.',
    staffName: 'Mr. Baldev Singh',
    qualification: 'Diploma in Logistics & Transport Safety',
    role: 'Transport Coordinator',
    experience: 12,
    bio: 'Baldev manages schedules, bus staff training, routing safety, and keeps parents informed through SMS updates.',
    photo: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&auto=format&fit=crop&q=80'
  }
];

export const STUDENTS: Student[] = [
  {
    name: 'Aarav Singhania',
    studentId: 'IIS-2021-042',
    grade: 'Grade 10',
    section: 'A',
    department: 'General',
    admissionDate: '2021-04-10',
    guardianName: 'Vijay Singhania',
    guardianContact: '+91 98765 43210',
    attendancePercent: 94,
    achievements: ['Gold Medalist in National Cyber Olympiad', 'School Debating Champion']
  },
  {
    name: 'Sneha Fernandez',
    studentId: 'IIS-2018-091',
    grade: 'Grade 12',
    section: 'B',
    department: 'Science',
    admissionDate: '2018-04-06',
    guardianName: 'Ronald Fernandez',
    guardianContact: '+91 98123 45678',
    attendancePercent: 97,
    achievements: ['First Place in Inter-School Science Fair', 'Basketball Team Vice-Captain']
  },
  {
    name: 'Rohan Deshmukh',
    studentId: 'IIS-2022-108',
    grade: 'Grade 9',
    section: 'C',
    department: 'General',
    admissionDate: '2022-06-15',
    guardianName: 'Sanjay Deshmukh',
    guardianContact: '+91 99887 76655',
    attendancePercent: 88,
    achievements: ['Won Regional Swimming Championship (100m Free)', 'Drama Club Lead']
  },
  {
    name: 'Diya Kapoor',
    studentId: 'IIS-2019-301',
    grade: 'Grade 11',
    section: 'A',
    department: 'Commerce',
    admissionDate: '2019-04-12',
    guardianName: 'Rajesh Kapoor',
    guardianContact: '+91 98989 89898',
    attendancePercent: 95,
    achievements: ['Best Delegate in IIS Model UN 2025', 'Classical Vocalist']
  },
  {
    name: 'Kabir Malhotra',
    studentId: 'IIS-2023-112',
    grade: 'Grade 10',
    section: 'B',
    department: 'General',
    admissionDate: '2023-04-20',
    guardianName: 'Manish Malhotra',
    guardianContact: '+91 97777 66666',
    attendancePercent: 91,
    achievements: ['Young Artist of the Year award', 'Cricket Club Captain']
  },
  {
    name: 'Ananya Iyer',
    studentId: 'IIS-2020-055',
    grade: 'Grade 12',
    section: 'A',
    department: 'Science',
    admissionDate: '2020-04-11',
    guardianName: 'Subramanian Iyer',
    guardianContact: '+91 94444 33333',
    attendancePercent: 99,
    achievements: ['Perfect 100 in Board Math Trials', 'Lead Violinist in School Symphony']
  },
  {
    name: 'Vivaan Mehta',
    studentId: 'IIS-2024-009',
    grade: 'Grade 8',
    section: 'A',
    department: 'General',
    admissionDate: '2024-04-05',
    guardianName: 'Karan Mehta',
    guardianContact: '+91 93333 22222',
    attendancePercent: 92,
    achievements: ['Robotics Club MVP', 'Chess Tournament Runner-up']
  },
  {
    name: 'Meera Nair',
    studentId: 'IIS-2022-192',
    grade: 'Grade 11',
    section: 'C',
    department: 'Arts',
    admissionDate: '2022-04-14',
    guardianName: 'Gopal Nair',
    guardianContact: '+91 91111 22222',
    attendancePercent: 96,
    achievements: ['Won National Story Writing Contest', 'Kathak Lead Dancer']
  },
  {
    name: 'Arjun Verma',
    studentId: 'IIS-2021-088',
    grade: 'Grade 9',
    section: 'B',
    department: 'General',
    admissionDate: '2021-07-02',
    guardianName: 'Suresh Verma',
    guardianContact: '+91 95555 44444',
    attendancePercent: 90,
    achievements: ['District Athletic Meet 400m Gold', 'Guitarist']
  },
  {
    name: 'Ishaan Joshi',
    studentId: 'IIS-2017-021',
    grade: 'Grade 12',
    section: 'C',
    department: 'Commerce',
    admissionDate: '2017-04-04',
    guardianName: 'Nitin Joshi',
    guardianContact: '+91 96666 55555',
    attendancePercent: 93,
    achievements: ['Business Quiz Regional winner', 'Football Club Goalkeeper']
  },
  {
    name: 'Kiara Advani',
    studentId: 'IIS-2023-455',
    grade: 'Grade 7',
    section: 'B',
    department: 'General',
    admissionDate: '2023-05-10',
    guardianName: 'Ranjeet Advani',
    guardianContact: '+91 98888 77777',
    attendancePercent: 95,
    achievements: ['Olympiad Math Rank 15', 'School Choir Soprano']
  },
  {
    name: 'Dev Patel',
    studentId: 'IIS-2024-210',
    grade: 'Grade 6',
    section: 'A',
    department: 'General',
    admissionDate: '2024-04-11',
    guardianName: 'Paresh Patel',
    guardianContact: '+91 92222 33333',
    attendancePercent: 89,
    achievements: ['Inter-School Spelling Bee Finalist']
  },
  {
    name: 'Nisha Reddy',
    studentId: 'IIS-2020-132',
    grade: 'Grade 10',
    section: 'C',
    department: 'General',
    admissionDate: '2020-04-12',
    guardianName: 'Prashant Reddy',
    guardianContact: '+91 94444 55555',
    attendancePercent: 96,
    achievements: ['Won Regional Science Fair with Bio-Plastic model', 'Poetry Club Lead']
  },
  {
    name: 'Rishi Kapoor',
    studentId: 'IIS-2021-411',
    grade: 'Grade 11',
    section: 'B',
    department: 'Science',
    admissionDate: '2021-04-09',
    guardianName: 'Raj Kapoor',
    guardianContact: '+91 96666 77777',
    attendancePercent: 94,
    achievements: ['Robo-Soccer National runner-up', 'Physics Club Leader']
  },
  {
    name: 'Aditi Rao',
    studentId: 'IIS-2019-204',
    grade: 'Grade 12',
    section: 'A',
    department: 'Arts',
    admissionDate: '2019-04-15',
    guardianName: 'Madhav Rao',
    guardianContact: '+91 90000 11111',
    attendancePercent: 98,
    achievements: ['State Level Badminton Winner', 'Chief Editor of Yearbook']
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test1',
    author: 'Dr. Sandeep Singhal',
    role: 'Senior Scientist, DRDO',
    rating: 5,
    content: 'The academic rigor and digital lab setup at We Indiraparastha is unmatched. My daughter Sneha not only scored outstanding marks in science but also built confidence in sports and public speaking.',
    relation: 'Parent of Sneha, Grade 12'
  },
  {
    id: 'test2',
    author: 'Mrs. Shalini Deshmukh',
    role: 'Corporate HR Director',
    rating: 5,
    content: 'We migrated from the UK three years ago, and my son Rohan adjusted perfectly. The school\'s counseling staff and holistic extracurricular clubs helped him discover his passion for coding and swimming.',
    relation: 'Parent of Rohan, Grade 9'
  },
  {
    id: 'test3',
    author: 'Kunal Sen',
    role: 'Software Architect',
    rating: 5,
    content: 'The teachers are dedicated, qualified, and support student development. During competitive exam prep, my daughter received individual guidance. A safe campus with excellent sports infrastructure.',
    relation: 'Parent of Ananya, Grade 12'
  },
  {
    id: 'test4',
    author: 'Aarav Singhania',
    role: 'Student Representative',
    rating: 5,
    content: 'Studying here has been a brilliant journey. The smart classrooms, robotics workshops, and friendly faculty make learning natural. I can proudly represent the school in national tournaments.',
    relation: 'Head Boy, Class of 2026'
  }
];

export const EVENTS: SchoolEvent[] = [
  {
    id: 'ev1',
    title: 'Annual Science & Tech Fair',
    description: 'Students from Middle and Senior divisions display automated robotics, green-energy initiatives, and biochemistry research models.',
    date: '2026-08-15',
    category: 'Academic'
  },
  {
    id: 'ev2',
    title: 'Inter-School Sports Gala',
    description: 'We host 12 local international schools for athletics, swimming heats, basketball knockouts, and soccer matches.',
    date: '2026-09-02',
    category: 'Sports'
  },
  {
    id: 'ev3',
    title: 'Indra-Tarang: Cultural Fest',
    description: 'A grand celebration of musical symphonies, classical & Western dance steps, theatrical dramas, and visual arts exhibitions.',
    date: '2026-10-22',
    category: 'Cultural'
  },
  {
    id: 'ev4',
    title: 'Diwali Term Break',
    description: 'The school remains closed for autumn terminal holidays. Classes resume on November 5.',
    date: '2026-10-28',
    category: 'Holiday'
  },
  {
    id: 'ev5',
    title: 'First Terminal Board Exams',
    description: 'Standard evaluation board assessments for Grade 10 and Grade 12. Detailed schedules will be emailed.',
    date: '2026-09-18',
    category: 'Academic'
  },
  {
    id: 'ev6',
    title: 'National Athletics Meet',
    description: 'Qualified track runners head to regional grounds for national sprints, shotput, and relay races.',
    date: '2026-11-12',
    category: 'Sports'
  }
];

export const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: 'g1',
    url: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=600&auto=format&fit=crop&q=80',
    caption: 'Our clean, green secondary academic building campus view.',
    category: 'Campus'
  },
  {
    id: 'g2',
    url: 'https://images.unsplash.com/photo-1564981797816-1043664bf78d?w=600&auto=format&fit=crop&q=80',
    caption: 'High school students performing titration in the Chemistry Lab.',
    category: 'Science'
  },
  {
    id: 'g3',
    url: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&auto=format&fit=crop&q=80',
    caption: 'Creative drawing and canvas design lessons in the Fine Arts workshop.',
    category: 'Cultural'
  },
  {
    id: 'g4',
    url: 'https://images.unsplash.com/photo-1571844307560-f55aed61e718?w=600&auto=format&fit=crop&q=80',
    caption: 'Inter-house junior basketball final match on the outdoor turf court.',
    category: 'Sports'
  },
  {
    id: 'g5',
    url: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600&auto=format&fit=crop&q=80',
    caption: 'Smart library reading room containing 30k+ physical volumes.',
    category: 'Campus'
  },
  {
    id: 'g6',
    url: 'https://images.unsplash.com/photo-1460518451285-97b6ba326756?w=600&auto=format&fit=crop&q=80',
    caption: 'Student choir performing orchestral melodies at the Annual Day ceremony.',
    category: 'Events'
  },
  {
    id: 'g7',
    url: 'https://images.unsplash.com/photo-1588072432836-e10032774350?w=600&auto=format&fit=crop&q=80',
    caption: 'Primary wing smart digital classroom interactive session.',
    category: 'Campus'
  },
  {
    id: 'g8',
    url: 'https://images.unsplash.com/photo-1516629081268-ee1185169a5a?w=600&auto=format&fit=crop&q=80',
    caption: 'Students assembling and testing remote-controlled solar robotic models.',
    category: 'Science'
  },
  {
    id: 'g9',
    url: 'https://images.unsplash.com/photo-1526676001881-fba74afeb6e2?w=600&auto=format&fit=crop&q=80',
    caption: 'Annual stage theater adaptation of Shakespeare plays.',
    category: 'Annual'
  }
];
