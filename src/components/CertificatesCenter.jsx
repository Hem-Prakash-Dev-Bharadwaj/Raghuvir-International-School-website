import React, { useState } from 'react';
import {
  FileText,
  Award,
  Briefcase,
  GraduationCap,
  FileCheck2,
  Printer,
  Sparkles,
  ScrollText
} from 'lucide-react';

const DOC_TYPES = [
  { id: 'bonafide', label: 'Bonafide Certificate', icon: FileCheck2, color: 'bg-sky-50 text-[#0B4EA2] border-sky-200' },
  { id: 'letterhead', label: 'Official Letterhead', icon: FileText, color: 'bg-slate-100 text-[#082447] border-slate-300' },
  { id: 'experience', label: 'Experience Letter', icon: Briefcase, color: 'bg-blue-50 text-[#1565C0] border-blue-200' },
  { id: 'excellence', label: 'Merit / Excellence', icon: Award, color: 'bg-amber-50 text-[#B45309] border-amber-200' },
  { id: 'promotion', label: 'Promotion Certificate', icon: GraduationCap, color: 'bg-emerald-50 text-[#2E7D32] border-emerald-200' },
  { id: 'tc', label: 'Leaving / LC / TC', icon: ScrollText, color: 'bg-indigo-50 text-[#0B2E59] border-indigo-200' }
];

export default function CertificatesCenter({ students = [], wings = [], classesList = [] }) {
  const [docType, setDocType] = useState('bonafide');
  const [includeSignSeal, setIncludeSignSeal] = useState(true);
  const today = new Date().toISOString().slice(0, 10);

  const [form, setForm] = useState({
    refNo: `RIS/BON/2026/${Math.floor(100 + Math.random() * 900)}`,
    issueDate: today,
    wingName: wings[0]?.name || 'Secondary Wing (GSEB)',
    signatoryName: 'Hem Prakash Dev Bharadwaj',
    signatoryTitle: 'Managing Director',

    // Student fields
    studentName: students[0]?.name || 'Student Full Name',
    parentName: students[0]?.parent_name || 'Parent / Guardian Name',
    uniqueId: students[0]?.unique_id || 'RIS-2026-001',
    grNo: students[0]?.gr_no || 'GR-2026-001',
    className: students[0]?.class_name || 'Class 10',
    dob: students[0]?.dob || '2011-05-15',
    academicYear: '2026–27',
    purpose: 'Passport / Scholarship / Official Verification',
    conduct: 'Good & Disciplined',
    feeStatus: 'All Dues Cleared',

    // Letterhead fields
    letterTo: 'To,\nAll Parents & Guardians / Concerned Authority',
    letterSubject: 'Important Circular — Academic Session 2026–27',
    letterBody:
      'This is to inform all parents and scholars of Raghuvir International School (Nursery to Class 12th Science & Commerce) that regular academic schedules and GSEB preparatory assessments will continue as notified on the Student Portal.\n\nFor any queries, please contact the Campus Administration Office.',

    // Experience letter fields
    staffName: 'Faculty Member Name',
    staffDesignation: 'PGT / TGT Educator',
    joinDate: '2023-06-01',
    leaveDate: today,
    experienceRemarks:
      'During their tenure with Raghuvir International School, they demonstrated dedication, subject mastery, classroom discipline, and sincere professionalism. We wish them great success in all future endeavors.',

    // Excellence / Promotion fields
    achievementTitle: 'First Rank — GSEB Merit & Science Exhibition',
    achievementEvent: 'Annual Academic Honors & Smart School Fest 2026–27',
    promotedTo: 'Class 11 (Science)'
  });

  const handleSelectStudent = (stuId) => {
    const stu = students.find((s) => String(s.id) === String(stuId));
    if (!stu) return;
    setForm((prev) => ({
      ...prev,
      studentName: stu.name,
      parentName: stu.parent_name,
      uniqueId: stu.unique_id,
      grNo: stu.gr_no || prev.grNo,
      className: stu.class_name,
      wingName: stu.wing_name,
      dob: stu.dob,
      feeStatus: stu.pending_fee === 0 ? 'All Dues Cleared' : `Pending ₹${stu.pending_fee}`
    }));
  };

  const handleDocSwitch = (id) => {
    const prefixMap = {
      bonafide: 'BON',
      letterhead: 'LTR',
      experience: 'EXP',
      excellence: 'EXC',
      promotion: 'PRM',
      tc: 'LC'
    };
    setDocType(id);
    setForm((prev) => ({
      ...prev,
      refNo: `RIS/${prefixMap[id]}/2026/${Math.floor(100 + Math.random() * 900)}`
    }));
  };

  const isFestive = docType === 'excellence' || docType === 'promotion';

  return (
    <div className="space-y-6">
      {/* Document Type Selector */}
      <div className="bg-white rounded-3xl p-5 shadow-md border border-slate-100 space-y-4 no-print">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#082447]">
              Official Certificates &amp; School Letterhead Studio
            </h2>
            <p className="text-xs text-slate-500 font-semibold">
              Select document type, auto-fill from registered students, and click Print / Save PDF (A4 ready).
            </p>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#0B4EA2] to-[#2E7D32] text-white font-bold text-sm shadow-lg hover:opacity-95 cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Print / Save PDF</span>
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {DOC_TYPES.map((d) => {
            const Icon = d.icon;
            const active = docType === d.id;
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => handleDocSwitch(d.id)}
                className={`flex flex-col items-center text-center gap-1.5 p-3 rounded-2xl border text-xs font-extrabold transition-all cursor-pointer ${
                  active ? `${d.color} ring-2 ring-[#0B4EA2] shadow-sm scale-[1.02]` : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-sky-50'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{d.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* LEFT FORM */}
        <div className="lg:col-span-5 min-w-0 bg-white rounded-3xl p-6 shadow-md border border-slate-100 space-y-4 no-print">
          <h3 className="font-display text-lg font-bold text-[#082447] border-b border-slate-100 pb-2">
            Document Details
          </h3>

          {docType !== 'letterhead' && docType !== 'experience' && students.length > 0 && (
            <div className="p-3 rounded-2xl bg-sky-50 border border-sky-200 space-y-1.5">
              <label className="block text-[11px] font-extrabold text-[#0B2E59]">
                Quick Auto-Fill from Registered Student
              </label>
              <select
                onChange={(e) => handleSelectStudent(e.target.value)}
                defaultValue=""
                className="w-full px-3 py-2 rounded-xl border border-sky-300 bg-white text-xs font-bold"
              >
                <option value="">-- Select Student (Optional) --</option>
                {students.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.unique_id} — {s.name} ({s.class_name})
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Ref / Certificate No.</label>
              <input
                type="text"
                value={form.refNo}
                onChange={(e) => setForm({ ...form, refNo: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Issue Date</label>
              <input
                type="date"
                value={form.issueDate}
                onChange={(e) => setForm({ ...form, issueDate: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Academic Wing</label>
              <select
                value={form.wingName}
                onChange={(e) => setForm({ ...form, wingName: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold bg-white"
              >
                {wings.map((w) => (
                  <option key={w.id} value={w.name}>
                    {w.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Academic Session</label>
              <input
                type="text"
                value={form.academicYear}
                onChange={(e) => setForm({ ...form, academicYear: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold"
              />
            </div>
          </div>

          {docType === 'letterhead' && (
            <>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Addressed To</label>
                <textarea
                  rows={2}
                  value={form.letterTo}
                  onChange={(e) => setForm({ ...form, letterTo: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Subject</label>
                <input
                  type="text"
                  value={form.letterSubject}
                  onChange={(e) => setForm({ ...form, letterSubject: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Letter Body</label>
                <textarea
                  rows={5}
                  value={form.letterBody}
                  onChange={(e) => setForm({ ...form, letterBody: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold"
                />
              </div>
            </>
          )}

          {docType === 'experience' && (
            <>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Staff / Faculty Full Name</label>
                <input
                  type="text"
                  value={form.staffName}
                  onChange={(e) => setForm({ ...form, staffName: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Designation</label>
                <input
                  type="text"
                  value={form.staffDesignation}
                  onChange={(e) => setForm({ ...form, staffDesignation: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Joining Date</label>
                  <input
                    type="date"
                    value={form.joinDate}
                    onChange={(e) => setForm({ ...form, joinDate: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Relieving Date</label>
                  <input
                    type="date"
                    value={form.leaveDate}
                    onChange={(e) => setForm({ ...form, leaveDate: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Conduct &amp; Performance Remarks</label>
                <textarea
                  rows={3}
                  value={form.experienceRemarks}
                  onChange={(e) => setForm({ ...form, experienceRemarks: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold"
                />
              </div>
            </>
          )}

          {docType !== 'letterhead' && docType !== 'experience' && (
            <>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Student Name</label>
                  <input
                    type="text"
                    value={form.studentName}
                    onChange={(e) => setForm({ ...form, studentName: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Parent / Guardian Name</label>
                  <input
                    type="text"
                    value={form.parentName}
                    onChange={(e) => setForm({ ...form, parentName: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Unique ID</label>
                  <input
                    type="text"
                    value={form.uniqueId}
                    onChange={(e) => setForm({ ...form, uniqueId: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">GR No. (Register No.)</label>
                  <input
                    type="text"
                    value={form.grNo}
                    onChange={(e) => setForm({ ...form, grNo: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Class / Stream</label>
                  <select
                    value={form.className}
                    onChange={(e) => setForm({ ...form, className: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold bg-white"
                  >
                    {(classesList.length > 0
                      ? classesList
                      : ['Nursery', 'Junior KG', 'Senior KG', 'Class 1', 'Class 5', 'Class 8', 'Class 10', 'Class 12 (Science)', 'Class 12 (Commerce)']
                    ).map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Date of Birth</label>
                  <input
                    type="date"
                    value={form.dob}
                    onChange={(e) => setForm({ ...form, dob: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold"
                  />
                </div>
              </div>

              {docType === 'bonafide' && (
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Purpose of Certificate</label>
                  <input
                    type="text"
                    value={form.purpose}
                    onChange={(e) => setForm({ ...form, purpose: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold"
                  />
                </div>
              )}

              {docType === 'excellence' && (
                <>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Award / Achievement Title</label>
                    <input
                      type="text"
                      value={form.achievementTitle}
                      onChange={(e) => setForm({ ...form, achievementTitle: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Event / Competition Name</label>
                    <input
                      type="text"
                      value={form.achievementEvent}
                      onChange={(e) => setForm({ ...form, achievementEvent: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold"
                    />
                  </div>
                </>
              )}

              {docType === 'promotion' && (
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Promoted To</label>
                  <input
                    type="text"
                    value={form.promotedTo}
                    onChange={(e) => setForm({ ...form, promotedTo: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold"
                  />
                </div>
              )}

              {docType === 'tc' && (
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Conduct</label>
                    <input
                      type="text"
                      value={form.conduct}
                      onChange={(e) => setForm({ ...form, conduct: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Fee Clearance</label>
                    <input
                      type="text"
                      value={form.feeStatus}
                      onChange={(e) => setForm({ ...form, feeStatus: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold"
                    />
                  </div>
                </div>
              )}
            </>
          )}

          <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-100">
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Signatory Name</label>
              <input
                type="text"
                value={form.signatoryName}
                onChange={(e) => setForm({ ...form, signatoryName: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Signatory Designation</label>
              <input
                type="text"
                value={form.signatoryTitle}
                onChange={(e) => setForm({ ...form, signatoryTitle: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold"
              />
            </div>
          </div>

          <label className="flex items-center gap-2 pt-2 text-xs font-extrabold text-[#082447] cursor-pointer">
            <input
              type="checkbox"
              checked={includeSignSeal}
              onChange={(e) => setIncludeSignSeal(e.target.checked)}
              className="w-4 h-4 accent-[#0B4EA2]"
            />
            <span>Include Official School Seal on Certificate</span>
          </label>
        </div>

        {/* RIGHT: LIVE A4 PRINTABLE PREVIEW */}
        <div className="lg:col-span-7 min-w-0">
          <div
            className={`print-sheet bg-white rounded-3xl shadow-2xl p-5 sm:p-10 relative overflow-hidden min-h-[780px] flex flex-col justify-between ${
              isFestive
                ? 'border-[6px] border-double border-[#F59E0B] bg-gradient-to-br from-[#F4F9FE] via-white to-[#ECFDF5]'
                : 'border-4 border-[#0B2E59]'
            }`}
          >
            {/* Corner Academic Ribbon Frame */}
            <div className="absolute top-0 left-0 w-full h-2.5 bg-gradient-to-r from-[#082447] via-[#0B4EA2] to-[#2E7D32]" />
            <div className="absolute bottom-0 left-0 w-full h-2.5 bg-gradient-to-r from-[#2E7D32] via-[#0B4EA2] to-[#082447]" />

            {/* Background Watermark */}
            <img
              src="./images/ris-emblem.png"
              alt=""
              className="absolute inset-0 m-auto w-72 h-72 object-contain opacity-[0.06] pointer-events-none select-none"
            />

            {/* LETTERHEAD HEADER */}
            <div className="relative z-10">
              <div className="flex flex-wrap sm:flex-nowrap print:flex-nowrap items-center justify-between gap-4 pb-4 border-b-2 border-[#0B2E59]">
                <div className="space-y-1 min-w-0">
                  <img
                    src="./images/ris-logo.png"
                    alt="Raghuvir International School"
                    className="h-auto max-h-11 sm:max-h-12 w-auto max-w-full object-contain"
                  />
                  <div className="text-[11px] font-bold text-[#2E7D32]">
                    GSEB Affiliated • English Medium • Nursery to 12th [ Science &amp; Commerce ]
                  </div>
                </div>
                <div className="text-left sm:text-right print:text-right text-[10px] font-semibold text-slate-600 leading-relaxed min-w-0">
                  <div className="font-bold text-[#082447]">Nikol – Nava Naroda Campus</div>
                  <div>Nr. Panchvati Park, Gopal Chowk,</div>
                  <div>Thakkarbappa Road, Ahmedabad – 382350</div>
                  <div className="sm:whitespace-nowrap">Ph: +91 87992 39064 / +91 79848 64096</div>
                  <div className="break-all">raghuvirinternationalschool@gmail.com</div>
                </div>
              </div>

              {/* Ref & Date Strip */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-600 py-2.5 border-b border-slate-200">
                <span>
                  Ref No: <strong className="text-[#0B2E59]">{form.refNo}</strong>
                </span>
                <span>
                  Wing: <strong className="text-[#2E7D32]">{form.wingName}</strong>
                </span>
                <span>
                  Date: <strong>{form.issueDate}</strong>
                </span>
              </div>
            </div>

            {/* DOCUMENT BODY */}
            <div className="relative z-10 py-8 flex-1 flex flex-col justify-center space-y-6">
              {docType === 'bonafide' && (
                <>
                  <div className="text-center">
                    <span className="inline-block px-7 py-1.5 rounded-full bg-[#0B2E59] text-white font-display text-xl tracking-wide uppercase">
                      Bonafide Certificate
                    </span>
                  </div>
                  <p className="text-base leading-loose text-slate-700 font-semibold text-justify">
                    This is to certify that Master / Kumari{' '}
                    <strong className="text-[#082447] underline decoration-[#0B4EA2] decoration-2">{form.studentName}</strong>,
                    Son / Daughter of <strong className="text-[#082447]">{form.parentName}</strong>, bearing Unique Student ID{' '}
                    <strong className="text-[#0B4EA2]">{form.uniqueId}</strong> (GR No: <strong>{form.grNo}</strong>), is a bonafide student of{' '}
                    <strong>Raghuvir International School</strong> studying in{' '}
                    <strong className="text-[#2E7D32]">{form.className}</strong> for the Academic Session{' '}
                    <strong>{form.academicYear}</strong>.
                  </p>
                  <p className="text-base leading-loose text-slate-700 font-semibold">
                    As per our General Admission Register, his / her Date of Birth is <strong>{form.dob}</strong>.
                  </p>
                  <p className="text-sm text-slate-600 font-semibold">
                    This certificate is issued upon the request of the parent for the purpose of{' '}
                    <strong>{form.purpose}</strong>. We wish the student every success.
                  </p>
                </>
              )}

              {docType === 'letterhead' && (
                <div className="space-y-5">
                  <div className="whitespace-pre-line text-sm font-bold text-slate-700">{form.letterTo}</div>
                  <div className="text-sm font-extrabold text-[#082447] bg-sky-50 px-4 py-2.5 rounded-xl border border-sky-200">
                    Subject: {form.letterSubject}
                  </div>
                  <div className="whitespace-pre-line text-sm leading-loose text-slate-700 font-semibold">
                    {form.letterBody}
                  </div>
                </div>
              )}

              {docType === 'experience' && (
                <>
                  <div className="text-center">
                    <span className="inline-block px-7 py-1.5 rounded-full bg-[#0B4EA2] text-white font-display text-xl tracking-wide uppercase">
                      Experience Certificate
                    </span>
                  </div>
                  <div className="text-center text-xs font-extrabold uppercase tracking-widest text-slate-500">
                    To Whomsoever It May Concern
                  </div>
                  <p className="text-base leading-loose text-slate-700 font-semibold text-justify">
                    This is to certify that <strong className="text-[#082447]">{form.staffName}</strong> served at{' '}
                    <strong>Raghuvir International School</strong> ({form.wingName}) as{' '}
                    <strong className="text-[#2E7D32]">{form.staffDesignation}</strong> from{' '}
                    <strong>{form.joinDate}</strong> to <strong>{form.leaveDate}</strong>.
                  </p>
                  <p className="text-base leading-loose text-slate-700 font-semibold text-justify">
                    {form.experienceRemarks}
                  </p>
                </>
              )}

              {docType === 'excellence' && (
                <div className="text-center space-y-5">
                  <div className="inline-flex items-center gap-2.5 px-8 py-2.5 rounded-full bg-gradient-to-r from-[#082447] via-[#0B4EA2] to-[#2E7D32] text-white font-display text-2xl shadow-lg border-2 border-[#FBBF24]">
                    <Sparkles className="w-6 h-6 text-[#FDE68A]" />
                    <span>Certificate of Excellence</span>
                    <Sparkles className="w-6 h-6 text-[#FDE68A]" />
                  </div>

                  <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#2E7D32]">
                    ★ Raghuvir International School Merit Award ★
                  </p>

                  <div className="inline-block px-10 py-3 rounded-2xl bg-gradient-to-r from-sky-50 via-white to-emerald-50 border-2 border-[#0B4EA2] shadow-sm">
                    <div className="text-[10px] font-extrabold uppercase tracking-widest text-slate-500 mb-0.5">
                      Proudly Presented To
                    </div>
                    <div className="font-display text-4xl font-bold text-[#082447]">
                      {form.studentName}
                    </div>
                  </div>

                  <p className="text-base leading-relaxed text-slate-700 font-semibold max-w-xl mx-auto">
                    Son / Daughter of <strong className="text-[#082447]">{form.parentName}</strong>, of{' '}
                    <strong className="text-[#0B4EA2]">{form.className}</strong>, for exemplary performance and dedication at{' '}
                    <strong>Raghuvir International School</strong>.
                  </p>

                  <div className="max-w-lg mx-auto rounded-2xl bg-gradient-to-r from-[#082447] to-[#0B4EA2] text-white p-4 shadow-md border-2 border-[#FBBF24] space-y-1">
                    <div className="text-[10px] font-extrabold uppercase tracking-widest text-[#FDE68A]">
                      Awarded For Outstanding Achievement
                    </div>
                    <div className="font-display text-xl font-bold">{form.achievementTitle}</div>
                    <div className="text-xs font-semibold text-sky-100">{form.achievementEvent}</div>
                  </div>
                </div>
              )}

              {docType === 'promotion' && (
                <div className="text-center space-y-5">
                  <div className="inline-flex items-center gap-3 px-8 py-2.5 rounded-full bg-gradient-to-r from-[#2E7D32] via-[#0B4EA2] to-[#082447] text-white font-display text-2xl shadow-lg border-2 border-[#FBBF24]">
                    <GraduationCap className="w-7 h-7 text-[#FDE68A]" />
                    <span>Class Promotion Certificate</span>
                    <Sparkles className="w-6 h-6 text-[#FDE68A]" />
                  </div>

                  <div className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#0B4EA2]">
                    ★ Learning Today, Leading Tomorrow ★
                  </div>

                  <div className="inline-block px-10 py-3 rounded-2xl bg-gradient-to-r from-sky-50 via-white to-emerald-50 border-2 border-[#2E7D32] shadow-sm">
                    <div className="text-[10px] font-extrabold uppercase tracking-widest text-slate-500 mb-0.5">
                      This Certifies That
                    </div>
                    <div className="font-display text-4xl font-bold text-[#082447]">
                      {form.studentName}
                    </div>
                  </div>

                  <p className="text-base leading-relaxed text-slate-700 font-semibold max-w-xl mx-auto">
                    Son / Daughter of <strong className="text-[#082447]">{form.parentName}</strong>, bearing Unique ID{' '}
                    <strong>{form.uniqueId}</strong>, has successfully completed <strong className="text-[#0B4EA2]">{form.className}</strong>{' '}
                    and is promoted to <strong className="text-[#2E7D32]">{form.promotedTo}</strong> for Academic Session{' '}
                    <strong>{form.academicYear}</strong>.
                  </p>

                  <div className="grid grid-cols-3 gap-3 max-w-lg mx-auto text-xs font-bold">
                    <div className="bg-sky-50 border border-sky-200 rounded-xl p-2 text-[#0B4EA2]">
                      <div className="text-[10px] uppercase text-slate-400">Student ID</div>
                      <div>{form.uniqueId}</div>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-2 text-[#082447]">
                      <div className="text-[10px] uppercase text-slate-400">Completed</div>
                      <div>{form.className}</div>
                    </div>
                    <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-2 text-[#2E7D32]">
                      <div className="text-[10px] uppercase text-slate-400">Promoted To</div>
                      <div>{form.promotedTo}</div>
                    </div>
                  </div>
                </div>
              )}

              {docType === 'tc' && (
                <>
                  <div className="text-center">
                    <span className="inline-block px-7 py-1.5 rounded-full bg-[#082447] text-white font-display text-xl tracking-wide uppercase">
                      School Leaving / Transfer Certificate
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-sm bg-slate-50 p-5 rounded-2xl border border-slate-200">
                    <div><span className="text-slate-500 font-semibold">Student Name:</span> <strong>{form.studentName}</strong></div>
                    <div><span className="text-slate-500 font-semibold">Unique ID / GR No:</span> <strong>{form.uniqueId} / {form.grNo}</strong></div>
                    <div><span className="text-slate-500 font-semibold">Parent Name:</span> <strong>{form.parentName}</strong></div>
                    <div><span className="text-slate-500 font-semibold">Date of Birth:</span> <strong>{form.dob}</strong></div>
                    <div><span className="text-slate-500 font-semibold">Last Class Attended:</span> <strong>{form.className}</strong></div>
                    <div><span className="text-slate-500 font-semibold">Academic Wing:</span> <strong>{form.wingName}</strong></div>
                    <div><span className="text-slate-500 font-semibold">Conduct &amp; Behavior:</span> <strong>{form.conduct}</strong></div>
                    <div><span className="text-slate-500 font-semibold">Fee Clearance:</span> <strong>{form.feeStatus}</strong></div>
                  </div>
                  <p className="text-sm text-slate-600 font-semibold">
                    The student has been relieved from Raghuvir International School (GSEB English Medium) in good standing. We wish him / her a bright educational journey ahead.
                  </p>
                </>
              )}
            </div>

            {/* Official Signature & Seal Footer */}
            <div className="relative z-10 pt-6 mt-4 border-t border-slate-200 flex flex-wrap sm:flex-nowrap print:flex-nowrap items-end justify-between gap-4">
              <div className="text-xs font-semibold text-slate-500">
                <div>Place: Nikol, Ahmedabad</div>
                <div>Issued on: {form.issueDate}</div>
              </div>

              {includeSignSeal ? (
                <img
                  src="./images/school-seal.svg"
                  alt="Official School Seal"
                  className="w-24 h-24 sm:w-28 sm:h-28 object-contain -rotate-6 opacity-90 shrink-0"
                />
              ) : (
                <div className="w-24 h-24 rounded-full border-2 border-dashed border-[#0B2E59]/40 flex flex-col items-center justify-center text-[9px] font-extrabold text-[#0B2E59]/60 text-center p-2 shrink-0">
                  <span>OFFICIAL</span>
                  <span>SCHOOL</span>
                  <span>SEAL</span>
                </div>
              )}

              <div className="text-right min-w-0">
                <div className="h-12" />
                <div className="w-52 max-w-full border-b-2 border-slate-400 mb-1.5 ml-auto" />
                <div className="text-xs font-extrabold text-[#082447] leading-snug">
                  <div>{form.signatoryName}</div>
                  <div>{form.signatoryTitle}</div>
                </div>
                <div className="text-[10px] font-bold text-[#2E7D32] mt-0.5">Authorized Signatory • Raghuvir International School</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
