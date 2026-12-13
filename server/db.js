const path = require('node:path');
const fs = require('node:fs');
const { DatabaseSync } = require('node:sqlite');

const dbPath = process.env.DB_PATH || path.join(__dirname, '..', 'raghuvir.db');
fs.mkdirSync(path.dirname(dbPath), { recursive: true });
const db = new DatabaseSync(dbPath);

const VALID_CLASSES = [
  'Nursery',
  'Junior KG',
  'Senior KG',
  'Class 1',
  'Class 2',
  'Class 3',
  'Class 4',
  'Class 5',
  'Class 6',
  'Class 7',
  'Class 8',
  'Class 9',
  'Class 10',
  'Class 11 (Science)',
  'Class 11 (Commerce)',
  'Class 12 (Science)',
  'Class 12 (Commerce)'
];

function inferWingFromClass(className) {
  if (['Nursery', 'Junior KG', 'Senior KG'].includes(className)) return 'Pre-Primary Wing';
  if (['Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5'].includes(className)) return 'Primary Wing';
  if (['Class 6', 'Class 7', 'Class 8'].includes(className)) return 'Middle Wing';
  if (['Class 9', 'Class 10'].includes(className)) return 'Secondary Wing (GSEB)';
  if (String(className).includes('Science')) return 'Higher Secondary – Science';
  if (String(className).includes('Commerce')) return 'Higher Secondary – Commerce';
  return 'Primary Wing';
}

db.exec(`
  PRAGMA foreign_keys = ON;

  CREATE TABLE IF NOT EXISTS wings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE,
    code TEXT NOT NULL,
    grades_range TEXT NOT NULL,
    head_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    timings TEXT NOT NULL DEFAULT '7:30 AM - 1:30 PM',
    capacity INTEGER NOT NULL DEFAULT 240,
    color TEXT NOT NULL DEFAULT '#0B4EA2',
    description TEXT NOT NULL DEFAULT ''
  );

  CREATE TABLE IF NOT EXISTS leadership (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    category TEXT NOT NULL CHECK(category IN ('director', 'academic')),
    name TEXT NOT NULL,
    role TEXT NOT NULL,
    qualification TEXT NOT NULL DEFAULT '',
    bio TEXT NOT NULL DEFAULT '',
    phone TEXT NOT NULL DEFAULT '',
    email TEXT NOT NULL DEFAULT '',
    accent_color TEXT NOT NULL DEFAULT '#0B2E59',
    photo_url TEXT NOT NULL DEFAULT '',
    display_order INTEGER NOT NULL DEFAULT 1
  );

  CREATE TABLE IF NOT EXISTS students (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    unique_id TEXT NOT NULL UNIQUE,
    gr_no TEXT NOT NULL DEFAULT '',
    name TEXT NOT NULL,
    dob TEXT NOT NULL,
    gender TEXT NOT NULL DEFAULT 'Male',
    class_name TEXT NOT NULL,
    section TEXT NOT NULL DEFAULT 'A',
    wing_name TEXT NOT NULL,
    roll_no TEXT NOT NULL DEFAULT '',
    parent_name TEXT NOT NULL,
    parent_phone TEXT NOT NULL,
    parent_email TEXT NOT NULL DEFAULT '',
    address TEXT NOT NULL DEFAULT '',
    blood_group TEXT NOT NULL DEFAULT '',
    attendance_pct REAL NOT NULL DEFAULT 95,
    total_fee REAL NOT NULL DEFAULT 32000,
    paid_fee REAL NOT NULL DEFAULT 0,
    fee_discount REAL NOT NULL DEFAULT 0,
    teacher_remarks TEXT NOT NULL DEFAULT '',
    admin_notes TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS marks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    term TEXT NOT NULL DEFAULT 'Term 1',
    subject TEXT NOT NULL,
    max_marks INTEGER NOT NULL DEFAULT 100,
    obtained_marks INTEGER NOT NULL DEFAULT 0,
    grade TEXT NOT NULL DEFAULT 'A',
    remarks TEXT NOT NULL DEFAULT '',
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS fee_payments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    wing_name TEXT NOT NULL DEFAULT '',
    amount REAL NOT NULL,
    payment_date TEXT NOT NULL,
    payment_mode TEXT NOT NULL DEFAULT 'UPI',
    receipt_no TEXT NOT NULL,
    remarks TEXT NOT NULL DEFAULT '',
    recorded_by TEXT NOT NULL DEFAULT 'Principal',
    approval_status TEXT NOT NULL DEFAULT 'Approved' CHECK(approval_status IN ('Pending Review', 'Approved', 'Rejected')),
    approved_by TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS enquiries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    parent_name TEXT NOT NULL,
    student_name TEXT NOT NULL,
    student_age TEXT NOT NULL DEFAULT '',
    applying_class TEXT NOT NULL DEFAULT 'Nursery',
    stream TEXT NOT NULL DEFAULT 'General',
    wing_name TEXT NOT NULL DEFAULT 'Pre-Primary Wing',
    reason TEXT NOT NULL DEFAULT 'New Admission Enquiry',
    phone TEXT NOT NULL,
    email TEXT NOT NULL DEFAULT '',
    message TEXT NOT NULL DEFAULT '',
    status TEXT NOT NULL DEFAULT 'New' CHECK(status IN ('New', 'Contacted', 'Enrolled')),
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS staff_users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    role TEXT NOT NULL CHECK(role IN ('Vice Principal', 'Wing Coordinator', 'Teacher')),
    wing_name TEXT NOT NULL,
    username TEXT NOT NULL UNIQUE,
    password TEXT NOT NULL,
    phone TEXT NOT NULL DEFAULT '',
    is_authorized INTEGER NOT NULL DEFAULT 1,
    can_register_students INTEGER NOT NULL DEFAULT 1,
    can_take_attendance INTEGER NOT NULL DEFAULT 1,
    can_enter_marks INTEGER NOT NULL DEFAULT 1,
    can_manage_fees INTEGER NOT NULL DEFAULT 0,
    authorized_by TEXT NOT NULL DEFAULT 'Principal',
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS attendance_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    wing_name TEXT NOT NULL,
    attendance_date TEXT NOT NULL,
    status TEXT NOT NULL CHECK(status IN ('Present', 'Absent', 'Leave')),
    marked_by TEXT NOT NULL DEFAULT 'Admin',
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    UNIQUE(student_id, attendance_date)
  );

  CREATE TABLE IF NOT EXISTS gallery_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    category TEXT NOT NULL DEFAULT 'Annual Function',
    wing_name TEXT NOT NULL DEFAULT 'All Wings',
    event_date TEXT NOT NULL DEFAULT '',
    description TEXT NOT NULL DEFAULT '',
    image_url TEXT NOT NULL,
    uploaded_by TEXT NOT NULL DEFAULT 'Raghuvir International School',
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS notices (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    category TEXT NOT NULL DEFAULT 'Circular',
    target_wing TEXT NOT NULL DEFAULT 'All Students',
    notice_date TEXT NOT NULL,
    content TEXT NOT NULL,
    is_pinned INTEGER NOT NULL DEFAULT 1,
    posted_by TEXT NOT NULL DEFAULT 'Principal Office',
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
`);

function seedIfEmpty() {
  const wingCount = db.prepare('SELECT COUNT(*) AS count FROM wings').get().count;
  if (wingCount === 0) {
    const wings = [
      [
        'Pre-Primary Wing',
        'PPW',
        'Nursery, Junior KG & Senior KG',
        'Pre-Primary Coordinator',
        '+91 79848 64096',
        '8:30 AM - 12:30 PM',
        180,
        '#0288D1',
        'Foundational phonics, sensory play-way learning, motor skills, storytelling, and joyful school readiness.'
      ],
      [
        'Primary Wing',
        'PRW',
        'Class 1 to Class 5',
        'Primary Academic Head',
        '+91 87992 39064',
        '7:30 AM - 1:15 PM',
        360,
        '#2E7D32',
        'Strong literacy, numeracy, environmental science, smart board modules, and foundational reasoning.'
      ],
      [
        'Middle Wing',
        'MDW',
        'Class 6 to Class 8',
        'Middle Wing Coordinator',
        '+91 79848 64096',
        '7:30 AM - 1:30 PM',
        300,
        '#0B4EA2',
        'Integrated STEM labs, coding & computer literacy, analytical mathematics, languages, and Olympiad prep.'
      ],
      [
        'Secondary Wing (GSEB)',
        'SEC',
        'Class 9 & Class 10',
        'Secondary Section Head',
        '+91 87992 39064',
        '7:30 AM - 1:45 PM',
        260,
        '#0B2E59',
        'Focused GSEB SSC Board preparation, weekly concept assessments, practical labs, and career mentoring.'
      ],
      [
        'Higher Secondary – Science',
        'HSC-SCI',
        'Class 11 & 12 Science (PCM / PCB)',
        'Science Stream HOD',
        '+91 79848 64096',
        '7:30 AM - 2:00 PM',
        200,
        '#1565C0',
        'GSEB HSC Science with dedicated Physics, Chemistry & Biology labs, GUJCET/JEE/NEET foundation & computer labs.'
      ],
      [
        'Higher Secondary – Commerce',
        'HSC-COM',
        'Class 11 & 12 Commerce',
        'Commerce Stream HOD',
        '+91 87992 39064',
        '7:30 AM - 1:45 PM',
        200,
        '#1B5E20',
        'GSEB HSC Commerce covering Accountancy, Statistics, Economics, B.A., SPCC, and modern financial literacy.'
      ]
    ];
    const insertWing = db.prepare(
      'INSERT INTO wings (name, code, grades_range, head_name, phone, timings, capacity, color, description) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)'
    );
    for (const w of wings) insertWing.run(...w);
  }

  const leaderCount = db.prepare('SELECT COUNT(*) AS count FROM leadership').get().count;
  if (leaderCount === 0) {
    const leaders = [
      [
        'director',
        'Hem Prakash Dev Bharadwaj',
        'Managing Director',
        'M.Tech (AI & Data Science) - IIT Jodhpur | PhD Scholar (AI & Computer Vision) - IIT Gandhinagar',
        'At Raghuvir International School, our vision is "Learning Today, Leading Tomorrow." From Nursery to Class 12 Science & Commerce, we combine smart classrooms, strong moral values, and academic rigor so every student builds a fearless future.',
        '+91 79848 64096',
        'raghuvirinternationalschool@gmail.com',
        '#0B2E59',
        './images/director-hem.jpg',
        1
      ],
      [
        'director',
        'Principal Office',
        'Principal (Nursery to 12th — GSEB)',
        'M.Sc., B.Ed. • Academic Excellence & GSEB Curriculum Leadership',
        'Every child carries boundless potential. Our dedicated faculty nurtures curiosity in early years, builds strong conceptual foundations in middle school, and guides Class 10 & 12 board scholars with personal mentorship and discipline.',
        '+91 87992 39064',
        'raghuvirinternationalschool@gmail.com',
        '#2E7D32',
        '',
        2
      ],
      [
        'academic',
        'Senior Academic Coordinator',
        'Vice Principal & Head of Academics',
        'M.A., B.Ed. • Smart Learning & Student Assessment Head',
        'Our continuous evaluation system, smart digital boards, practical laboratories, and transparent Online Student Portal ensure parents stay connected with their child’s attendance, marks, and holistic progress throughout the year.',
        '+91 79848 64096',
        'raghuvirinternationalschool@gmail.com',
        '#0B4EA2',
        '',
        3
      ]
    ];
    const insertLeader = db.prepare(
      'INSERT INTO leadership (category, name, role, qualification, bio, phone, email, accent_color, photo_url, display_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
    );
    for (const l of leaders) insertLeader.run(...l);
  }

  const staffCount = db.prepare('SELECT COUNT(*) AS count FROM staff_users').get().count;
  if (staffCount === 0) {
    const insertStaff = db.prepare(`
      INSERT INTO staff_users (
        name, role, wing_name, username, password, phone,
        is_authorized, can_register_students, can_take_attendance, can_enter_marks, can_manage_fees, authorized_by
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    insertStaff.run('Pre-Primary Coordinator', 'Wing Coordinator', 'Pre-Primary Wing', 'RIS-PPW-101', '4512', '+91 79848 64096', 1, 1, 1, 1, 1, 'Principal');
    insertStaff.run('Primary Wing Head', 'Wing Coordinator', 'Primary Wing', 'RIS-PRW-102', '6284', '+91 87992 39064', 1, 1, 1, 1, 1, 'Principal');
    insertStaff.run('Secondary & Science HOD', 'Vice Principal', 'Higher Secondary – Science', 'RIS-SCI-103', '7391', '+91 79848 64096', 1, 1, 1, 1, 1, 'Principal');
    insertStaff.run('Commerce Stream HOD', 'Wing Coordinator', 'Higher Secondary – Commerce', 'RIS-COM-104', '8146', '+91 87992 39064', 1, 1, 1, 1, 1, 'Principal');
    insertStaff.run('Class Teacher — Senior Wing', 'Teacher', 'Secondary Wing (GSEB)', 'RIS-TCH-105', '3659', '+91 87992 39064', 1, 0, 1, 1, 0, 'Principal');
  }

  const galleryCount = db.prepare('SELECT COUNT(*) AS count FROM gallery_items').get().count;
  if (galleryCount === 0) {
    const insertGallery = db.prepare(
      'INSERT INTO gallery_items (title, category, wing_name, event_date, description, image_url, uploaded_by) VALUES (?, ?, ?, ?, ?, ?, ?)'
    );
    insertGallery.run(
      'Raghuvir International School — Main Campus Premises',
      'Academic Achievement',
      'All Wings',
      '2026-06-15',
      'Aerial view of our spacious U-shaped K–12 campus building, central assembly courtyard, lush greenery, and safe learning environment in Nikol – Nava Naroda, Ahmedabad.',
      '/images/campus-premises.jpg',
      'Raghuvir International School'
    );
    insertGallery.run(
      'Interactive Smart Classrooms — Smart Learning in Action',
      'Academic Achievement',
      'All Wings',
      '2026-07-15',
      'Digital smart-board sessions across Primary, Middle, and Secondary classes making complex concepts visual and engaging.',
      '/images/smart-classroom.jpg',
      'Raghuvir International School'
    );
    insertGallery.run(
      'Senior Secondary Science & Innovation Laboratory',
      'Science & Tech Expo',
      'Higher Secondary – Science',
      '2026-08-20',
      'Class 11 & 12 Science scholars conducting Physics, Chemistry, and Biology practical experiments under expert faculty mentorship.',
      '/images/science-lab.jpg',
      'Science Department'
    );
    insertGallery.run(
      'Annual Sports Day & Inter-House Athletic Meet',
      'Sports Day',
      'All Wings',
      '2026-01-26',
      'Track events, relay races, march-past, and trophy ceremonies fostering discipline, teamwork, and fitness from Nursery to 12th.',
      '/images/sports-day.jpg',
      'Sports & PT Department'
    );
    insertGallery.run(
      'Annual Cultural Fest — Stage Excellence',
      'Annual Function',
      'All Wings',
      '2026-02-14',
      'Spectacular cultural performances, classical dances, skits, and academic merit awards celebrating student talent.',
      '/images/annual-function.jpg',
      'Cultural Committee'
    );
  }

  const noticeCount = db.prepare('SELECT COUNT(*) AS count FROM notices').get().count;
  if (noticeCount === 0) {
    const insertNotice = db.prepare(
      'INSERT INTO notices (title, category, target_wing, notice_date, content, is_pinned, posted_by) VALUES (?, ?, ?, ?, ?, ?, ?)'
    );
    insertNotice.run(
      'Admissions Open 2026–27: Nursery to Class 12th (Science & Commerce)',
      'Admissions',
      'All Students',
      '2026-12-01',
      'Admission enquiry & campus tour bookings are open at Nr. Panchvati Park, Gopal Chowk, Thakkarbappa Road, Nikol – Nava Naroda, Ahmedabad (382350) for GSEB English Medium (Nursery to 12th). Contact +91 87992 39064 / +91 79848 64096.',
      1,
      'Admissions Office'
    );
    insertNotice.run(
      'GSEB Class 10 & 12 Board Practical & Prelim Schedule',
      'Exam Schedule',
      'Secondary Wing (GSEB)',
      '2026-12-08',
      'Preliminary examination practice papers and Physics/Chemistry/Biology/Computer practical schedules have been shared with students. Check Student Portal regularly for live marks updates.',
      1,
      'Principal Office'
    );
    insertNotice.run(
      'Science, Robotics & Commerce Innovation Exhibition',
      'Circular',
      'All Students',
      '2026-12-10',
      'Students from Class 5 to Class 12 are invited to register working models, commerce case studies, and coding demos with their respective Wing Coordinators.',
      0,
      'Academic Committee'
    );
  }
}

seedIfEmpty();

module.exports = {
  db,
  VALID_CLASSES,
  inferWingFromClass
};
