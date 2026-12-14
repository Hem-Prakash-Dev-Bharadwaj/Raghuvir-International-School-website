import React from 'react';
import {
  MapPin,
  Phone,
  Clock,
  UserCheck,
  Building2,
  ArrowRight,
  MonitorPlay,
  FlaskConical,
  Cpu,
  BookMarked,
  ShieldCheck,
  Bus,
  Trophy,
  HeartPulse,
  ExternalLink
} from 'lucide-react';

const INFRASTRUCTURE = [
  {
    icon: MonitorPlay,
    title: 'Digital Smart Classrooms',
    desc: 'Interactive audio-visual smart panels with spacious ventilation and ergonomic seating across every wing.',
    color: 'text-[#0B4EA2] bg-sky-50 border-sky-200'
  },
  {
    icon: FlaskConical,
    title: 'Physics, Chemistry & Biology Labs',
    desc: 'Separate GSEB-standard laboratories stocked with modern apparatus, safety stations, and microscopes.',
    color: 'text-[#2E7D32] bg-emerald-50 border-emerald-200'
  },
  {
    icon: Cpu,
    title: 'Computer & Digital Learning Lab',
    desc: '1:1 student workstations with high-speed internet for coding, IT practicals, and digital literacy.',
    color: 'text-[#0288D1] bg-cyan-50 border-cyan-200'
  },
  {
    icon: BookMarked,
    title: 'Central Library & Reading Hall',
    desc: 'Academic reference books, NCERT/GSEB guides, encyclopedias, journals, and quiet study space.',
    color: 'text-[#0B2E59] bg-slate-100 border-slate-300'
  },
  {
    icon: Trophy,
    title: 'Sports Ground & Activity Arena',
    desc: 'Dedicated area for athletics, cricket, volleyball, yoga, indoor chess/carrom, and morning drill.',
    color: 'text-[#B45309] bg-amber-50 border-amber-200'
  },
  {
    icon: ShieldCheck,
    title: '24×7 CCTV Surveillance',
    desc: 'Complete campus monitoring across corridors, staircases, entry gates, and classrooms.',
    color: 'text-[#1B5E20] bg-green-50 border-green-200'
  },
  {
    icon: Bus,
    title: 'Safe Transport Connectivity',
    desc: 'Verified school transport routes covering Nikol, Nava Naroda, Naroda, Krishnanagar, and nearby areas.',
    color: 'text-[#1565C0] bg-blue-50 border-blue-200'
  },
  {
    icon: HeartPulse,
    title: 'RO Purified Water & First-Aid Care',
    desc: 'Hygienic washrooms, RO drinking water stations on every floor, and dedicated medical first-aid room.',
    color: 'text-[#0B4EA2] bg-sky-50 border-sky-200'
  }
];

export default function CampusSection({ wings = [], onEnquireWing, siteInfo }) {
  const address =
    siteInfo?.address || 'Nr. Panchvati Park, Gopal Chowk, Thakkarbappa Road, Nikol – Nava Naroda, Ahmedabad, Gujarat - 382350';

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-12 space-y-14">
      {/* Campus Header Card */}
      <div className="bg-gradient-to-r from-[#082447] via-[#0B2E59] to-[#0B4EA2] rounded-3xl p-6 sm:p-10 text-white shadow-xl grid lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 min-w-0 space-y-4">
          <span className="px-3.5 py-1 rounded-full bg-white/15 text-[#BAE6FD] text-xs font-extrabold uppercase tracking-wider">
            Nikol – Nava Naroda Campus • Ahmedabad
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-bold leading-tight">
            Smart K–12 Campus &amp; Modern Infrastructure
          </h1>
          <p className="text-sky-100 text-sm sm:text-base leading-relaxed">
            Designed as a safe, inspiring academic ecosystem for students from <strong>Nursery to Class 12th (Science &amp; Commerce)</strong> — featuring smart classrooms, dedicated labs, library, and co-curricular spaces.
          </p>
          <div className="space-y-2 text-xs sm:text-sm font-semibold text-sky-50 pt-1">
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#4ADE80] shrink-0 mt-0.5" />
              <span>{address}</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#4ADE80] shrink-0" />
              <span>+91 87992 39064 / +91 79848 64096</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={() => onEnquireWing('Pre-Primary Wing')}
              className="px-5 py-3 rounded-2xl bg-[#2E7D32] hover:bg-[#1B5E20] text-white font-bold text-sm flex items-center gap-2 shadow cursor-pointer"
            >
              <span>Schedule a Campus Tour</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="https://maps.google.com/?q=Raghuvir+International+School+Nikol+Nava+Naroda+Ahmedabad"
              target="_blank"
              rel="noreferrer"
              className="px-5 py-3 rounded-2xl bg-white/15 hover:bg-white/25 text-white font-bold text-sm flex items-center gap-2 border border-white/25"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 min-w-0 space-y-3">
          <div className="relative rounded-2xl overflow-hidden border-2 border-white/30 shadow-lg">
            <img
              src="./images/campus-premises.jpg"
              alt="Raghuvir International School Campus Premises"
              className="w-full h-52 object-cover"
            />
            <div className="absolute bottom-2.5 left-2.5 px-3 py-1 rounded-full bg-[#082447]/85 text-white text-[11px] font-bold backdrop-blur-xs">
              Raghuvir International School Campus
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <img
              src="./images/smart-classroom.jpg"
              alt="Smart Classroom at Raghuvir International School"
              className="w-full h-32 object-cover rounded-2xl border-2 border-white/25 shadow-lg"
            />
            <img
              src="./images/science-lab.jpg"
              alt="Science and Computer Labs at RIS"
              className="w-full h-32 object-cover rounded-2xl border-2 border-white/25 shadow-lg"
            />
          </div>
        </div>
      </div>

      {/* Academic Wings Directory */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="px-3.5 py-1 rounded-full bg-emerald-100 text-[#2E7D32] text-xs font-extrabold uppercase tracking-wider">
            Campus Departments
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#082447] mt-2">
            Our {wings.length} Academic Wings
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-1">
            Each academic wing has specialized faculty, dedicated timetables, and wing coordinators.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {wings.map((w, idx) => (
            <div
              key={w.id}
              className="bg-white rounded-3xl shadow-md hover:shadow-xl transition-all border border-slate-100 overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div
                  className="p-5 text-white flex items-center justify-between"
                  style={{ backgroundColor: w.color || '#0B4EA2' }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center font-display font-bold">
                      {idx + 1}
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold leading-snug">{w.name}</h3>
                      <span className="text-xs font-bold opacity-90">{w.grades_range}</span>
                    </div>
                  </div>
                  <Building2 className="w-6 h-6 opacity-80 shrink-0" />
                </div>

                <div className="p-5 space-y-3 text-sm text-slate-700">
                  <p className="text-xs font-semibold text-slate-600 leading-relaxed">{w.description}</p>
                  <div className="flex items-center gap-2.5 text-xs">
                    <UserCheck className="w-4 h-4 text-[#2E7D32] shrink-0" />
                    <span>
                      <strong>Coordinator:</strong> {w.head_name}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs">
                    <Phone className="w-4 h-4 text-[#0B4EA2] shrink-0" />
                    <span className="font-bold">{w.phone}</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs">
                    <Clock className="w-4 h-4 text-[#B45309] shrink-0" />
                    <span>{w.timings}</span>
                  </div>
                </div>
              </div>

              <div className="px-5 pb-5">
                <button
                  onClick={() => onEnquireWing(w.name)}
                  className="w-full py-2.5 rounded-xl bg-[#F4F9FE] hover:bg-sky-100 text-[#0B2E59] font-bold text-xs border border-sky-200 flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <span>Enquire for {w.name}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Campus Facilities Grid */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="px-3.5 py-1 rounded-full bg-sky-100 text-[#0B4EA2] text-xs font-extrabold uppercase tracking-wider">
            Safety &amp; Smart Infrastructure
          </span>
          <h2 className="font-display text-3xl font-bold text-[#082447] mt-2">
            Campus Facilities &amp; Student Care
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {INFRASTRUCTURE.map((f) => {
            const Icon = f.icon;
            return (
              <div key={f.title} className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100 space-y-3">
                <div className={`w-11 h-11 rounded-2xl flex items-center justify-center border ${f.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-display text-lg font-bold text-[#082447]">{f.title}</h3>
                <p className="text-xs text-slate-600 font-medium leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
