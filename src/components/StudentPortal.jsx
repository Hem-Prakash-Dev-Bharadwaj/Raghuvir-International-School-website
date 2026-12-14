import React, { useState } from 'react';
import {
  GraduationCap,
  Search,
  Award,
  IndianRupee,
  CheckCircle2,
  AlertCircle,
  Printer,
  LogOut,
  Calendar,
  MapPin,
  User,
  Phone,
  BookOpen,
  RefreshCw,
  Bell
} from 'lucide-react';

export default function StudentPortal() {
  const [uniqueId, setUniqueId] = useState('');
  const [dob, setDob] = useState('');
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const loginWithId = async (idToFetch, dobToVerify = '') => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/student/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ unique_id: idToFetch, dob: dobToVerify })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Login failed');
      setStudent(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    loginWithId(uniqueId, dob);
  };

  const refreshProfile = async () => {
    if (!student) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/student/profile/${encodeURIComponent(student.unique_id)}`);
      const data = await res.json();
      if (res.ok) setStudent(data);
    } finally {
      setLoading(false);
    }
  };

  if (!student) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-14">
        <div className="bg-white rounded-3xl shadow-xl border-2 border-sky-100 overflow-hidden grid md:grid-cols-12">
          <div className="md:col-span-5 bg-gradient-to-br from-[#082447] via-[#0B2E59] to-[#0B4EA2] p-8 text-white flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-white/15 flex items-center justify-center">
                <GraduationCap className="w-8 h-8 text-[#4ADE80]" />
              </div>
              <h1 className="font-display text-3xl font-bold">Student &amp; Parent Portal</h1>
              <p className="text-sm text-sky-100 leading-relaxed">
                Enter your <strong>Unique Student ID</strong> (issued by Raghuvir International School) to view live exam marks, report card, attendance logs, circulars, and fee receipts.
              </p>
            </div>
            <div className="pt-6 border-t border-white/15 text-xs space-y-1.5 text-sky-100">
              <div className="font-bold text-[#86EFAC]">Available for Nursery to Class 12:</div>
              <div>• Live Subject Marks, Grades &amp; Printable Report Card</div>
              <div>• Daily Attendance Percentage &amp; History</div>
              <div>• Fee Summary &amp; Approved Payment Receipts</div>
              <div>• Wing-Specific Exam Notices &amp; Circulars</div>
            </div>
          </div>

          <div className="md:col-span-7 p-8 space-y-6">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#082447]">Access Student Profile</h2>
              <p className="text-xs text-slate-500 font-semibold mt-1">
                Enter your Unique Student ID (Date of Birth is optional for verification)
              </p>
            </div>

            {error && (
              <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-bold flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Unique Student ID *</label>
                <input
                  type="text"
                  required
                  value={uniqueId}
                  onChange={(e) => setUniqueId(e.target.value.toUpperCase())}
                  placeholder="e.g. RIS-2026-001"
                  className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-[#0B4EA2] focus:outline-none font-bold text-[#082447]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Date of Birth (Optional Verification)</label>
                <input
                  type="date"
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-[#0B4EA2] focus:outline-none font-semibold text-slate-700"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#0B4EA2] to-[#2E7D32] text-white font-bold shadow-lg hover:opacity-95 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Search className="w-5 h-5" />
                <span>{loading ? 'Loading Profile...' : 'View Student Profile'}</span>
              </button>
            </form>

            <div className="pt-4 border-t border-slate-100 text-xs font-semibold text-slate-500">
              Contact the School Office (+91 87992 39064 / +91 79848 64096) if you need your Unique Student ID.
            </div>
          </div>
        </div>
      </div>
    );
  }

  const totalMax = student.marks.reduce((sum, m) => sum + Number(m.max_marks || 0), 0);
  const totalObtained = student.marks.reduce((sum, m) => sum + Number(m.obtained_marks || 0), 0);
  const overallPct = totalMax > 0 ? Math.round((totalObtained / totalMax) * 100) : 0;

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 space-y-8 print-container">
      {/* Print-Only Official School Header */}
      <div className="hidden print:flex items-center justify-between border-b-2 border-[#0B2E59] pb-3 mb-4">
        <img src="./images/ris-logo.png" alt="Raghuvir International School" className="h-12 object-contain" />
        <div className="text-right text-xs font-bold text-[#082447]">
          <div>Official Student Academic &amp; Fee Report</div>
          <div className="text-[#2E7D32]">English Medium (GSEB) • Nikol, Nava Naroda, Ahmedabad</div>
        </div>
      </div>

      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 no-print">
        <div className="flex flex-wrap items-center gap-2 text-sm font-bold text-slate-600">
          <span className="px-3 py-1 rounded-full bg-sky-100 text-[#0B4EA2]">Student Profile</span>
          <span>ID: {student.unique_id}</span>
          {student.gr_no && <span className="text-slate-400">• GR No: {student.gr_no}</span>}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={refreshProfile}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 font-bold text-sm hover:bg-slate-50 cursor-pointer"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
          <button
            onClick={() => window.print()}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2E7D32] text-white font-bold text-sm hover:opacity-95 cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Print Report</span>
          </button>
          <button
            onClick={() => setStudent(null)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-50 text-[#0B4EA2] border border-sky-200 font-bold text-sm hover:bg-sky-100 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Switch Student</span>
          </button>
        </div>
      </div>

      {/* Student Profile Header Card */}
      <div className="bg-gradient-to-r from-[#082447] via-[#0B2E59] to-[#0B4EA2] rounded-3xl p-6 sm:p-8 text-white shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-5 min-w-0">
            <div className="w-20 h-20 rounded-3xl bg-white text-[#0B4EA2] flex items-center justify-center font-display text-3xl font-bold shadow-lg shrink-0">
              {student.name
                .split(' ')
                .slice(0, 2)
                .map((n) => n[0])
                .join('')}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span className="px-3 py-0.5 rounded-full bg-[#2E7D32] text-white text-xs font-extrabold">
                  ID: {student.unique_id}
                </span>
                {student.gr_no && (
                  <span className="px-3 py-0.5 rounded-full bg-white/15 text-[#BAE6FD] text-xs font-bold">
                    GR No: {student.gr_no}
                  </span>
                )}
              </div>
              <h1 className="font-display text-3xl sm:text-4xl font-bold">{student.name}</h1>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-sky-100 mt-1 font-semibold">
                <span className="flex items-center gap-1">
                  <BookOpen className="w-4 h-4 text-[#4ADE80]" /> {student.class_name}
                  {student.section ? ` (${student.section})` : ''}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-4 h-4 text-[#4ADE80]" /> {student.wing_name}
                </span>
                {student.roll_no && <span>Roll No: {student.roll_no}</span>}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 shrink-0">
            <div className="bg-white/15 rounded-2xl p-4 text-center backdrop-blur-sm">
              <div className="font-display text-2xl font-bold">{student.attendance_pct}%</div>
              <div className="text-xs font-semibold text-sky-100">Attendance</div>
            </div>
            <div className="bg-white/15 rounded-2xl p-4 text-center backdrop-blur-sm">
              <div className="font-display text-2xl font-bold">{overallPct}%</div>
              <div className="text-xs font-semibold text-sky-100">Overall Score</div>
            </div>
          </div>
        </div>
      </div>

      {/* Personal & Parent Info + Fee Summary */}
      <div className="grid lg:grid-cols-12 gap-6">
        {/* Personal Info */}
        <div className="lg:col-span-5 min-w-0 bg-white rounded-3xl p-6 shadow-md border border-slate-100 space-y-4">
          <h2 className="font-display text-xl font-bold text-[#082447] flex items-center gap-2">
            <User className="w-5 h-5 text-[#0B4EA2]" /> Student &amp; Parent Details
          </h2>
          <div className="space-y-2.5 text-sm">
            <div className="flex justify-between py-1.5 border-b border-slate-100">
              <span className="text-slate-500 font-semibold">Date of Birth</span>
              <span className="font-bold text-slate-800 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-[#0B4EA2]" /> {student.dob}
              </span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-slate-100">
              <span className="text-slate-500 font-semibold">Gender / Blood Group</span>
              <span className="font-bold text-slate-800">
                {student.gender} {student.blood_group ? `• ${student.blood_group}` : ''}
              </span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-slate-100">
              <span className="text-slate-500 font-semibold">Parent / Guardian</span>
              <span className="font-bold text-slate-800">{student.parent_name}</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-slate-100">
              <span className="text-slate-500 font-semibold">Parent Contact</span>
              <span className="font-bold text-slate-800 flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-[#2E7D32]" /> {student.parent_phone}
              </span>
            </div>
            {student.address && (
              <div className="pt-1">
                <span className="text-slate-500 font-semibold block text-xs">Residential Address</span>
                <span className="font-bold text-slate-800">{student.address}</span>
              </div>
            )}
          </div>

          {student.teacher_remarks && (
            <div className="p-4 rounded-2xl bg-sky-50 border border-sky-200">
              <div className="text-xs font-extrabold text-[#0B4EA2] uppercase mb-1">Teacher&apos;s Remarks</div>
              <p className="text-sm text-slate-700 font-semibold italic">&ldquo;{student.teacher_remarks}&rdquo;</p>
            </div>
          )}
        </div>

        {/* Fee Status Card */}
        <div className="lg:col-span-7 min-w-0 bg-white rounded-3xl p-6 shadow-md border border-slate-100 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-xl font-bold text-[#082447] flex items-center gap-2">
              <IndianRupee className="w-5 h-5 text-[#2E7D32]" /> Fee Status &amp; Payment History
            </h2>
            {student.pending_fee === 0 ? (
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-[#2E7D32] text-xs font-extrabold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Fully Paid
              </span>
            ) : (
              <span className="px-3 py-1 rounded-full bg-amber-100 text-[#B45309] text-xs font-extrabold flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" /> Balance Pending
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 min-w-0">
              <div className="text-xs font-bold text-slate-500">Total Annual Fee</div>
              <div className="font-display text-xl sm:text-2xl font-bold text-[#082447] mt-1 break-words">
                ₹{Number(student.total_fee).toLocaleString('en-IN')}
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 min-w-0">
              <div className="text-xs font-bold text-[#2E7D32]">Fees Paid</div>
              <div className="font-display text-xl sm:text-2xl font-bold text-[#2E7D32] mt-1 break-words">
                ₹{Number(student.paid_fee).toLocaleString('en-IN')}
              </div>
            </div>
            <div
              className={`p-4 rounded-2xl border min-w-0 ${
                student.pending_fee > 0 ? 'bg-amber-50 border-amber-200' : 'bg-emerald-50 border-emerald-200'
              }`}
            >
              <div className={`text-xs font-bold ${student.pending_fee > 0 ? 'text-[#B45309]' : 'text-[#2E7D32]'}`}>
                Pending Balance
              </div>
              <div
                className={`font-display text-xl sm:text-2xl font-bold mt-1 break-words ${
                  student.pending_fee > 0 ? 'text-[#B45309]' : 'text-[#2E7D32]'
                }`}
              >
                ₹{Number(student.pending_fee).toLocaleString('en-IN')}
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-extrabold uppercase text-slate-500 mb-2">Approved Payment Receipts</h3>
            {student.fee_payments.length === 0 ? (
              <p className="text-sm text-slate-500 italic">No approved fee receipts recorded yet.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs text-slate-500">
                      <th className="py-2 pr-3">Receipt No</th>
                      <th className="py-2 pr-3">Date</th>
                      <th className="py-2 pr-3">Mode</th>
                      <th className="py-2 pr-3">Remarks</th>
                      <th className="py-2 text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {student.fee_payments.map((p) => (
                      <tr key={p.id} className="border-b border-slate-100">
                        <td className="py-2.5 pr-3 font-bold text-[#0B2E59]">{p.receipt_no}</td>
                        <td className="py-2.5 pr-3 text-slate-600">{p.payment_date}</td>
                        <td className="py-2.5 pr-3">
                          <span className="px-2 py-0.5 rounded-md bg-sky-50 text-[#0B4EA2] text-xs font-bold">
                            {p.payment_mode}
                          </span>
                        </td>
                        <td className="py-2.5 pr-3 text-slate-600">{p.remarks || '-'}</td>
                        <td className="py-2.5 text-right font-bold text-[#2E7D32]">
                          ₹{Number(p.amount).toLocaleString('en-IN')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Academic Marks / Progress Report Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-slate-100 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-2xl font-bold text-[#082447] flex items-center gap-2">
            <Award className="w-6 h-6 text-[#0B4EA2]" /> Academic Marks &amp; Progress Report
          </h2>
          <span className="px-3.5 py-1 rounded-full bg-sky-100 text-[#0B4EA2] text-xs font-extrabold">
            Updated Live by RIS Faculty &amp; Administration
          </span>
        </div>

        {student.marks.length === 0 ? (
          <div className="p-8 text-center bg-slate-50 rounded-2xl text-slate-500 font-semibold">
            Subject marks have not been published yet for the current term.
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 gap-4">
            {student.marks.map((m) => {
              const pct = Math.min(100, Math.round((m.obtained_marks / (m.max_marks || 100)) * 100));
              return (
                <div key={m.id} className="p-4 rounded-2xl bg-[#F4F9FE] border border-sky-100 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-extrabold uppercase text-[#0B4EA2]">{m.term}</span>
                      <h3 className="font-bold text-[#082447]">{m.subject}</h3>
                    </div>
                    <div className="text-right">
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#2E7D32] text-white text-xs font-extrabold">
                        Grade {m.grade}
                      </span>
                      <div className="text-xs font-bold text-slate-600 mt-1">
                        {m.obtained_marks} / {m.max_marks}
                      </div>
                    </div>
                  </div>
                  <div className="w-full h-2.5 bg-sky-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#0B4EA2] to-[#2E7D32] rounded-full"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  {m.remarks && <p className="text-xs text-slate-600 font-semibold">{m.remarks}</p>}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Live Attendance History */}
      {student.recent_attendance && student.recent_attendance.length > 0 && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-slate-100 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-2xl font-bold text-[#082447] flex items-center gap-2">
              <Calendar className="w-6 h-6 text-[#2E7D32]" /> Recent Attendance Record
            </h2>
            <span className="px-3 py-1 rounded-full bg-emerald-100 text-[#2E7D32] text-xs font-extrabold">
              Overall Attendance: {student.attendance_pct}%
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {student.recent_attendance.map((a) => (
              <div
                key={a.attendance_date}
                className={`p-3 rounded-2xl border text-center ${
                  a.status === 'Present'
                    ? 'bg-emerald-50 border-emerald-200 text-[#2E7D32]'
                    : a.status === 'Absent'
                    ? 'bg-red-50 border-red-200 text-red-700'
                    : 'bg-amber-50 border-amber-200 text-[#B45309]'
                }`}
              >
                <div className="text-xs font-bold">{a.attendance_date}</div>
                <div className="font-display text-sm font-bold mt-0.5">{a.status}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Wing-Specific Circulars & Notices */}
      {student.notices && student.notices.length > 0 && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-slate-100 space-y-4 no-print">
          <h2 className="font-display text-2xl font-bold text-[#082447] flex items-center gap-2">
            <Bell className="w-6 h-6 text-[#0B4EA2]" /> Circulars &amp; Announcements
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {student.notices.map((n) => (
              <div key={n.id} className="p-4 rounded-2xl bg-[#F4F9FE] border border-sky-100 space-y-1.5">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#0B2E59] text-white">{n.category}</span>
                  <span className="text-slate-500">{n.notice_date}</span>
                </div>
                <h3 className="font-bold text-[#082447] text-sm">{n.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{n.content}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
