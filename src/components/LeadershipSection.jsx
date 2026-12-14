import React from 'react';
import { Award, Users, Mail, Phone, Quote, ShieldCheck, BookOpen, GraduationCap, MonitorPlay } from 'lucide-react';

const PILLARS = [
  {
    icon: ShieldCheck,
    title: 'Disciplined & Safe K–12 Campus',
    desc: '100% CCTV-monitored corridors and classrooms, verified faculty, and structured safety across Nursery to Class 12.',
    color: 'text-[#2E7D32] bg-emerald-50 border-emerald-200'
  },
  {
    icon: MonitorPlay,
    title: 'Smart Learning & GSEB Rigor',
    desc: 'Digital smart classrooms blended with strong foundational concepts and focused GSEB Board & Stream mentoring.',
    color: 'text-[#0B4EA2] bg-sky-50 border-sky-200'
  },
  {
    icon: BookOpen,
    title: 'Transparent Parent Connect',
    desc: 'Live Student Portal for exam marks, progress reports, daily attendance, circulars, and fee receipts.',
    color: 'text-[#0B2E59] bg-slate-100 border-slate-300'
  }
];

function LeadershipCard({ person }) {
  const initials = person.name
    .split(' ')
    .slice(0, 2)
    .map((n) => n[0])
    .join('');

  return (
    <div className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all border border-slate-100 overflow-hidden flex flex-col">
      <div className="relative bg-gradient-to-br from-[#EAF4FD] to-[#F8FBFF] pt-6 px-6 pb-5 border-b border-sky-100">
        <div
          className="h-1.5 w-full absolute top-0 left-0"
          style={{ backgroundColor: person.accent_color || '#0B4EA2' }}
        />

        <div className="flex flex-col items-center text-center">
          <div
            className="w-60 max-w-full h-44 rounded-3xl overflow-hidden shadow-lg border-4 border-white bg-white mb-4 shrink-0"
            style={{ boxShadow: `0 12px 28px -8px ${(person.accent_color || '#0B4EA2')}40` }}
          >
            {person.photo_url ? (
              <img src={person.photo_url} alt={person.name} className="w-full h-full object-cover object-center" />
            ) : (
              <div
                className="w-full h-full flex items-center justify-center text-white font-display text-3xl font-bold"
                style={{ backgroundColor: person.accent_color || '#0B4EA2' }}
              >
                {initials}
              </div>
            )}
          </div>

          <span
            className="px-3.5 py-1 rounded-full text-white text-xs font-extrabold uppercase tracking-wider shadow-sm"
            style={{ backgroundColor: person.accent_color || '#0B4EA2' }}
          >
            {person.role}
          </span>

          <h3 className="font-display text-2xl font-bold text-[#082447] mt-3 leading-snug">
            {person.name}
          </h3>

          {person.qualification && (
            <div className="mt-2 inline-flex items-start gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-sky-200 text-xs font-bold text-slate-700 leading-relaxed">
              <GraduationCap className="w-4 h-4 text-[#2E7D32] shrink-0 mt-0.5" />
              <span>{person.qualification}</span>
            </div>
          )}
        </div>
      </div>

      <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
        <div className="relative bg-[#F4F9FE] rounded-2xl p-4 border border-sky-100">
          <Quote className="w-5 h-5 text-[#0B4EA2]/40 mb-1.5" />
          <p className="text-sm text-slate-700 leading-relaxed font-medium italic">
            {person.bio}
          </p>
        </div>

        {(person.phone || person.email) && (
          <div className="space-y-2 pt-3 border-t border-slate-100 text-xs font-bold text-slate-600">
            {person.phone && (
              <a
                href={`tel:${person.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-2 text-[#0B2E59] hover:text-[#2E7D32] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#2E7D32] shrink-0" />
                <span>{person.phone}</span>
              </a>
            )}
            {person.email && (
              <a
                href={`mailto:${person.email}`}
                className="flex items-center gap-2 text-slate-600 hover:text-[#0B4EA2] transition-colors min-w-0"
              >
                <Mail className="w-4 h-4 text-[#0B4EA2] shrink-0" />
                <span className="break-all">{person.email}</span>
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default function LeadershipSection({ directors = [], academics = [] }) {
  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-12 space-y-14">
      {/* Executive Header Banner */}
      <div className="bg-gradient-to-r from-[#082447] via-[#0B2E59] to-[#2E7D32] rounded-3xl p-8 sm:p-10 text-white shadow-xl text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-white/15 text-[#BAE6FD] text-xs font-extrabold uppercase tracking-wider">
          <Award className="w-4 h-4" />
          <span>Academic Governance &amp; Administration</span>
        </div>
        <h1 className="font-display text-4xl sm:text-5xl font-bold">
          School Leadership &amp; Academic Council
        </h1>
        <p className="text-sky-100 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
          Dedicated educators and academic leaders committed to <strong>Smart Learning &amp; Strong Foundations</strong> from Nursery to Class 12th at Raghuvir International School.
        </p>
      </div>

      {/* School Directors & Principal */}
      {directors.length > 0 && (
        <section className="space-y-7">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-sky-100 text-[#0B4EA2] flex items-center justify-center shadow-sm">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-display text-3xl font-bold text-[#082447]">Principal &amp; School Management</h2>
              <p className="text-sm text-slate-500 font-semibold">Guiding Vision &amp; Institutional Excellence</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            {directors.map((d) => (
              <LeadershipCard key={d.id} person={d} />
            ))}
          </div>
        </section>
      )}

      {/* Academic Council / Coordinators */}
      {academics.length > 0 && (
        <section className="space-y-7">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-[#2E7D32] flex items-center justify-center shadow-sm">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-display text-3xl font-bold text-[#082447]">Academic Coordination Team</h2>
              <p className="text-sm text-slate-500 font-semibold">Curriculum, Smart Classes &amp; Board Mentoring</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            {academics.map((a) => (
              <LeadershipCard key={a.id} person={a} />
            ))}
          </div>
        </section>
      )}

      {/* Educational Pillars */}
      <section className="grid md:grid-cols-3 gap-6">
        {PILLARS.map((p) => {
          const Icon = p.icon;
          return (
            <div key={p.title} className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm space-y-3">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border ${p.color}`}>
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="font-display text-xl font-bold text-[#082447]">{p.title}</h3>
              <p className="text-sm text-slate-600 font-medium leading-relaxed">{p.desc}</p>
            </div>
          );
        })}
      </section>
    </div>
  );
}
