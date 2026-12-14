import React, { useState, useEffect } from 'react';
import {
  Camera,
  Sparkles,
  Trophy,
  Bus,
  Palette,
  FlaskConical,
  Award,
  Calendar,
  MapPin,
  X,
  PartyPopper,
  Mic2
} from 'lucide-react';

const SCHOOL_ACTIVITIES = [
  {
    icon: PartyPopper,
    title: 'Annual Cultural Function',
    desc: 'Stage dances, drama, elocution, music, and annual merit awards for Nursery to Class 12 scholars.',
    color: 'from-[#0B2E59] to-[#0B4EA2]',
    badge: 'Mega Event'
  },
  {
    icon: FlaskConical,
    title: 'Science & Commerce Expo',
    desc: 'Working STEM models, robotics demos, physics/chemistry experiments, and business case exhibits.',
    color: 'from-[#2E7D32] to-[#4CAF50]',
    badge: 'Innovation'
  },
  {
    icon: Trophy,
    title: 'Annual Sports & House Meet',
    desc: 'Inter-house athletics, track relays, cricket, volleyball, chess, and championship trophy ceremonies.',
    color: 'from-[#0288D1] to-[#38BDF8]',
    badge: 'Athletics'
  },
  {
    icon: Bus,
    title: 'Educational Tours & Field Visits',
    desc: 'Guided visits to Science City, botanical gardens, museums, industrial units, and heritage sites.',
    color: 'from-[#1565C0] to-[#1E88E5]',
    badge: 'Experiential'
  },
  {
    icon: Sparkles,
    title: 'Cultural & National Festivals',
    desc: 'Navratri Garba, Diwali, Independence Day, Republic Day, Teachers’ Day & Gujarati cultural heritage.',
    color: 'from-[#1B5E20] to-[#2E7D32]',
    badge: 'Culture'
  },
  {
    icon: Mic2,
    title: 'Debates, Quiz & Olympiads',
    desc: 'English & Gujarati elocution, inter-school quiz, Maths/Science Olympiads, and Stage Speaking.',
    color: 'from-[#082447] to-[#0B4EA2]',
    badge: 'Literary'
  },
  {
    icon: Palette,
    title: 'Art, Craft & Theme Days',
    desc: 'Color days for Nursery–KG, sketching, calligraphy, rangoli, and creative eco-craft workshops.',
    color: 'from-[#0288D1] to-[#2E7D32]',
    badge: 'Creativity'
  },
  {
    icon: Award,
    title: 'Yoga, Discipline & Career Seminars',
    desc: 'International Yoga Day, fitness drills, and expert career counseling for Std 10 & 12 board students.',
    color: 'from-[#0B4EA2] to-[#0288D1]',
    badge: 'Well-Being'
  }
];

const CATEGORIES = [
  'All',
  'Annual Function',
  'Science & Tech Expo',
  'Sports Day',
  'Academic Achievement',
  'Picnic & Tour',
  'Festival Celebration'
];

export default function ActivitiesGallerySection({ wings = [] }) {
  const [items, setItems] = useState([]);
  const [category, setCategory] = useState('All');
  const [wingFilter, setWingFilter] = useState('All');
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    fetch('/api/gallery')
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) setItems(data);
      })
      .catch(console.error);
  }, []);

  const filtered = items.filter((item) => {
    if (category !== 'All' && item.category !== category) return false;
    if (wingFilter !== 'All' && item.wing_name !== wingFilter && item.wing_name !== 'All Wings') return false;
    return true;
  });

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-12 space-y-14">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#082447] via-[#0B4EA2] to-[#2E7D32] rounded-3xl p-8 sm:p-10 text-white shadow-xl text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-white/15 text-[#BAE6FD] text-xs font-extrabold uppercase tracking-wider">
          <Camera className="w-4 h-4" />
          <span>Campus Life &amp; Co-Curriculars</span>
        </div>
        <h1 className="font-display text-4xl sm:text-5xl font-bold">
          Student Activities &amp; Campus Gallery
        </h1>
        <p className="text-sky-100 text-base sm:text-lg max-w-3xl mx-auto">
          From Science Expos and Inter-House Sports Days to Annual Functions, Picnics, and Celebrations across Nursery to Class 12 at <strong>Raghuvir International School</strong>.
        </p>
      </div>

      {/* Co-Curricular Activities */}
      <section className="space-y-7">
        <div className="text-center max-w-2xl mx-auto">
          <span className="px-3.5 py-1 rounded-full bg-sky-100 text-[#0B4EA2] text-xs font-extrabold uppercase tracking-wider">
            Beyond Textbooks
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#082447] mt-2">
            Holistic K–12 Co-Curricular Calendar
          </h2>
          <p className="text-slate-600 mt-1 text-sm sm:text-base">
            Building confidence, leadership, teamwork, and scientific curiosity alongside strong academics.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SCHOOL_ACTIVITIES.map((act) => {
            const Icon = act.icon;
            return (
              <div
                key={act.title}
                className="bg-white rounded-3xl shadow-md hover:shadow-xl transition-all border border-slate-100 overflow-hidden flex flex-col"
              >
                <div className={`bg-gradient-to-r ${act.color} p-4 text-white flex items-center justify-between`}>
                  <span className="px-2.5 py-0.5 rounded-full bg-white/20 text-[11px] font-extrabold">
                    {act.badge}
                  </span>
                  <Icon className="w-6 h-6 opacity-90" />
                </div>
                <div className="p-5 space-y-2 flex-1">
                  <h3 className="font-display text-lg font-bold text-[#082447]">{act.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">{act.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Filterable Photo Gallery */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="px-3 py-1 rounded-full bg-emerald-100 text-[#2E7D32] text-xs font-extrabold uppercase tracking-wider">
              Live Campus Gallery
            </span>
            <h2 className="font-display text-3xl font-bold text-[#082447] mt-1">
              Event &amp; Celebration Highlights
            </h2>
          </div>

          <select
            value={wingFilter}
            onChange={(e) => setWingFilter(e.target.value)}
            className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm font-bold text-[#082447]"
          >
            <option value="All">All Wings (Nursery–12th)</option>
            {wings.map((w) => (
              <option key={w.id} value={w.name}>
                {w.name}
              </option>
            ))}
          </select>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`px-4 py-2 rounded-full text-xs font-extrabold transition-all cursor-pointer border ${
                category === c
                  ? 'bg-[#0B2E59] text-white border-[#0B2E59] shadow-sm'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-sky-50'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 text-slate-500 font-semibold">
            No gallery photos found in this filter yet. School Admin &amp; Faculty can upload photos directly from the Admin Panel.
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item) => (
              <div
                key={item.id}
                onClick={() => setLightbox(item)}
                className="group bg-white rounded-3xl shadow-md hover:shadow-xl transition-all border border-slate-100 overflow-hidden cursor-pointer flex flex-col"
              >
                <div className="relative h-56 overflow-hidden bg-[#F4F9FE]">
                  <img
                    src={item.image_url}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#0B2E59]/90 text-white text-[11px] font-extrabold shadow">
                    {item.category}
                  </span>
                </div>
                <div className="p-5 space-y-2 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#082447] group-hover:text-[#0B4EA2] transition-colors">
                      {item.title}
                    </h3>
                    {item.description && (
                      <p className="text-xs text-slate-600 font-medium mt-1.5 leading-relaxed">
                        {item.description}
                      </p>
                    )}
                  </div>
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-bold text-slate-500">
                    <span className="flex items-center gap-1 text-[#2E7D32]">
                      <MapPin className="w-3.5 h-3.5" /> {item.wing_name}
                    </span>
                    {item.event_date && (
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-[#0B4EA2]" /> {item.event_date}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Lightbox Modal */}
      {lightbox && (
        <div
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl"
          >
            <div className="relative bg-slate-900">
              <img
                src={lightbox.image_url}
                alt={lightbox.title}
                className="w-full max-h-[65vh] object-contain mx-auto"
              />
              <button
                onClick={() => setLightbox(null)}
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white text-[#082447] flex items-center justify-center shadow-lg cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-2">
              <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold">
                <span className="px-3 py-0.5 rounded-full bg-sky-100 text-[#0B4EA2]">{lightbox.category}</span>
                <span className="px-3 py-0.5 rounded-full bg-emerald-100 text-[#2E7D32]">{lightbox.wing_name}</span>
                {lightbox.event_date && <span className="text-slate-500">{lightbox.event_date}</span>}
              </div>
              <h3 className="font-display text-2xl font-bold text-[#082447]">{lightbox.title}</h3>
              {lightbox.description && (
                <p className="text-sm text-slate-600 font-medium">{lightbox.description}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
