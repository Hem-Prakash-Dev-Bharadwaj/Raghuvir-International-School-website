import React, { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import HomeSection from './components/HomeSection';
import AcademicsSection from './components/AcademicsSection';
import ActivitiesGallerySection from './components/ActivitiesGallerySection';
import CampusSection from './components/CampusSection';
import LeadershipSection from './components/LeadershipSection';
import ContactSection from './components/ContactSection';
import StudentPortal from './components/StudentPortal';
import AdminDashboard from './components/AdminDashboard';
import Footer from './components/Footer';

const FALLBACK_SITE_INFO = {
  schoolName: 'Raghuvir International School',
  shortName: 'RIS',
  tagline: 'Smart Learning | Strong Foundations',
  motto: 'Learning Today, Leading Tomorrow',
  badge: 'No.1 Smart School',
  medium: 'English Medium',
  grades: 'Nursery to 12th [ Science & Commerce ]',
  board: 'GSEB (Gujarat Secondary & Higher Secondary Education Board)',
  campusName: 'Nikol – Nava Naroda Campus, Ahmedabad',
  address: 'Nr. Panchvati Park, Gopal Chowk, Thakkarbappa Road, Nikol – Nava Naroda, Ahmedabad, Gujarat - 382350',
  phones: ['+91 87992 39064', '+91 79848 64096'],
  email: 'raghuvirinternationalschool@gmail.com',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61556843913795',
  classesList: [
    'Nursery', 'Junior KG', 'Senior KG',
    'Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5',
    'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10',
    'Class 11 (Science)', 'Class 11 (Commerce)', 'Class 12 (Science)', 'Class 12 (Commerce)'
  ],
  wings: [
    { id: 1, name: 'Pre-Primary Wing', code: 'PPW', grades_range: 'Nursery, Junior KG & Senior KG', head_name: 'Pre-Primary Coordinator', phone: '+91 87992 39064', timings: '8:30 AM - 12:30 PM', color: '#0288D1', description: 'Foundational phonics, sensory play-way learning, motor skills, storytelling, and joyful school readiness.' },
    { id: 2, name: 'Primary Wing', code: 'PRW', grades_range: 'Class 1 to Class 5', head_name: 'Primary Academic Head', phone: '+91 79848 64096', timings: '7:30 AM - 1:15 PM', color: '#2E7D32', description: 'Strong literacy, numeracy, environmental science, smart board modules, and foundational reasoning.' },
    { id: 3, name: 'Middle Wing', code: 'MDW', grades_range: 'Class 6 to Class 8', head_name: 'Middle Wing Coordinator', phone: '+91 87992 39064', timings: '7:30 AM - 1:30 PM', color: '#0B4EA2', description: 'Integrated STEM labs, coding & computer literacy, analytical mathematics, languages, and Olympiad prep.' },
    { id: 4, name: 'Secondary Wing (GSEB)', code: 'SEC', grades_range: 'Class 9 & Class 10', head_name: 'Secondary Section Head', phone: '+91 87992 39064', timings: '7:30 AM - 1:45 PM', color: '#0B2E59', description: 'Focused GSEB SSC Board preparation, weekly concept assessments, practical labs, and career mentoring.' },
    { id: 5, name: 'Higher Secondary – Science', code: 'HSC-SCI', grades_range: 'Class 11 & 12 Science (PCM / PCB)', head_name: 'Science Stream HOD', phone: '+91 79848 64096', timings: '7:30 AM - 2:00 PM', color: '#1565C0', description: 'GSEB HSC Science with dedicated Physics, Chemistry & Biology labs, GUJCET/JEE/NEET foundation.' },
    { id: 6, name: 'Higher Secondary – Commerce', code: 'HSC-COM', grades_range: 'Class 11 & 12 Commerce', head_name: 'Commerce Stream HOD', phone: '+91 87992 39064', timings: '7:30 AM - 1:45 PM', color: '#1B5E20', description: 'GSEB HSC Commerce covering Accountancy, Statistics, Economics, B.A., SPCC, and financial literacy.' }
  ],
  directors: [
    { id: 1, category: 'director', name: 'Hem Prakash Dev Bharadwaj', role: 'Managing Director', qualification: 'M.Tech (AI & Data Science) - IIT Jodhpur | PhD Scholar (AI & Computer Vision) - IIT Gandhinagar', bio: 'At Raghuvir International School, our vision is "Learning Today, Leading Tomorrow."', phone: '+91 79848 64096', email: 'raghuvirinternationalschool@gmail.com', accent_color: '#0B2E59', photo_url: './images/director-hem.jpg' },
    { id: 2, category: 'director', name: 'Principal Office', role: 'Principal (Nursery to 12th — GSEB)', qualification: 'M.Sc., B.Ed. • Academic Excellence & GSEB Curriculum Leadership', bio: 'Dedicated to nurturing curiosity in early years and guiding Class 10 & 12 scholars with excellence.', phone: '+91 87992 39064', email: 'raghuvirinternationalschool@gmail.com', accent_color: '#2E7D32' }
  ],
  academics: [
    { id: 3, category: 'academic', name: 'Senior Academic Coordinator', role: 'Vice Principal & Head of Academics', qualification: 'M.A., B.Ed. • Smart Learning & Student Assessment Head', bio: 'Smart digital boards, practical laboratories, and transparent Online Student Portal.', phone: '+91 87992 39064', email: 'raghuvirinternationalschool@gmail.com', accent_color: '#0B4EA2' }
  ],
  notices: [
    { id: 1, title: 'Admissions Open 2026–27: Nursery to Class 12th (Science & Commerce)', category: 'Admissions', target_wing: 'All Students', notice_date: '2026-12-01', content: 'Admission enquiry & campus tour bookings open at Nr. Panchvati Park, Gopal Chowk, Thakkarbappa Road (382350). Call +91 87992 39064 / +91 79848 64096.' }
  ]
};

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [siteInfo, setSiteInfo] = useState(FALLBACK_SITE_INFO);
  const [preselectedWing, setPreselectedWing] = useState('');

  const loadSiteInfo = useCallback(async () => {
    try {
      const res = await fetch('/api/site-info');
      if (res.ok) {
        const data = await res.json();
        setSiteInfo(data);
      }
    } catch (err) {
      console.error('Using fallback site info:', err);
    }
  }, []);

  useEffect(() => {
    loadSiteInfo();
  }, [loadSiteInfo]);

  const handleEnquireWing = (wingName) => {
    setPreselectedWing(wingName);
    setActiveTab('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip flex flex-col bg-[#F4F9FE]">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} siteInfo={siteInfo} />

      <main className="flex-1 w-full min-w-0">
        {activeTab === 'home' && <HomeSection setActiveTab={setActiveTab} siteInfo={siteInfo} />}
        {activeTab === 'academics' && <AcademicsSection setActiveTab={setActiveTab} />}
        {activeTab === 'activities' && <ActivitiesGallerySection wings={siteInfo?.wings || []} />}
        {activeTab === 'campus' && (
          <CampusSection wings={siteInfo?.wings || []} onEnquireWing={handleEnquireWing} siteInfo={siteInfo} />
        )}
        {activeTab === 'leadership' && (
          <LeadershipSection directors={siteInfo?.directors || []} academics={siteInfo?.academics || []} />
        )}
        {activeTab === 'contact' && (
          <ContactSection
            wings={siteInfo?.wings || []}
            classesList={siteInfo?.classesList || []}
            preselectedWing={preselectedWing}
            siteInfo={siteInfo}
          />
        )}
        {activeTab === 'student' && <StudentPortal />}
        {activeTab === 'admin' && (
          <AdminDashboard
            wings={siteInfo?.wings || []}
            classesList={siteInfo?.classesList || []}
            siteInfo={siteInfo}
            onSiteDataChanged={loadSiteInfo}
          />
        )}
      </main>

      <Footer setActiveTab={setActiveTab} siteInfo={siteInfo} />
    </div>
  );
}
