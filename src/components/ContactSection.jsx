import React, { useState, useEffect } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, Award, ExternalLink } from 'lucide-react';

const REASONS = [
  'New Admission Enquiry',
  'Fee Structure & Scholarship',
  'Class 11–12 Science / Commerce Stream',
  'Schedule Campus Visit',
  'Transport & Safety Query',
  'General Query'
];

export default function ContactSection({ wings = [], classesList = [], preselectedWing = '', siteInfo }) {
  const defaultClasses = classesList.length > 0
    ? classesList
    : [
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

  const [form, setForm] = useState({
    parent_name: '',
    student_name: '',
    student_age: '',
    applying_class: 'Nursery',
    stream: 'General',
    wing_name: preselectedWing || (wings[0]?.name || 'Pre-Primary Wing'),
    reason: 'New Admission Enquiry',
    phone: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState({ loading: false, success: '', error: '' });
  const [submittedMailto, setSubmittedMailto] = useState('');

  useEffect(() => {
    if (preselectedWing) {
      setForm((prev) => ({ ...prev, wing_name: preselectedWing }));
    }
  }, [preselectedWing]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: '', error: '' });
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not submit enquiry');

      const subject = encodeURIComponent(`RIS Admission Enquiry (${form.applying_class}) - ${form.student_name}`);
      const body = encodeURIComponent(
        `Parent Name: ${form.parent_name}\nStudent Name: ${form.student_name} (Age: ${form.student_age || 'N/A'})\nApplying Class: ${form.applying_class}\nStream: ${form.stream}\nAcademic Wing: ${form.wing_name}\nReason: ${form.reason}\nPhone: ${form.phone}\nEmail: ${form.email || 'N/A'}\nMessage: ${form.message || '-'}`
      );
      setSubmittedMailto(`mailto:raghuvirinternationalschool@gmail.com?subject=${subject}&body=${body}`);

      setStatus({
        loading: false,
        success: 'Thank you! Your admission enquiry has been saved to our Admissions Office & Admin Panel. Our counselor will reach out shortly.',
        error: ''
      });
      setForm({
        parent_name: '',
        student_name: '',
        student_age: '',
        applying_class: 'Nursery',
        stream: 'General',
        wing_name: preselectedWing || (wings[0]?.name || 'Pre-Primary Wing'),
        reason: 'New Admission Enquiry',
        phone: '',
        email: '',
        message: ''
      });
    } catch (err) {
      setStatus({ loading: false, success: '', error: err.message });
    }
  };

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-12 space-y-12">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="px-3.5 py-1 rounded-full bg-emerald-100 text-[#2E7D32] text-xs font-extrabold uppercase tracking-wider">
          Admissions Open 2026–27
        </span>
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#082447]">
          Admissions &amp; Campus Contact
        </h1>
        <p className="text-slate-600 text-base sm:text-lg">
          Enquire for Nursery to Class 12th (Science &amp; Commerce) — English Medium (GSEB) at our Nikol, Nava Naroda Campus.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-8">
        {/* Left Info Cards */}
        <div className="lg:col-span-5 min-w-0 space-y-5">
          <div className="bg-gradient-to-br from-[#082447] via-[#0B2E59] to-[#0B4EA2] text-white rounded-3xl p-7 shadow-xl space-y-5">
            <h2 className="font-display text-2xl font-bold">Campus Office &amp; Helpline</h2>
            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#4ADE80] shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold">Raghuvir International School</div>
                  <div className="text-sky-100">
                    {siteInfo?.address || 'Nr. Panchvati Park, Gopal Chowk, Thakkarbappa Road, Nikol – Nava Naroda, Ahmedabad, Gujarat - 382350'}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#4ADE80] shrink-0" />
                <div>
                  <div className="font-bold">+91 87992 39064 / +91 79848 64096</div>
                  <div className="text-sky-200 text-xs">Admissions &amp; Parent Helpdesk</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#4ADE80] shrink-0" />
                <a href="mailto:raghuvirinternationalschool@gmail.com" className="hover:text-[#BAE6FD] underline break-all">
                  raghuvirinternationalschool@gmail.com
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#4ADE80] shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold">School &amp; Office Hours: 7:30 AM – 2:00 PM</div>
                  <div className="text-sky-200 text-xs">Pre-Primary Wing: 8:30 AM – 12:30 PM (Mon – Sat)</div>
                </div>
              </div>
              <div className="flex items-center gap-3 pt-2 border-t border-white/15">
                <Award className="w-5 h-5 text-[#FDE68A] shrink-0" />
                <div className="text-xs font-bold">
                  GSEB Affiliated • English Medium • Nursery to 12th [ Science &amp; Commerce ]
                </div>
              </div>
            </div>

            <a
              href={siteInfo?.facebookUrl || 'https://www.facebook.com/profile.php?id=61556843913795'}
              target="_blank"
              rel="noreferrer"
              className="w-full py-2.5 px-4 rounded-xl bg-white/15 hover:bg-white/25 border border-white/20 text-xs font-bold flex items-center justify-center gap-2 transition-colors"
            >
              <span>Visit Official Facebook Page</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-sky-100 shadow-sm space-y-3">
            <h3 className="font-display text-xl font-bold text-[#082447]">Admission Documents Required</h3>
            <ul className="space-y-2 text-sm text-slate-600 font-semibold">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#2E7D32] shrink-0" /> Student&apos;s Birth Certificate (Copy)
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#2E7D32] shrink-0" /> 3 Passport Size Photos (Student &amp; Parents)
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#2E7D32] shrink-0" /> Aadhar Card Copy (Student &amp; Parent)
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#2E7D32] shrink-0" /> Original School Leaving Certificate (LC/TC) &amp; Previous Report Card (Class 1–12)
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-3xl overflow-hidden border border-sky-100 shadow-sm">
            <img
              src="./images/campus-premises.jpg"
              alt="Raghuvir International School Campus Building"
              className="w-full h-44 object-cover"
            />
            <div className="p-4 flex items-center justify-between gap-2">
              <div>
                <div className="font-display font-bold text-sm text-[#082447]">Main School Campus</div>
                <div className="text-xs text-slate-500 font-semibold">Nikol – Nava Naroda, Ahmedabad</div>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-[#2E7D32] text-[11px] font-extrabold">
                Visits Open
              </span>
            </div>
          </div>
        </div>

        {/* Right Form */}
        <div className="lg:col-span-7 min-w-0 bg-white rounded-3xl p-6 sm:p-8 shadow-lg border border-slate-100">
          <h2 className="font-display text-2xl font-bold text-[#082447] mb-6">Online Admission / Enquiry Form</h2>

          {status.success && (
            <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-[#2E7D32] font-bold text-sm space-y-2">
              <div>{status.success}</div>
              {submittedMailto && (
                <a
                  href={submittedMailto}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#0B2E59] text-white text-xs font-bold hover:opacity-90"
                >
                  <Mail className="w-3.5 h-3.5" /> Also Send Copy via Email App
                </a>
              )}
            </div>
          )}
          {status.error && (
            <div className="mb-6 p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 font-bold text-sm">
              {status.error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Parent / Guardian Name *</label>
              <input
                type="text"
                required
                value={form.parent_name}
                onChange={(e) => setForm({ ...form, parent_name: e.target.value })}
                placeholder="e.g. Rajeshbhai Patel"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#0B4EA2] focus:outline-none text-sm font-semibold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Student Full Name *</label>
              <input
                type="text"
                required
                value={form.student_name}
                onChange={(e) => setForm({ ...form, student_name: e.target.value })}
                placeholder="e.g. Aarav Patel"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#0B4EA2] focus:outline-none text-sm font-semibold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Phone / WhatsApp Number *</label>
              <input
                type="tel"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+91 98XXXXXXXX"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#0B4EA2] focus:outline-none text-sm font-semibold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Parent Email</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="parent@email.com"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#0B4EA2] focus:outline-none text-sm font-semibold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Class Applying For *</label>
              <select
                value={form.applying_class}
                onChange={(e) => setForm({ ...form, applying_class: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#0B4EA2] focus:outline-none text-sm font-semibold bg-white"
              >
                {defaultClasses.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Academic Wing</label>
              <select
                value={form.wing_name}
                onChange={(e) => setForm({ ...form, wing_name: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#0B4EA2] focus:outline-none text-sm font-semibold bg-white"
              >
                {wings.map((w) => (
                  <option key={w.id} value={w.name}>
                    {w.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Stream (If Class 11–12)</label>
              <select
                value={form.stream}
                onChange={(e) => setForm({ ...form, stream: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#0B4EA2] focus:outline-none text-sm font-semibold bg-white"
              >
                <option value="General">General (Nursery to Class 10)</option>
                <option value="Science (Group A - PCM)">Science (Group A - Maths)</option>
                <option value="Science (Group B - PCB)">Science (Group B - Biology)</option>
                <option value="Commerce">Commerce (Accounts, Stat, Eco, B.A.)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Enquiry Purpose</label>
              <select
                value={form.reason}
                onChange={(e) => setForm({ ...form, reason: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#0B4EA2] focus:outline-none text-sm font-semibold bg-white"
              >
                {REASONS.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-600 mb-1">Student Age / Previous School &amp; Message</label>
              <textarea
                rows={3}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Share previous school name, preferred call back time, or transport query..."
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#0B4EA2] focus:outline-none text-sm font-semibold"
              />
            </div>

            <div className="sm:col-span-2 pt-2">
              <button
                type="submit"
                disabled={status.loading}
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#0B4EA2] to-[#2E7D32] text-white font-bold shadow-lg hover:opacity-95 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-5 h-5" />
                <span>{status.loading ? 'Submitting Enquiry...' : 'Submit Admission Enquiry'}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
