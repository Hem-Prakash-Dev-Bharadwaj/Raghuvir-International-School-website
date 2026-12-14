import React from 'react';
import {
  Sparkles,
  MapPin,
  GraduationCap,
  ShieldCheck,
  BookOpen,
  Award,
  ArrowRight,
  Phone,
  Bell,
  MonitorPlay,
  FlaskConical,
  Trophy,
  CheckCircle2,
  ExternalLink
} from 'lucide-react';

const ACADEMIC_STAGES = [
  {
    name: 'Pre-Primary Wing',
    grades: 'Nursery • Jr. KG • Sr. KG',
    age: '3 – 6 Years',
    gradient: 'from-[#0288D1] to-[#38BDF8]',
    desc: 'Phonics, sensory play-way discovery, storytelling, motor skills, and warm foundation habits.'
  },
  {
    name: 'Primary Wing',
    grades: 'Class 1 to Class 5',
    age: '6 – 11 Years',
    gradient: 'from-[#2E7D32] to-[#4CAF50]',
    desc: 'Conceptual English, Mathematics, Science & EVS with interactive digital smart boards.'
  },
  {
    name: 'Middle Wing',
    grades: 'Class 6 to Class 8',
    age: '11 – 14 Years',
    gradient: 'from-[#0B4EA2] to-[#1976D2]',
    desc: 'STEM laboratories, Computer Science & Coding, analytical reasoning, debates, and Olympiads.'
  },
  {
    name: 'Secondary (GSEB)',
    grades: 'Class 9 & Class 10',
    age: '14 – 16 Years',
    gradient: 'from-[#0B2E59] to-[#1E3A8A]',
    desc: 'Intensive GSEB SSC Board preparation, weekly mock tests, practicals, and career counseling.'
  },
  {
    name: 'Sr. Secondary (11–12)',
    grades: 'Science & Commerce',
    age: '16 – 18 Years',
    gradient: 'from-[#1B5E20] via-[#2E7D32] to-[#0B4EA2]',
    desc: 'Dedicated Science (PCM / PCB) & Commerce streams with board + competitive entrance mentoring.'
  }
];

const CAMPUS_FEATURES = [
  {
    icon: MonitorPlay,
    title: 'Interactive Smart Classrooms',
    desc: 'Audio-visual digital boards in every wing making complex concepts clear, visual, and engaging.',
    badge: 'bg-sky-50 border-sky-200 text-[#0B4EA2]'
  },
  {
    icon: FlaskConical,
    title: 'Physics, Chemistry, Bio & IT Labs',
    desc: 'Fully equipped senior secondary laboratories for practical GSEB board experiments and computer literacy.',
    badge: 'bg-emerald-50 border-emerald-200 text-[#2E7D32]'
  },
  {
    icon: GraduationCap,
    title: 'Live Student & Fee Portal',
    desc: 'Unique Student ID login for real-time exam marks, progress report cards, daily attendance, and fee receipts.',
    badge: 'bg-blue-50 border-blue-200 text-[#1565C0]'
  },
  {
    icon: ShieldCheck,
    title: '100% CCTV Monitored Campus',
    desc: 'Safe, disciplined Nikol – Nava Naroda campus with verified staff, RO drinking water, and medical care.',
    badge: 'bg-green-50 border-green-200 text-[#1B5E20]'
  },
  {
    icon: Trophy,
    title: 'Sports, Houses & Cultural Fests',
    desc: 'Inter-house athletics, Science Expos, Annual Functions, Navratri & national celebrations.',
    badge: 'bg-amber-50 border-amber-200 text-[#B45309]'
  },
  {
    icon: Award,
    title: 'Dedicated GSEB Board Mentoring',
    desc: 'Personal faculty guidance for Class 10 & 12 (Science & Commerce) board excellence and career paths.',
    badge: 'bg-slate-50 border-slate-300 text-[#0B2E59]'
  }
];

export default function HomeSection({ setActiveTab, siteInfo }) {
  const notices = siteInfo?.notices || [];
  const fbUrl = siteInfo?.facebookUrl || 'https://www.facebook.com/profile.php?id=61556843913795';

  return (
    <div className="space-y-16 pb-16">
      {/* ==================== FACEBOOK-COVER INSPIRED HERO SECTION ==================== */}
      <section className="relative overflow-hidden ris-hero-bg pt-8 pb-20 px-4 border-b-4 border-[#0B2E59]">
        {/* Subtle Academic Chalk/Line-Art Watermarks (matching Facebook Cover background style) */}
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.14] pointer-events-none text-[#0B4EA2]"
          viewBox="0 0 1440 520"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          {/* Open Book */}
          <path d="M90 80 C120 70 150 75 170 90 C190 75 220 70 250 80 L250 150 C220 140 190 145 170 160 C150 145 120 140 90 150 Z" />
          <line x1="170" y1="90" x2="170" y2="160" />
          {/* Pencil */}
          <path d="M360 40 L420 100 L405 115 L345 55 Z M420 100 L432 122 L405 115" />
          {/* Graduation Cap */}
          <polygon points="560,75 620,50 680,75 620,100" />
          <path d="M582 84 L582 115 C582 125 658 125 658 115 L658 84" />
          {/* Globe */}
          <circle cx="110" cy="310" r="36" />
          <ellipse cx="110" cy="310" rx="16" ry="36" />
          <line x1="74" y1="310" x2="146" y2="310" />
          <path d="M85 358 L135 358 M110 346 L110 358" />
          {/* Atom / Science */}
          <ellipse cx="640" cy="340" rx="44" ry="16" transform="rotate(30 640 340)" />
          <ellipse cx="640" cy="340" rx="44" ry="16" transform="rotate(-30 640 340)" />
          <circle cx="640" cy="340" r="5" fill="currentColor" />
          {/* Lightbulb */}
          <path d="M1280 90 A28 28 0 1 1 1244 126 L1248 145 L1276 145 L1280 126" />
          <line x1="1250" y1="154" x2="1274" y2="154" />
          {/* Ruler */}
          <rect x="1150" y="340" width="120" height="26" rx="4" transform="rotate(-18 1150 340)" />
        </svg>

        {/* Bottom-left Curved Navy Wave Ribbon (signature Facebook Cover wave) */}
        <svg
          className="absolute bottom-0 left-0 w-full h-24 sm:h-28 pointer-events-none"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,42 C240,118 520,12 880,76 C1140,122 1320,88 1440,56 L1440,120 L0,120 Z"
            fill="#0B2E59"
            opacity="0.12"
          />
          <path
            d="M0,78 C320,130 680,45 1040,92 C1240,118 1360,98 1440,80 L1440,120 L0,120 Z"
            fill="#0B4EA2"
            opacity="0.18"
          />
        </svg>

        <div className="max-w-[1400px] mx-auto sm:px-2 grid lg:grid-cols-12 gap-8 lg:gap-10 items-center relative z-10">
          {/* Left Hero Column */}
          <div className="lg:col-span-7 min-w-0 space-y-5">
            {/* Top Official School Logo Card + Metallic Badge */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/95 shadow-sm border border-sky-200 text-xs sm:text-sm font-extrabold text-[#0B4EA2] max-w-full">
                <Sparkles className="w-4 h-4 text-[#F59E0B] shrink-0" />
                <span>GSEB Affiliated • English Medium • Nikol, Ahmedabad</span>
              </div>

              <div className="ris-badge-metallic text-white rounded-full w-24 h-24 sm:w-26 sm:h-26 flex flex-col items-center justify-center text-center p-2 shrink-0 xl:hidden">
                <div className="font-display text-xl font-extrabold leading-none">No.1</div>
                <div className="text-[10px] font-bold leading-tight mt-0.5">Smart School</div>
                <div className="text-[#FBBF24] text-[10px] tracking-widest mt-0.5">★ ★ ★</div>
              </div>
            </div>

            {/* Official Horizontal Logo Banner */}
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-3 sm:p-4 shadow-md border border-sky-100 inline-block max-w-full">
              <img
                src="./images/ris-logo.png"
                alt="Raghuvir International School — Smart Learning | Strong Foundations"
                className="h-auto max-h-12 sm:max-h-14 w-auto max-w-full object-contain"
              />
            </div>

            <div className="space-y-2">
              <h1 className="font-display text-3xl sm:text-5xl lg:text-[52px] font-extrabold leading-[1.12] text-[#082447]">
                Learning Today,{' '}
                <span className="text-[#2E7D32]">Leading Tomorrow</span>
              </h1>
              <div className="inline-flex flex-wrap items-center gap-2.5">
                <span className="font-display text-xl sm:text-2xl font-extrabold text-[#2E7D32] bg-white/90 px-3.5 py-1 rounded-xl border border-emerald-200 shadow-xs">
                  English Medium
                </span>
                <span className="font-display text-base sm:text-xl font-bold text-white bg-gradient-to-r from-[#0B2E59] to-[#0B4EA2] px-4 py-1.5 rounded-xl shadow-md">
                  Nursery to 12th [ Science &amp; Commerce ]
                </span>
              </div>
            </div>

            <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-2xl font-medium">
              Welcome to <strong>Raghuvir International School (RIS)</strong> — where{' '}
              <strong>Smart Learning meets Strong Foundations</strong>. Delivering modern digital education, Science &amp; Commerce excellence, and transparent parent connectivity across Nursery to Std 12.
            </p>

            {/* Campus Quick Contact Strip matching Facebook Cover Bottom Bar */}
            <div className="bg-[#0B2E59] text-white rounded-2xl p-3.5 sm:px-5 shadow-lg flex flex-wrap items-center justify-between gap-3 border border-[#1E5CB3]">
              <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs sm:text-sm font-bold">
                <a href="tel:+918799239064" className="flex items-center gap-1.5 hover:text-[#BAE6FD]">
                  <Phone className="w-4 h-4 text-[#4ADE80]" />
                  <span>8799239064</span>
                </a>
                <a href="tel:+917984864096" className="flex items-center gap-1.5 hover:text-[#BAE6FD]">
                  <Phone className="w-4 h-4 text-[#4ADE80]" />
                  <span>7984864096</span>
                </a>
              </div>
              <div className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-sky-100">
                <MapPin className="w-4 h-4 text-[#4ADE80] shrink-0" />
                <span>Nr. Panchvati Park, Gopal Chowk, Thakkarbappa Road (382350)</span>
              </div>
            </div>

            {/* Primary CTAs */}
            <div className="flex flex-wrap gap-3 pt-1">
              <button
                onClick={() => setActiveTab('contact')}
                className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#2E7D32] to-[#1B5E20] text-white font-bold shadow-lg hover:scale-[1.03] transition-transform cursor-pointer"
              >
                <span>Apply for Admission</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={() => setActiveTab('student')}
                className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#0B4EA2] to-[#0B2E59] text-white font-bold shadow-lg hover:scale-[1.03] transition-transform cursor-pointer"
              >
                <GraduationCap className="w-5 h-5 text-[#FDE68A]" />
                <span>Student Portal (Marks &amp; Fees)</span>
              </button>
              <button
                onClick={() => setActiveTab('academics')}
                className="flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-white text-[#0B2E59] border-2 border-[#0B4EA2]/25 font-bold shadow-sm hover:bg-sky-50 cursor-pointer"
              >
                <BookOpen className="w-5 h-5 text-[#0B4EA2]" />
                <span>Academics (N–12)</span>
              </button>
            </div>
          </div>

          {/* Right Hero Visual Showcase */}
          <div className="lg:col-span-5 min-w-0 relative">
            {/* Floating No.1 Smart School Metallic Seal on Top-Right */}
            <div className="hidden xl:flex ris-badge-metallic text-white rounded-full w-26 h-26 2xl:w-28 2xl:h-28 flex-col items-center justify-center text-center p-2 absolute -top-4 right-2 2xl:-right-3 z-20 animate-float-gentle">
              <div className="font-display text-2xl font-extrabold leading-none">No.1</div>
              <div className="text-[11px] font-bold leading-tight mt-0.5">Smart School</div>
              <div className="text-[#FBBF24] text-xs tracking-widest mt-0.5">★ ★ ★</div>
            </div>

            <div className="bg-white/90 backdrop-blur-md rounded-3xl p-4 shadow-2xl border-2 border-white relative">
              <div className="rounded-2xl overflow-hidden bg-gradient-to-b from-[#CBE5FA] to-[#F4F9FE] border border-sky-100">
                <img
                  src="./images/hero-students.jpg"
                  alt="Raghuvir International School Scholars in Navy Blazers"
                  className="w-full h-72 sm:h-80 object-cover object-top"
                />
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-2.5 text-center">
                <div className="bg-sky-50 rounded-2xl p-2 sm:p-3 border border-sky-100 min-w-0">
                  <div className="font-display text-base sm:text-lg xl:text-2xl font-extrabold text-[#0B4EA2] leading-tight">N – 12th</div>
                  <div className="text-[10px] sm:text-[11px] font-bold text-slate-600 mt-0.5">All Classes</div>
                </div>
                <div className="bg-emerald-50 rounded-2xl p-2 sm:p-3 border border-emerald-100 min-w-0">
                  <div className="font-display text-base sm:text-lg xl:text-2xl font-extrabold text-[#2E7D32] leading-tight">Sci &amp; Com</div>
                  <div className="text-[10px] sm:text-[11px] font-bold text-slate-600 mt-0.5">Std 11–12 Streams</div>
                </div>
                <div className="bg-slate-100 rounded-2xl p-2 sm:p-3 border border-slate-200 min-w-0">
                  <div className="font-display text-base sm:text-lg xl:text-2xl font-extrabold text-[#0B2E59] leading-tight">GSEB</div>
                  <div className="text-[10px] sm:text-[11px] font-bold text-slate-600 mt-0.5">English Medium</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== LIVE NOTICE BOARD ==================== */}
      {notices.length > 0 && (
        <section className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-3xl p-6 sm:p-7 shadow-md border border-sky-100 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-sky-100 text-[#0B4EA2] flex items-center justify-center">
                  <Bell className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-bold text-[#082447]">
                    School Notice Board &amp; Circulars
                  </h2>
                  <p className="text-xs text-slate-500 font-semibold">
                    Latest updates from Principal Office &amp; Admissions Desk
                  </p>
                </div>
              </div>
              <button
                onClick={() => setActiveTab('student')}
                className="text-xs font-extrabold px-4 py-2 rounded-xl bg-sky-50 text-[#0B4EA2] border border-sky-200 hover:bg-sky-100 cursor-pointer"
              >
                Open Student Portal →
              </button>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              {notices.slice(0, 3).map((n) => (
                <div key={n.id} className="rounded-2xl p-4 bg-[#F4F9FE] border border-sky-100 space-y-2 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#0B2E59] text-white text-[10px] font-extrabold uppercase">
                        {n.category}
                      </span>
                      <span className="text-[11px] font-bold text-slate-500">{n.notice_date}</span>
                    </div>
                    <h3 className="font-display font-bold text-[#082447] text-base leading-snug">{n.title}</h3>
                    <p className="text-xs text-slate-600 font-medium leading-relaxed">{n.content}</p>
                  </div>
                  <div className="pt-2 border-t border-sky-200/60 text-[11px] font-bold text-[#2E7D32]">
                    For: {n.target_wing}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ==================== 5 ACADEMIC WINGS PROGRESSION (NURSERY TO 12TH) ==================== */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="px-3.5 py-1 rounded-full bg-sky-100 text-[#0B4EA2] text-xs font-extrabold uppercase tracking-wider">
            Complete K–12 Academic Journey
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#082447] mt-2">
            Nursery to Class 12th [ Science &amp; Commerce ]
          </h2>
          <p className="text-slate-600 mt-2 text-sm sm:text-base">
            Seamless GSEB English Medium progression from nurturing early childhood foundations to board and competitive readiness.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-5">
          {ACADEMIC_STAGES.map((stage) => (
            <div
              key={stage.name}
              onClick={() => setActiveTab('academics')}
              className="group bg-white rounded-3xl shadow-md hover:shadow-xl transition-all border border-slate-100 overflow-hidden cursor-pointer hover:-translate-y-1 flex flex-col justify-between"
            >
              <div>
                <div className={`bg-gradient-to-r ${stage.gradient} p-4 text-white`}>
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-white/20 text-[11px] font-bold">
                    Age: {stage.age}
                  </span>
                  <h3 className="font-display text-xl font-bold mt-2 leading-tight">{stage.name}</h3>
                  <div className="text-xs font-extrabold text-sky-100 mt-0.5">{stage.grades}</div>
                </div>
                <div className="p-4">
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">{stage.desc}</p>
                </div>
              </div>
              <div className="px-4 pb-4 flex items-center gap-1 text-xs font-extrabold text-[#0B4EA2] group-hover:text-[#2E7D32]">
                <span>Explore Curriculum</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ==================== SMART CAMPUS VISUAL SHOWCASE ==================== */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="px-3.5 py-1 rounded-full bg-emerald-100 text-[#2E7D32] text-xs font-extrabold uppercase tracking-wider">
            Why Raghuvir International School?
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#082447] mt-2">
            Smart Learning, Modern Labs &amp; Holistic Growth
          </h2>
        </div>

        {/* Photo Feature Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-3xl overflow-hidden shadow-md border border-slate-100 group">
            <div className="h-56 overflow-hidden">
              <img
                src="./images/campus-premises.jpg"
                alt="Raghuvir International School Main Campus Premises — Nikol, Nava Naroda"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-5 flex items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-lg font-bold text-[#082447]">Main School Premises</h3>
                <p className="text-xs text-slate-600 font-medium mt-0.5">
                  Spacious U-shaped campus, green courtyard &amp; secure environment in Nikol, Nava Naroda.
                </p>
              </div>
              <button
                onClick={() => setActiveTab('campus')}
                className="px-3 py-2 rounded-xl bg-slate-100 text-[#082447] text-xs font-extrabold shrink-0 hover:bg-slate-200 cursor-pointer"
              >
                Explore
              </button>
            </div>
          </div>

          <div className="bg-white rounded-3xl overflow-hidden shadow-md border border-slate-100 group">
            <div className="h-56 overflow-hidden">
              <img
                src="./images/smart-classroom.jpg"
                alt="Interactive Smart Classroom"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-5 flex items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-lg font-bold text-[#082447]">Digital Smart Classrooms</h3>
                <p className="text-xs text-slate-600 font-medium mt-0.5">
                  Interactive visual modules &amp; concept-first teaching across Nursery to Std 12.
                </p>
              </div>
              <button
                onClick={() => setActiveTab('campus')}
                className="px-3 py-2 rounded-xl bg-sky-50 text-[#0B4EA2] text-xs font-extrabold shrink-0 hover:bg-sky-100 cursor-pointer"
              >
                View Campus
              </button>
            </div>
          </div>

          <div className="bg-white rounded-3xl overflow-hidden shadow-md border border-slate-100 group">
            <div className="h-56 overflow-hidden">
              <img
                src="./images/science-lab.jpg"
                alt="Senior Secondary Science & Computer Lab"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-5 flex items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-lg font-bold text-[#082447]">Science &amp; Computer Labs</h3>
                <p className="text-xs text-slate-600 font-medium mt-0.5">
                  Dedicated Physics, Chemistry, Biology &amp; IT labs for Std 11–12 Science &amp; Commerce.
                </p>
              </div>
              <button
                onClick={() => setActiveTab('academics')}
                className="px-3 py-2 rounded-xl bg-emerald-50 text-[#2E7D32] text-xs font-extrabold shrink-0 hover:bg-emerald-100 cursor-pointer"
              >
                Streams Info
              </button>
            </div>
          </div>
        </div>

        {/* 6 Core Highlights */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CAMPUS_FEATURES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-lg transition-shadow border border-slate-100"
              >
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border ${item.badge} mb-4`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-display text-xl font-bold text-[#082447] mb-2">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed font-medium">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ==================== ADMISSIONS & DIGITAL PORTAL CALLOUT ==================== */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6">
        <div className="bg-gradient-to-r from-[#082447] via-[#0B2E59] to-[#2E7D32] rounded-3xl p-6 sm:p-10 text-white shadow-xl grid md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-8 min-w-0 space-y-4">
            <span className="inline-block px-3.5 py-1 rounded-full bg-white/15 text-[#BAE6FD] text-xs font-extrabold uppercase tracking-wider">
              Admissions Open 2026–27 • Nursery to Class 12
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold leading-tight">
              Give Your Child the Advantage of a True Smart International School
            </h2>
            <div className="grid sm:grid-cols-2 gap-2.5 text-sm font-semibold text-sky-50">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#86EFAC] shrink-0" />
                <span>GSEB English Medium (Nursery – 12th)</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#86EFAC] shrink-0" />
                <span>Class 11–12 Science &amp; Commerce Streams</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#86EFAC] shrink-0" />
                <span>Online Student Portal (Marks, Attendance, Fees)</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#86EFAC] shrink-0" />
                <span>Nikol – Nava Naroda Campus, Ahmedabad</span>
              </div>
            </div>
          </div>
          <div className="md:col-span-4 flex flex-col gap-3">
            <button
              onClick={() => setActiveTab('contact')}
              className="w-full py-3.5 px-5 rounded-2xl bg-white text-[#082447] font-extrabold shadow-lg hover:bg-sky-50 flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Book Campus Visit / Enquire</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href={fbUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full py-3 px-5 rounded-2xl bg-white/15 hover:bg-white/25 border border-white/25 text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors"
            >
              <span>Follow Campus on Facebook</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
