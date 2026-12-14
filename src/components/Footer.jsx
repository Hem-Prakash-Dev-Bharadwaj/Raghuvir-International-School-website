import React from 'react';
import { Award, MapPin, Phone, Mail, ExternalLink } from 'lucide-react';

export default function Footer({ setActiveTab, siteInfo }) {
  const wings = siteInfo?.wings || [];
  const fbUrl = siteInfo?.facebookUrl || 'https://www.facebook.com/profile.php?id=61556843913795';

  return (
    <footer className="bg-[#082447] text-white pt-12 pb-8 px-4 sm:px-6 border-t-4 border-[#2E7D32] no-print">
      <div className="max-w-[1400px] mx-auto grid md:grid-cols-12 gap-8 pb-8 border-b border-white/15">
        <div className="md:col-span-4 min-w-0 space-y-4">
          <div className="flex items-center gap-3">
            <img
              src="./images/ris-emblem.png"
              alt="Raghuvir International School Emblem"
              className="w-12 h-12 rounded-xl object-contain bg-white p-1 border-2 border-[#38BDF8]"
            />
            <div>
              <div className="font-display text-xl font-bold leading-tight">
                Raghuvir International School
              </div>
              <div className="text-xs text-[#86EFAC] font-bold">Smart Learning | Strong Foundations</div>
            </div>
          </div>
          <p className="text-sm text-sky-100/85 leading-relaxed">
            Learning Today, Leading Tomorrow. English Medium GSEB K–12 institution from Nursery to Class 12th (Science &amp; Commerce) in Nikol – Nava Naroda, Ahmedabad.
          </p>
          <div className="flex flex-wrap gap-2">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/10 text-xs font-bold text-[#FDE68A]">
              <Award className="w-4 h-4 shrink-0" />
              <span>GSEB English Medium • Nursery to 12th</span>
            </div>
            <a
              href={fbUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0B4EA2] hover:bg-[#1565C0] text-xs font-bold text-white transition-colors"
            >
              <span>Official Facebook Page</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="md:col-span-3 min-w-0 space-y-2.5">
          <h4 className="font-display text-lg font-bold text-[#BAE6FD]">Quick Links</h4>
          <ul className="space-y-1.5 text-sm font-semibold text-sky-100/85">
            {[
              ['home', 'Home'],
              ['academics', 'Academics (Nursery – 12th)'],
              ['activities', 'Activities & Gallery'],
              ['campus', 'Campus, Labs & Facilities'],
              ['leadership', 'School Leadership'],
              ['contact', 'Admissions & Enquiry'],
              ['student', 'Student Portal'],
              ['admin', 'Admin & Faculty Panel']
            ].map(([id, label]) => (
              <li key={id}>
                <button
                  onClick={() => {
                    setActiveTab(id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#86EFAC] transition-colors cursor-pointer"
                >
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-5 min-w-0 space-y-3">
          <h4 className="font-display text-lg font-bold text-[#BAE6FD]">Academic Wings &amp; Contact</h4>
          <div className="flex flex-wrap gap-1.5">
            {wings.map((w) => (
              <span
                key={w.id}
                className="px-2.5 py-1 rounded-lg bg-white/10 text-xs font-semibold text-sky-50"
              >
                {w.name}
              </span>
            ))}
          </div>
          <div className="pt-2 space-y-2 text-xs text-sky-100/90 font-semibold">
            <div className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-[#86EFAC] shrink-0" />
              <span>+91 87992 39064 / +91 79848 64096</span>
            </div>
            <div className="flex items-center gap-2 min-w-0">
              <Mail className="w-3.5 h-3.5 text-[#86EFAC] shrink-0" />
              <span className="break-all">{siteInfo?.email || 'raghuvirinternationalschool@gmail.com'}</span>
            </div>
            <div className="flex items-start gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#86EFAC] shrink-0 mt-0.5" />
              <span>Nr. Panchvati Park, Gopal Chowk, Thakkarbappa Road, Nikol – Nava Naroda, Ahmedabad – 382350</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-sky-200/75 font-semibold text-center sm:text-left">
        <span>© {new Date().getFullYear()} Raghuvir International School. All Rights Reserved.</span>
        <span>English Medium • Nursery to 12th [ Science &amp; Commerce ] • GSEB Board</span>
      </div>
    </footer>
  );
}
