import React from 'react';
import {
  BookOpen,
  Clock,
  FlaskConical,
  Calculator,
  Monitor,
  Compass,
  CheckCircle2,
  ArrowRight,
  GraduationCap,
  Award
} from 'lucide-react';

const WINGS_CURRICULUM = [
  {
    name: 'Pre-Primary Wing',
    grades: 'Nursery • Junior KG • Senior KG',
    age: '3 – 6 Years',
    ratio: '1 : 12 Educator Ratio',
    timing: '8:30 AM – 12:30 PM',
    gradient: 'from-[#0288D1] to-[#38BDF8]',
    highlights: [
      'Phonics sound blending, pre-writing strokes & early numeracy',
      'Sensory play, Montessori apparatus, storytelling & rhymes',
      'Color days, fine motor craft & social sharing habits',
      'Warm transition from joyful play to confident Class 1 readiness'
    ]
  },
  {
    name: 'Primary Wing',
    grades: 'Class 1 to Class 5',
    age: '6 – 11 Years',
    ratio: '1 : 25 Class Ratio',
    timing: '7:30 AM – 1:15 PM',
    gradient: 'from-[#2E7D32] to-[#4CAF50]',
    highlights: [
      'Strong mastery in English Grammar, Mathematics & EVS/Science',
      'Interactive Smart Board lessons, Hindi & Gujarati language fluency',
      'Foundational Computer Lab sessions & mental math drills',
      'Show-and-tell, reading clubs, handwriting & Olympiad basics'
    ]
  },
  {
    name: 'Middle Wing',
    grades: 'Class 6 to Class 8',
    age: '11 – 14 Years',
    ratio: '1 : 30 Class Ratio',
    timing: '7:30 AM – 1:30 PM',
    gradient: 'from-[#0B4EA2] to-[#1976D2]',
    highlights: [
      'Inquiry-driven Science (Physics, Chemistry, Biology foundations)',
      'Algebra, Geometry, Social Science & Computer Coding/IT',
      'Science Exhibition projects, debates, quizzes & NTSE/Olympiad prep',
      'Regular unit assessments with live parent portal progress tracking'
    ]
  },
  {
    name: 'Secondary Wing (GSEB SSC)',
    grades: 'Class 9 & Class 10',
    age: '14 – 16 Years',
    ratio: 'Dedicated Board Mentors',
    timing: '7:30 AM – 1:45 PM',
    gradient: 'from-[#0B2E59] to-[#1E3A8A]',
    highlights: [
      'Complete GSEB English Medium syllabus coverage with NCERT/Board clarity',
      'Weekly chapter tests, full-length Prelim exams & paper presentation clinics',
      'Dedicated Science & Computer practical sessions in modern labs',
      'One-on-one doubt resolution and Class 11 stream guidance (Science vs Commerce)'
    ]
  }
];

const SENIOR_STREAMS = [
  {
    title: 'Class 11 & 12 — Science Stream',
    subtitle: 'Group A (PCM) & Group B (PCB) • GSEB HSC English Medium',
    icon: FlaskConical,
    gradient: 'from-[#0B4EA2] to-[#082447]',
    subjects: [
      'Physics (Theory + Practical Lab)',
      'Chemistry (Organic, Inorganic & Analytical Lab)',
      'Mathematics (Group A) / Biology (Group B)',
      'English (First Language) & Computer / Sanskrit'
    ],
    prep: 'Integrated GSEB Board + GUJCET / JEE / NEET conceptual practice sheets & lab records.'
  },
  {
    title: 'Class 11 & 12 — Commerce Stream',
    subtitle: 'Accounts, Finance & Business Leadership • GSEB HSC English Medium',
    icon: Calculator,
    gradient: 'from-[#2E7D32] to-[#1B5E20]',
    subjects: [
      'Elements of Accountancy (Part I & II)',
      'Statistics & Quantitative Techniques',
      'Economics & Organisation of Commerce (B.A.)',
      'English (First Language) & SPCC / Computer Studies'
    ],
    prep: 'Case-study workshops, tally/accounting clarity & Foundation mentoring for CA / CS / BBA / B.Com.'
  }
];

const DAILY_SCHEDULE = [
  { time: '7:30 AM', title: 'Morning Assembly & Prayer', icon: Compass, color: 'text-[#0B4EA2] bg-sky-50' },
  { time: '7:50 AM', title: 'Core Academics & Smart Classes', icon: BookOpen, color: 'text-[#2E7D32] bg-emerald-50' },
  { time: '10:15 AM', title: 'Recess & Healthy Break', icon: Clock, color: 'text-[#B45309] bg-amber-50' },
  { time: '10:45 AM', title: 'Science / Computer Lab Practicals', icon: Monitor, color: 'text-[#0288D1] bg-cyan-50' },
  { time: '12:45 PM', title: 'Sports, Mentoring & Dispersal', icon: Award, color: 'text-[#0B2E59] bg-slate-100' }
];

export default function AcademicsSection({ setActiveTab }) {
  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-12 space-y-14">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="px-3.5 py-1 rounded-full bg-sky-100 text-[#0B4EA2] text-xs font-extrabold uppercase tracking-wider">
          GSEB English Medium Curriculum • Nursery to 12th
        </span>
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#082447]">
          Academic Wings &amp; Senior Streams
        </h1>
        <p className="text-slate-600 text-base sm:text-lg">
          Structured intellectual growth from foundational Nursery–KG years through Primary, Middle, Secondary (Std 9–10), and Higher Secondary (Std 11–12 Science &amp; Commerce).
        </p>
      </div>

      {/* Nursery to Class 10 Wings */}
      <div className="grid md:grid-cols-2 gap-8">
        {WINGS_CURRICULUM.map((w) => (
          <div key={w.name} className="bg-white rounded-3xl shadow-lg border border-slate-100 overflow-hidden flex flex-col">
            <div className={`bg-gradient-to-r ${w.gradient} p-6 text-white`}>
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold">{w.name}</h2>
                  <div className="text-sm font-bold text-sky-100 mt-0.5">{w.grades}</div>
                </div>
                <BookOpen className="w-8 h-8 opacity-85 shrink-0" />
              </div>
              <div className="flex flex-wrap gap-2 mt-3 text-xs font-bold">
                <span className="px-3 py-1 rounded-full bg-white/20">Age: {w.age}</span>
                <span className="px-3 py-1 rounded-full bg-white/20">{w.ratio}</span>
                <span className="px-3 py-1 rounded-full bg-white/20">{w.timing}</span>
              </div>
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
              <ul className="space-y-3">
                {w.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5 text-slate-700 text-sm font-semibold">
                    <CheckCircle2 className="w-5 h-5 text-[#2E7D32] shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              <button
                onClick={() => setActiveTab('contact')}
                className="w-full py-3 rounded-2xl bg-[#F4F9FE] hover:bg-sky-100 text-[#0B2E59] font-bold border border-sky-200 flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>Enquire for {w.name}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Higher Secondary Streams: Class 11 & 12 Science & Commerce */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="px-3.5 py-1 rounded-full bg-emerald-100 text-[#2E7D32] text-xs font-extrabold uppercase tracking-wider">
            Higher Secondary Excellence (GSEB HSC)
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#082447] mt-2">
            Class 11 &amp; 12 — Science &amp; Commerce
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {SENIOR_STREAMS.map((st) => {
            const Icon = st.icon;
            return (
              <div key={st.title} className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden flex flex-col">
                <div className={`bg-gradient-to-r ${st.gradient} p-6 text-white`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center">
                        <Icon className="w-6 h-6 text-[#FDE68A]" />
                      </div>
                      <div>
                        <h3 className="font-display text-2xl font-bold">{st.title}</h3>
                        <p className="text-xs font-semibold text-sky-100">{st.subtitle}</p>
                      </div>
                    </div>
                    <GraduationCap className="w-7 h-7 opacity-80 shrink-0" />
                  </div>
                </div>
                <div className="p-6 space-y-5 flex-1 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div>
                      <div className="text-xs font-extrabold uppercase text-slate-500 mb-2">Core GSEB Subjects</div>
                      <ul className="space-y-2">
                        {st.subjects.map((sub) => (
                          <li key={sub} className="flex items-center gap-2 text-sm font-bold text-[#082447]">
                            <CheckCircle2 className="w-4 h-4 text-[#2E7D32] shrink-0" />
                            <span>{sub}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-[#F4F9FE] border border-sky-100 text-xs font-semibold text-slate-700 leading-relaxed">
                      <strong className="text-[#0B4EA2]">Career &amp; Board Focus:</strong> {st.prep}
                    </div>
                  </div>
                  <button
                    onClick={() => setActiveTab('contact')}
                    className="w-full py-3 rounded-2xl bg-[#0B2E59] hover:bg-[#0B4EA2] text-white font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <span>Apply for {st.title.includes('Science') ? 'Science' : 'Commerce'} Admission</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Daily Routine */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-sky-100">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#082447] text-center mb-8">
          A Typical School Day at RIS
        </h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4">
          {DAILY_SCHEDULE.map((step) => {
            const Icon = step.icon;
            return (
              <div key={step.time} className="rounded-2xl p-4 bg-[#F4F9FE] border border-sky-100 text-center space-y-2">
                <div className={`w-11 h-11 rounded-xl mx-auto flex items-center justify-center ${step.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className="text-xs font-extrabold text-[#2E7D32]">{step.time}</div>
                <div className="font-bold text-sm text-[#082447]">{step.title}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
