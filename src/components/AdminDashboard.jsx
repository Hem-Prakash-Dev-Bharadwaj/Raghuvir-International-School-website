import React, { useState, useEffect, useCallback } from 'react';
import {
  ShieldCheck,
  Users,
  IndianRupee,
  Award,
  Plus,
  Trash2,
  Search,
  LogOut,
  CheckCircle2,
  Building2,
  Mail,
  UserPlus,
  BookOpen,
  CalendarCheck,
  KeyRound,
  UserCheck,
  UserX,
  Camera,
  FileText,
  Download,
  Bell,
  Edit3
} from 'lucide-react';
import CertificatesCenter from './CertificatesCenter';

const DEFAULT_CLASSES = [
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

const TERMS = ['Unit Test 1', 'Term 1 (Half-Yearly)', 'Unit Test 2', 'Annual / Prelim'];

function getSuggestedSubjects(className = '') {
  if (['Nursery', 'Junior KG', 'Senior KG'].includes(className)) {
    return ['English Phonics', 'Number Magic', 'Rhymes & Storytelling', 'EVS & Picture Talk', 'Art & Craft'];
  }
  if (className.includes('Science')) {
    return ['Physics', 'Chemistry', 'Mathematics', 'Biology', 'English', 'Computer Science'];
  }
  if (className.includes('Commerce')) {
    return ['Accountancy', 'Statistics', 'Economics', 'Organisation of Commerce (B.A.)', 'English', 'SPCC / Computer'];
  }
  if (['Class 9', 'Class 10'].includes(className)) {
    return ['English', 'Mathematics', 'Science & Technology', 'Social Science', 'Gujarati', 'Hindi / Sanskrit', 'Computer'];
  }
  return ['English', 'Mathematics', 'Science / EVS', 'Social Studies', 'Hindi', 'Gujarati', 'Computer'];
}

export default function AdminDashboard({ wings = [], classesList = [], siteInfo, onSiteDataChanged }) {
  const CLASSES = classesList.length > 0 ? classesList : DEFAULT_CLASSES;

  const [token, setToken] = useState(() => sessionStorage.getItem('ris_admin_token') || '');
  const [session, setSession] = useState(() => {
    try {
      return JSON.parse(sessionStorage.getItem('ris_admin_session') || 'null');
    } catch {
      return null;
    }
  });

  const [loginMode, setLoginMode] = useState('principal'); // 'principal' | 'staff'
  const [password, setPassword] = useState('');
  const [staffUser, setStaffUser] = useState('');
  const [staffPin, setStaffPin] = useState('');
  const [loginError, setLoginError] = useState('');

  const [subTab, setSubTab] = useState('students');
  const [dashboard, setDashboard] = useState(null);
  const [students, setStudents] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [staffList, setStaffList] = useState([]);
  const [feeAlerts, setFeeAlerts] = useState([]);
  const [galleryItems, setGalleryItems] = useState([]);
  const [noticesList, setNoticesList] = useState([]);

  const [galleryForm, setGalleryForm] = useState({
    title: '',
    category: 'Annual Function',
    wing_name: 'All Wings',
    event_date: new Date().toISOString().slice(0, 10),
    description: '',
    image_base64: ''
  });

  const [noticeForm, setNoticeForm] = useState({
    title: '',
    category: 'Circular',
    target_wing: 'All Students',
    notice_date: new Date().toISOString().slice(0, 10),
    content: '',
    is_pinned: true
  });

  // Attendance state
  const [attDate, setAttDate] = useState(new Date().toISOString().slice(0, 10));
  const [attMonth, setAttMonth] = useState(new Date().toISOString().slice(0, 7));
  const [attWing, setAttWing] = useState('ALL');
  const [attClass, setAttClass] = useState('ALL');
  const [attRows, setAttRows] = useState([]);

  const [search, setSearch] = useState('');
  const [feeFilter, setFeeFilter] = useState('all');
  const [wingFilter, setWingFilter] = useState('ALL');
  const [classFilter, setClassFilter] = useState('ALL');
  const [feeWingFilter, setFeeWingFilter] = useState('ALL');
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [showAddStudent, setShowAddStudent] = useState(false);
  const [showBulkImport, setShowBulkImport] = useState(false);
  const [csvText, setCsvText] = useState('');
  const [toast, setToast] = useState('');

  const [newStudent, setNewStudent] = useState({
    gr_no: '',
    name: '',
    dob: '2014-06-15',
    gender: 'Male',
    class_name: 'Class 1',
    section: 'A',
    wing_name: wings[0]?.name || 'Primary Wing',
    roll_no: '',
    parent_name: '',
    parent_phone: '',
    parent_email: '',
    address: '',
    blood_group: 'B+',
    attendance_pct: 95,
    total_fee: 32000,
    paid_fee: 0,
    fee_discount: 0,
    teacher_remarks: '',
    admin_notes: ''
  });

  const [markForm, setMarkForm] = useState({
    term: 'Term 1 (Half-Yearly)',
    subject: 'Mathematics',
    max_marks: 100,
    obtained_marks: 90,
    remarks: ''
  });

  const [feeForm, setFeeForm] = useState({
    amount: '',
    payment_date: new Date().toISOString().slice(0, 10),
    payment_mode: 'UPI',
    remarks: ''
  });

  const [newStaff, setNewStaff] = useState({
    name: '',
    role: 'Wing Coordinator',
    wing_name: wings[0]?.name || 'Primary Wing',
    username: '',
    password: '',
    phone: '',
    can_register_students: true,
    can_take_attendance: true,
    can_enter_marks: true,
    can_manage_fees: true
  });

  const [newLeader, setNewLeader] = useState({
    category: 'director',
    name: '',
    role: '',
    qualification: '',
    bio: '',
    phone: '',
    email: 'raghuvirinternationalschool@gmail.com',
    accent_color: '#0B4EA2'
  });

  const [editWing, setEditWing] = useState(null);

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3500);
  };

  const fetchAdminData = useCallback(async () => {
    if (!token) return;
    try {
      const headers = { 'x-admin-token': token };
      const meRes = await fetch('/api/admin/me', { headers });
      if (meRes.status === 401 || meRes.status === 403) {
        sessionStorage.removeItem('ris_admin_token');
        sessionStorage.removeItem('ris_admin_session');
        setToken('');
        setSession(null);
        return;
      }
      const meData = await meRes.json();
      setSession(meData.session);
      sessionStorage.setItem('ris_admin_session', JSON.stringify(meData.session));

      const [dashRes, stuRes, enqRes, noticesRes] = await Promise.all([
        fetch('/api/admin/dashboard', { headers }),
        fetch('/api/admin/students', { headers }),
        fetch('/api/admin/enquiries', { headers }),
        fetch('/api/notices')
      ]);

      const [dashData, stuData, enqData, notData] = await Promise.all([
        dashRes.json(),
        stuRes.json(),
        enqRes.json(),
        noticesRes.json()
      ]);

      setDashboard(dashData);
      setStudents(Array.isArray(stuData) ? stuData : []);
      setEnquiries(Array.isArray(enqData) ? enqData : []);
      setNoticesList(Array.isArray(notData) ? notData : []);

      if (selectedStudent && Array.isArray(stuData)) {
        const updatedSel = stuData.find((s) => s.id === selectedStudent.id);
        if (updatedSel) setSelectedStudent(updatedSel);
      }

      const alertsRes = await fetch('/api/admin/fee-alerts', { headers });
      if (alertsRes.ok) setFeeAlerts(await alertsRes.json());

      const galRes = await fetch('/api/gallery');
      if (galRes.ok) setGalleryItems(await galRes.json());

      if (
        meData.session.role === 'principal' ||
        meData.session.role === 'Vice Principal' ||
        meData.session.role === 'Wing Coordinator'
      ) {
        const staffRes = await fetch('/api/admin/staff', { headers });
        if (staffRes.ok) setStaffList(await staffRes.json());
      }
    } catch (err) {
      console.error(err);
    }
  }, [token, selectedStudent]);

  const fetchAttendance = useCallback(async () => {
    if (!token) return;
    const headers = { 'x-admin-token': token };
    const res = await fetch(
      `/api/admin/attendance?date=${encodeURIComponent(attDate)}&wing=${encodeURIComponent(attWing)}&class_name=${encodeURIComponent(attClass)}`,
      { headers }
    );
    if (res.ok) {
      const data = await res.json();
      setAttRows(data.rows || []);
    }
  }, [token, attDate, attWing, attClass]);

  useEffect(() => {
    if (token) fetchAdminData();
  }, [token]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (token && subTab === 'attendance') {
      fetchAttendance();
    }
  }, [token, subTab, attDate, attWing, attClass, fetchAttendance]);

  const performLogin = async (payload) => {
    setLoginError('');
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Login failed');
      sessionStorage.setItem('ris_admin_token', data.token);
      sessionStorage.setItem('ris_admin_session', JSON.stringify(data.session));
      setToken(data.token);
      setSession(data.session);
      setPassword('');
      setStaffPin('');
    } catch (err) {
      setLoginError(err.message);
    }
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (loginMode === 'principal') {
      performLogin({ mode: 'principal', password });
    } else {
      performLogin({ mode: 'staff', username: staffUser, password: staffPin });
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('ris_admin_token');
    sessionStorage.removeItem('ris_admin_session');
    setToken('');
    setSession(null);
  };

  const handleCreateStudent = async (e) => {
    e.preventDefault();
    const res = await fetch('/api/admin/students', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-admin-token': token },
      body: JSON.stringify(newStudent)
    });
    const data = await res.json();
    if (!res.ok) {
      alert(data.error || 'Error creating student');
      return;
    }
    notify(`Student registered! Unique ID: ${data.unique_id}`);
    setShowAddStudent(false);
    setNewStudent({
      gr_no: '',
      name: '',
      dob: '2014-06-15',
      gender: 'Male',
      class_name: 'Class 1',
      section: 'A',
      wing_name: session?.role === 'principal' ? wings[0]?.name || 'Primary Wing' : session?.wing_name,
      roll_no: '',
      parent_name: '',
      parent_phone: '',
      parent_email: '',
      address: '',
      blood_group: 'B+',
      attendance_pct: 95,
      total_fee: 32000,
      paid_fee: 0,
      fee_discount: 0,
      teacher_remarks: '',
      admin_notes: ''
    });
    fetchAdminData();
  };

  const handleDeleteStudent = async (id) => {
    if (!confirm('Are you sure you want to delete this student record?')) return;
    const res = await fetch(`/api/admin/students/${id}`, {
      method: 'DELETE',
      headers: { 'x-admin-token': token }
    });
    if (!res.ok) {
      const d = await res.json();
      alert(d.error || 'Cannot delete');
      return;
    }
    if (selectedStudent?.id === id) setSelectedStudent(null);
    notify('Student deleted');
    fetchAdminData();
  };

  const handleSaveStudentNotes = async (e) => {
    e.preventDefault();
    if (!selectedStudent) return;
    await fetch(`/api/admin/students/${selectedStudent.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', 'x-admin-token': token },
      body: JSON.stringify({
        gr_no: selectedStudent.gr_no,
        name: selectedStudent.name,
        dob: selectedStudent.dob,
        roll_no: selectedStudent.roll_no,
        section: selectedStudent.section,
        parent_name: selectedStudent.parent_name,
        parent_phone: selectedStudent.parent_phone,
        gender: selectedStudent.gender,
        address: selectedStudent.address,
        attendance_pct: selectedStudent.attendance_pct,
        total_fee: selectedStudent.total_fee,
        fee_discount: selectedStudent.fee_discount || 0,
        teacher_remarks: selectedStudent.teacher_remarks,
        admin_notes: selectedStudent.admin_notes,
        class_name: selectedStudent.class_name,
        wing_name: selectedStudent.wing_name
      })
    });
    notify('Student profile updated');
    fetchAdminData();
  };

  const handleAddMark = async (e) => {
    e.preventDefault();
    if (!selectedStudent) return;
    const res = await fetch(`/api/admin/students/${selectedStudent.id}/marks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-admin-token': token },
      body: JSON.stringify(markForm)
    });
    const data = await res.json();
    if (res.ok) {
      notify(`Marks saved for ${selectedStudent.name}! Visible in Student Portal.`);
      fetchAdminData();
    } else {
      alert(data.error || 'Failed');
    }
  };

  const handleDeleteMark = async (markId) => {
    await fetch(`/api/admin/marks/${markId}`, {
      method: 'DELETE',
      headers: { 'x-admin-token': token }
    });
    notify('Mark deleted');
    fetchAdminData();
  };

  const handleRecordFee = async (e) => {
    e.preventDefault();
    if (!selectedStudent) return;
    const res = await fetch(`/api/admin/students/${selectedStudent.id}/fees`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-admin-token': token },
      body: JSON.stringify(feeForm)
    });
    const data = await res.json();
    if (res.ok) {
      notify(data.message || `Fee recorded! Receipt: ${data.receipt_no}`);
      setFeeForm({ ...feeForm, amount: '', remarks: '' });
      fetchAdminData();
    } else {
      alert(data.error);
    }
  };

  const handleApproveFee = async (paymentId, action) => {
    const res = await fetch(`/api/admin/fees/${paymentId}/approve`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', 'x-admin-token': token },
      body: JSON.stringify({ action })
    });
    const data = await res.json();
    if (res.ok) {
      notify(data.message);
      fetchAdminData();
    } else {
      alert(data.error || 'Failed');
    }
  };

  const handleBulkImport = async (e) => {
    e.preventDefault();
    const lines = csvText
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length === 0) return;
    const rows = [];
    for (let i = 0; i < lines.length; i++) {
      const cols = lines[i].split(',').map((c) => c.trim());
      if (i === 0 && cols[0].toLowerCase().includes('name')) continue;
      if (cols.length < 4) continue;
      rows.push({
        name: cols[0],
        dob: cols[1] || '2014-01-01',
        class_name: cols[2] || 'Class 1',
        section: cols[3] || 'A',
        parent_name: cols[4] || 'Parent',
        parent_phone: cols[5] || '',
        total_fee: Number(cols[6] || 32000),
        paid_fee: Number(cols[7] || 0)
      });
    }
    const res = await fetch('/api/admin/students/bulk-import', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-admin-token': token },
      body: JSON.stringify({ rows })
    });
    const data = await res.json();
    if (res.ok) {
      notify(data.message);
      setCsvText('');
      setShowBulkImport(false);
      fetchAdminData();
    } else {
      alert(data.error || 'Import failed');
    }
  };

  const handleSaveAttendance = async () => {
    const res = await fetch('/api/admin/attendance', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-admin-token': token },
      body: JSON.stringify({
        date: attDate,
        records: attRows.map((r) => ({ student_id: r.id, status: r.status }))
      })
    });
    const data = await res.json();
    if (res.ok) {
      notify(`Attendance saved for ${attDate}! Live on Student Portal.`);
      fetchAdminData();
      fetchAttendance();
    } else {
      alert(data.error || 'Error saving attendance');
    }
  };

  const handleDownloadAttendanceExcel = async () => {
    try {
      const res = await fetch(
        `/api/admin/attendance/export?month=${encodeURIComponent(attMonth)}&wing=${encodeURIComponent(attWing)}&class_name=${encodeURIComponent(attClass)}`,
        { headers: { 'x-admin-token': token } }
      );
      if (!res.ok) throw new Error('Could not export Excel');
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `RIS_Attendance_${attMonth}.xlsx`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
      notify(`Downloaded Attendance Register for ${attMonth}!`);
    } catch (err) {
      alert(err.message);
    }
  };

  const handleAddStaff = async (e) => {
    e.preventDefault();
    const res = await fetch('/api/admin/staff', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-admin-token': token },
      body: JSON.stringify(newStaff)
    });
    const data = await res.json();
    if (!res.ok) {
      alert(data.error || 'Could not add staff');
      return;
    }
    notify(`Authorized ${newStaff.name} (${newStaff.role})!`);
    setNewStaff({
      name: '',
      role: session?.role === 'principal' ? 'Wing Coordinator' : 'Teacher',
      wing_name: session?.role === 'principal' ? wings[0]?.name || 'Primary Wing' : session?.wing_name,
      username: '',
      password: '',
      phone: '',
      can_register_students: true,
      can_take_attendance: true,
      can_enter_marks: true,
      can_manage_fees: session?.role === 'principal'
    });
    fetchAdminData();
  };

  const handleToggleStaffAuth = async (st) => {
    const nextAuth = st.is_authorized === 1 ? 0 : 1;
    const res = await fetch(`/api/admin/staff/${st.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', 'x-admin-token': token },
      body: JSON.stringify({ is_authorized: nextAuth })
    });
    if (res.ok) {
      notify(`${st.name} is now ${nextAuth ? 'ALLOWED' : 'REVOKED'}`);
      fetchAdminData();
    }
  };

  const handleDeleteStaff = async (id) => {
    if (!confirm('Remove this staff account?')) return;
    await fetch(`/api/admin/staff/${id}`, {
      method: 'DELETE',
      headers: { 'x-admin-token': token }
    });
    notify('Staff removed');
    fetchAdminData();
  };

  const handleAddLeadership = async (e) => {
    e.preventDefault();
    const res = await fetch('/api/admin/leadership', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-admin-token': token },
      body: JSON.stringify(newLeader)
    });
    if (res.ok) {
      notify('Leadership profile added!');
      setNewLeader({
        category: 'director',
        name: '',
        role: '',
        qualification: '',
        bio: '',
        phone: '',
        email: 'raghuvirinternationalschool@gmail.com',
        accent_color: '#0B4EA2'
      });
      if (onSiteDataChanged) onSiteDataChanged();
    }
  };

  const handleDeleteLeadership = async (id) => {
    if (!confirm('Delete this Leadership profile?')) return;
    await fetch(`/api/admin/leadership/${id}`, {
      method: 'DELETE',
      headers: { 'x-admin-token': token }
    });
    notify('Profile removed');
    if (onSiteDataChanged) onSiteDataChanged();
  };

  const handleUpdateEnquiryStatus = async (id, status) => {
    await fetch(`/api/admin/enquiries/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', 'x-admin-token': token },
      body: JSON.stringify({ status })
    });
    notify('Enquiry status updated');
    fetchAdminData();
  };

  const handleSaveWing = async (e) => {
    e.preventDefault();
    if (!editWing) return;
    await fetch(`/api/admin/wings/${editWing.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', 'x-admin-token': token },
      body: JSON.stringify(editWing)
    });
    notify(`${editWing.name} updated`);
    setEditWing(null);
    if (onSiteDataChanged) onSiteDataChanged();
  };

  const handleGalleryFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setGalleryForm((prev) => ({ ...prev, image_base64: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleUploadGallery = async (e) => {
    e.preventDefault();
    if (!galleryForm.image_base64) {
      alert('Please select a photo file first.');
      return;
    }
    const res = await fetch('/api/admin/gallery', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-admin-token': token },
      body: JSON.stringify(galleryForm)
    });
    const data = await res.json();
    if (res.ok) {
      notify(data.message);
      setGalleryForm({
        title: '',
        category: 'Annual Function',
        wing_name: session?.role === 'principal' ? 'All Wings' : session?.wing_name,
        event_date: new Date().toISOString().slice(0, 10),
        description: '',
        image_base64: ''
      });
      fetchAdminData();
    } else {
      alert(data.error || 'Upload failed');
    }
  };

  const handleDeleteGallery = async (id) => {
    if (!confirm('Remove this photo from the gallery?')) return;
    const res = await fetch(`/api/admin/gallery/${id}`, {
      method: 'DELETE',
      headers: { 'x-admin-token': token }
    });
    if (res.ok) {
      notify('Photo removed');
      fetchAdminData();
    }
  };

  const handleCreateNotice = async (e) => {
    e.preventDefault();
    const res = await fetch('/api/admin/notices', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-admin-token': token },
      body: JSON.stringify(noticeForm)
    });
    const data = await res.json();
    if (res.ok) {
      notify(data.message);
      setNoticeForm({
        title: '',
        category: 'Circular',
        target_wing: 'All Students',
        notice_date: new Date().toISOString().slice(0, 10),
        content: '',
        is_pinned: true
      });
      fetchAdminData();
      if (onSiteDataChanged) onSiteDataChanged();
    } else {
      alert(data.error || 'Failed to publish notice');
    }
  };

  const handleDeleteNotice = async (id) => {
    await fetch(`/api/admin/notices/${id}`, {
      method: 'DELETE',
      headers: { 'x-admin-token': token }
    });
    notify('Notice removed');
    fetchAdminData();
    if (onSiteDataChanged) onSiteDataChanged();
  };

  // ==================== LOGIN SCREEN ====================
  if (!token) {
    return (
      <div className="max-w-lg mx-auto px-4 py-14">
        <div className="bg-white rounded-3xl shadow-xl border-2 border-sky-100 p-8 space-y-6 text-center">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#0B2E59] to-[#2E7D32] text-white mx-auto flex items-center justify-center shadow-lg">
            <ShieldCheck className="w-9 h-9" />
          </div>
          <div>
            <h1 className="font-display text-3xl font-bold text-[#082447]">Admin &amp; Faculty Portal</h1>
            <p className="text-sm text-slate-500 font-semibold mt-1">
              Principal Super Admin • Vice Principal • Wing Coordinators • Teachers
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2 p-1.5 rounded-2xl bg-slate-100">
            <button
              type="button"
              onClick={() => {
                setLoginMode('principal');
                setLoginError('');
              }}
              className={`py-2.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
                loginMode === 'principal' ? 'bg-[#0B2E59] text-white shadow' : 'text-slate-600'
              }`}
            >
              Principal (Super Admin)
            </button>
            <button
              type="button"
              onClick={() => {
                setLoginMode('staff');
                setLoginError('');
              }}
              className={`py-2.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
                loginMode === 'staff' ? 'bg-[#2E7D32] text-white shadow' : 'text-slate-600'
              }`}
            >
              Coordinator / Teacher
            </button>
          </div>

          {loginError && (
            <div className="p-3 rounded-xl bg-red-50 text-red-700 text-sm font-bold border border-red-200">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLoginSubmit} className="space-y-4 text-left">
            {loginMode === 'principal' ? (
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Principal Master Password</label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter Principal Admin password"
                  className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-[#0B4EA2] focus:outline-none font-bold"
                />
              </div>
            ) : (
              <>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Staff UserID</label>
                  <input
                    type="text"
                    required
                    value={staffUser}
                    onChange={(e) => setStaffUser(e.target.value)}
                    placeholder="e.g. RIS-PPW-101"
                    className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-[#2E7D32] focus:outline-none font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Access PIN / Password</label>
                  <input
                    type="password"
                    required
                    value={staffPin}
                    onChange={(e) => setStaffPin(e.target.value)}
                    placeholder="Enter 4-digit PIN"
                    className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-[#2E7D32] focus:outline-none font-bold"
                  />
                </div>
              </>
            )}

            <button
              type="submit"
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#0B4EA2] to-[#2E7D32] text-white font-bold shadow-lg hover:opacity-95 cursor-pointer"
            >
              {loginMode === 'principal' ? 'Login as Principal (All Controls)' : 'Login to Faculty Workspace'}
            </button>
          </form>

          <div className="p-3 rounded-xl bg-sky-50 border border-sky-200 text-xs font-bold text-[#082447]">
            Authorized School Administration &amp; Faculty Access Only
          </div>
        </div>
      </div>
    );
  }

  const isPrincipal = session?.role === 'principal';
  const isCoordinator = session?.role === 'Vice Principal' || session?.role === 'Wing Coordinator';
  const perms = session?.permissions || {};

  const filteredStudents = students.filter((s) => {
    const matchesSearch =
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.unique_id.toLowerCase().includes(search.toLowerCase()) ||
      (s.gr_no || '').toLowerCase().includes(search.toLowerCase()) ||
      s.class_name.toLowerCase().includes(search.toLowerCase());
    if (!matchesSearch) return false;
    if (isPrincipal && wingFilter !== 'ALL' && s.wing_name !== wingFilter) return false;
    if (classFilter !== 'ALL' && s.class_name !== classFilter) return false;
    if (feeFilter === 'pending') return s.pending_fee > 0;
    if (feeFilter === 'paid') return s.pending_fee === 0;
    return true;
  });

  const summary = dashboard?.summary || {
    totalStudents: students.length,
    totalWings: isPrincipal ? wings.length : 1,
    totalFee: 0,
    totalPaid: 0,
    totalPending: 0,
    newEnquiries: 0
  };

  const pendingReviewCount = feeAlerts.filter((f) => f.approval_status === 'Pending Review').length;

  const tabs = [
    { id: 'students', label: 'Students, Marks & Fees', icon: Users, show: true },
    { id: 'attendance', label: 'Daily Attendance', icon: CalendarCheck, show: perms.can_take_attendance },
    {
      id: 'fee-alerts',
      label: isPrincipal ? `Fee Approvals (${pendingReviewCount} Pending)` : `Fee Log (${pendingReviewCount} Pending)`,
      icon: IndianRupee,
      show: true
    },
    { id: 'notices-gallery', label: 'Notices & Gallery', icon: Bell, show: true },
    { id: 'certificates', label: 'Certificates & Letterhead', icon: FileText, show: isPrincipal || isCoordinator },
    { id: 'staff', label: 'Staff Authorization', icon: KeyRound, show: isPrincipal || isCoordinator },
    { id: 'leadership', label: 'School Leadership', icon: Award, show: isPrincipal },
    { id: 'enquiries', label: `Enquiries (${enquiries.length})`, icon: Mail, show: true },
    { id: 'wings', label: 'Academic Wings', icon: Building2, show: isPrincipal }
  ].filter((t) => t.show);

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-10 space-y-8 print-container min-w-0">
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 px-5 py-3 rounded-2xl bg-[#082447] text-white font-bold shadow-2xl flex items-center gap-2 border-2 border-[#4ADE80]">
          <CheckCircle2 className="w-5 h-5 text-[#4ADE80]" />
          <span>{toast}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 no-print">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-sky-100 text-[#0B4EA2] text-xs font-extrabold uppercase">
              {isPrincipal ? 'Principal Super Admin (All Wings)' : `${session?.role} • ${session?.wing_name}`}
            </span>
            <span className="px-3 py-1 rounded-full bg-emerald-100 text-[#2E7D32] text-xs font-bold">
              Logged in as: {session?.name}
            </span>
            <span
              className={`px-3 py-1 rounded-full text-xs font-bold ${
                summary.storageEngine?.includes('PostgreSQL')
                  ? 'bg-emerald-50 text-[#1B5E20] border border-emerald-200'
                  : 'bg-slate-100 text-slate-700 border border-slate-200'
              }`}
            >
              DB: {summary.storageEngine || siteInfo?.storageEngine || 'Local SQLite'}
            </span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#082447] mt-1.5">
            {isPrincipal ? 'Raghuvir International School Control Center' : `${session?.wing_name} Administration`}
          </h1>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 font-bold text-sm hover:bg-red-50 hover:text-red-600 cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>Logout</span>
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 no-print">
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 min-w-0">
          <div className="text-xs font-bold text-slate-500">{isPrincipal ? 'Total Students' : 'Wing Students'}</div>
          <div className="font-display text-3xl font-bold text-[#082447] mt-1">{summary.totalStudents}</div>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 min-w-0">
          <div className="text-xs font-bold text-slate-500">{isPrincipal ? 'Academic Wings' : 'Assigned Wing'}</div>
          <div className="font-display text-2xl font-bold text-[#0B4EA2] mt-1 truncate">
            {isPrincipal ? summary.totalWings : session?.wing_name}
          </div>
        </div>
        <div className="bg-emerald-50 rounded-2xl p-4 shadow-sm border border-emerald-200 min-w-0">
          <div className="text-xs font-bold text-[#2E7D32]">Fees Collected</div>
          <div className="font-display text-2xl sm:text-3xl font-bold text-[#2E7D32] mt-1 break-words">
            ₹{Number(summary.totalPaid).toLocaleString('en-IN')}
          </div>
        </div>
        <div className="bg-amber-50 rounded-2xl p-4 shadow-sm border border-amber-200 min-w-0">
          <div className="text-xs font-bold text-[#B45309]">Fees Pending</div>
          <div className="font-display text-2xl sm:text-3xl font-bold text-[#B45309] mt-1 break-words">
            ₹{Number(summary.totalPending).toLocaleString('en-IN')}
          </div>
        </div>
        <div className="bg-sky-50 rounded-2xl p-4 shadow-sm border border-sky-200 min-w-0">
          <div className="text-xs font-bold text-[#0B4EA2]">New Enquiries</div>
          <div className="font-display text-3xl font-bold text-[#0B4EA2] mt-1">{summary.newEnquiries}</div>
        </div>
      </div>

      {/* Wing-wise Summary */}
      {dashboard?.wingCounts?.length > 0 && (
        <div className="bg-white rounded-3xl p-5 shadow-sm border border-sky-100 space-y-3 no-print overflow-x-auto">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-lg font-bold text-[#082447]">
                {isPrincipal ? 'Wing-wise Registration & Fee Summary (Nursery – 12th)' : `${session?.wing_name} — Summary`}
              </h3>
              <p className="text-[11px] text-slate-500 font-semibold">
                {isPrincipal ? 'Click any Academic Wing row to filter registered students.' : 'Live count and fee collection status.'}
              </p>
            </div>
            {isPrincipal && wingFilter !== 'ALL' && (
              <button
                type="button"
                onClick={() => setWingFilter('ALL')}
                className="px-3 py-1 rounded-xl bg-sky-50 text-[#0B4EA2] text-xs font-bold border border-sky-200 cursor-pointer"
              >
                Show All Wings
              </button>
            )}
          </div>

          <table className="w-full text-xs sm:text-sm text-left">
            <thead>
              <tr className="border-b-2 border-sky-100 text-xs text-slate-500 bg-[#F4F9FE]">
                <th className="py-2 px-3">Academic Wing</th>
                <th className="py-2 px-3">Classes</th>
                <th className="py-2 px-3 text-center">Students</th>
                <th className="py-2 px-3 text-right">Total Fee</th>
                <th className="py-2 px-3 text-right">Collected</th>
                <th className="py-2 px-3 text-right">Pending</th>
              </tr>
            </thead>
            <tbody>
              {dashboard.wingCounts.map((wc) => (
                <tr
                  key={wc.name}
                  onClick={() => {
                    if (isPrincipal) {
                      setWingFilter(wc.name);
                      setSubTab('students');
                    }
                  }}
                  className={`border-b border-slate-100 transition-colors ${
                    isPrincipal ? 'cursor-pointer hover:bg-sky-50/70' : ''
                  } ${wingFilter === wc.name ? 'bg-sky-50 font-bold' : ''}`}
                >
                  <td className="py-2.5 px-3 font-bold text-[#082447]">{wc.name}</td>
                  <td className="py-2.5 px-3 text-xs text-slate-500 font-semibold">{wc.grades_range}</td>
                  <td className="py-2.5 px-3 text-center">
                    <span className="px-2.5 py-0.5 rounded-full bg-sky-50 text-[#0B4EA2] font-extrabold">{wc.count}</span>
                  </td>
                  <td className="py-2.5 px-3 text-right font-bold text-slate-700">
                    ₹{Number(wc.totalFee || 0).toLocaleString('en-IN')}
                  </td>
                  <td className="py-2.5 px-3 text-right font-extrabold text-[#2E7D32]">
                    ₹{Number(wc.paidFee || 0).toLocaleString('en-IN')}
                  </td>
                  <td className="py-2.5 px-3 text-right font-extrabold text-[#B45309]">
                    ₹{Number(wc.pendingFee || 0).toLocaleString('en-IN')}
                  </td>
                </tr>
              ))}
            </tbody>
            {isPrincipal && (
              <tfoot>
                <tr className="bg-[#082447] text-white font-extrabold">
                  <td colSpan={2} className="py-2.5 px-3 rounded-l-xl">
                    GRAND TOTAL ({dashboard.wingCounts.length} Wings)
                  </td>
                  <td className="py-2.5 px-3 text-center">{summary.totalStudents}</td>
                  <td className="py-2.5 px-3 text-right">₹{Number(summary.totalFee || 0).toLocaleString('en-IN')}</td>
                  <td className="py-2.5 px-3 text-right text-[#86EFAC]">₹{Number(summary.totalPaid || 0).toLocaleString('en-IN')}</td>
                  <td className="py-2.5 px-3 text-right text-[#FDE68A] rounded-r-xl">
                    ₹{Number(summary.totalPending || 0).toLocaleString('en-IN')}
                  </td>
                </tr>
              </tfoot>
            )}
          </table>
        </div>
      )}

      {/* Sub-Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3 no-print">
        {tabs.map((t) => {
          const Icon = t.icon;
          const active = subTab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setSubTab(t.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm cursor-pointer transition-colors ${
                active
                  ? 'bg-[#0B2E59] text-white shadow'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-sky-50'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* ==================== TAB 1: STUDENTS, MARKS & FEES ==================== */}
      {subTab === 'students' && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 flex-1 min-w-0">
              <div className="relative flex-1 min-w-0 sm:min-w-[220px] w-full sm:w-auto max-w-md">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by Name, Unique ID, GR No..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm font-semibold focus:border-[#0B4EA2] focus:outline-none"
                />
              </div>
              {isPrincipal && (
                <select
                  value={wingFilter}
                  onChange={(e) => setWingFilter(e.target.value)}
                  className="px-3 py-2.5 rounded-xl bg-white border border-slate-200 text-sm font-bold text-[#082447]"
                >
                  <option value="ALL">All Wings ({wings.length})</option>
                  {wings.map((w) => (
                    <option key={w.id} value={w.name}>
                      {w.name}
                    </option>
                  ))}
                </select>
              )}
              <select
                value={classFilter}
                onChange={(e) => setClassFilter(e.target.value)}
                className="px-3 py-2.5 rounded-xl bg-white border border-slate-200 text-sm font-bold text-slate-700"
              >
                <option value="ALL">All Classes (N–12th)</option>
                {CLASSES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <select
                value={feeFilter}
                onChange={(e) => setFeeFilter(e.target.value)}
                className="px-3 py-2.5 rounded-xl bg-white border border-slate-200 text-sm font-bold text-slate-700"
              >
                <option value="all">All Fee Status</option>
                <option value="pending">Pending Fees Only</option>
                <option value="paid">Fully Paid Only</option>
              </select>
            </div>

            <div className="flex flex-wrap gap-2">
              {isPrincipal && (
                <button
                  onClick={() => setShowBulkImport(!showBulkImport)}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0B2E59] text-white font-bold text-sm shadow cursor-pointer"
                >
                  <span>{showBulkImport ? 'Close Import' : 'Bulk Excel/CSV Import'}</span>
                </button>
              )}
              {perms.can_register_students && (
                <button
                  onClick={() => {
                    setNewStudent((prev) => ({
                      ...prev,
                      wing_name: isPrincipal ? prev.wing_name : session?.wing_name
                    }));
                    setShowAddStudent(!showAddStudent);
                  }}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#0B4EA2] to-[#2E7D32] text-white font-bold text-sm shadow cursor-pointer"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>{showAddStudent ? 'Close Form' : 'Register Student & Generate ID'}</span>
                </button>
              )}
            </div>
          </div>

          {showBulkImport && isPrincipal && (
            <form onSubmit={handleBulkImport} className="bg-white rounded-3xl p-6 shadow-lg border-2 border-sky-200 space-y-3">
              <h3 className="font-display text-xl font-bold text-[#082447]">Bulk Import Students from Excel / CSV</h3>
              <p className="text-xs text-slate-600 font-semibold">
                Paste CSV rows (one student per line):{' '}
                <code className="bg-slate-100 px-1.5 py-0.5 rounded">
                  Name, DOB(YYYY-MM-DD), Class, Section, Parent Name, Phone, Total Fee, Paid Fee
                </code>
              </p>
              <textarea
                rows={5}
                required
                value={csvText}
                onChange={(e) => setCsvText(e.target.value)}
                placeholder={`Aarav Patel, 2009-04-12, Class 12 (Science), Group A, Rajesh Patel, 9879011122, 42000, 21000\nDiya Shah, 2011-09-05, Class 10, A, Mahesh Shah, 9879033344, 34000, 34000`}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-xs font-mono"
              />
              <div className="flex justify-end">
                <button type="submit" className="px-5 py-2.5 rounded-xl bg-[#2E7D32] text-white font-bold text-xs cursor-pointer">
                  Import All &amp; Generate Unique IDs
                </button>
              </div>
            </form>
          )}

          {showAddStudent && (
            <form
              onSubmit={handleCreateStudent}
              className="bg-white rounded-3xl p-6 shadow-lg border-2 border-sky-200 grid sm:grid-cols-2 lg:grid-cols-4 gap-4"
            >
              <div className="sm:col-span-2 lg:col-span-4 border-b border-slate-100 pb-3">
                <h3 className="font-display text-xl font-bold text-[#082447]">
                  Register New Student ({isPrincipal ? 'All Academic Wings' : session?.wing_name})
                </h3>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Student Full Name *</label>
                <input
                  type="text"
                  required
                  value={newStudent.name}
                  onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-semibold"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">GR No. (Optional)</label>
                <input
                  type="text"
                  value={newStudent.gr_no}
                  onChange={(e) => setNewStudent({ ...newStudent, gr_no: e.target.value })}
                  placeholder="e.g. GR-2026-101"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-semibold"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Date of Birth *</label>
                <input
                  type="date"
                  required
                  value={newStudent.dob}
                  onChange={(e) => setNewStudent({ ...newStudent, dob: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-semibold"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Class / Stream *</label>
                <select
                  value={newStudent.class_name}
                  onChange={(e) => setNewStudent({ ...newStudent, class_name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-semibold bg-white"
                >
                  {CLASSES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Section / Group</label>
                <input
                  type="text"
                  value={newStudent.section}
                  onChange={(e) => setNewStudent({ ...newStudent, section: e.target.value })}
                  placeholder="A / PCM / PCB"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-semibold"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Academic Wing</label>
                {isPrincipal ? (
                  <select
                    value={newStudent.wing_name}
                    onChange={(e) => setNewStudent({ ...newStudent, wing_name: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-semibold bg-white"
                  >
                    {wings.map((w) => (
                      <option key={w.id} value={w.name}>
                        {w.name}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    type="text"
                    disabled
                    value={session?.wing_name || ''}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-bold bg-slate-100 text-slate-700"
                  />
                )}
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Gender *</label>
                <select
                  value={newStudent.gender}
                  onChange={(e) => setNewStudent({ ...newStudent, gender: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-semibold bg-white"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Roll No.</label>
                <input
                  type="text"
                  value={newStudent.roll_no}
                  onChange={(e) => setNewStudent({ ...newStudent, roll_no: e.target.value })}
                  placeholder="e.g. 14"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-semibold"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Parent / Guardian Name *</label>
                <input
                  type="text"
                  required
                  value={newStudent.parent_name}
                  onChange={(e) => setNewStudent({ ...newStudent, parent_name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-semibold"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Parent Phone *</label>
                <input
                  type="tel"
                  required
                  value={newStudent.parent_phone}
                  onChange={(e) => setNewStudent({ ...newStudent, parent_phone: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-semibold"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Total Annual Fee (₹)</label>
                <input
                  type="number"
                  value={newStudent.total_fee}
                  onChange={(e) => setNewStudent({ ...newStudent, total_fee: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-semibold"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0B4EA2] mb-1">Fee Discount (₹) (Internal)</label>
                <input
                  type="number"
                  min="0"
                  value={newStudent.fee_discount}
                  onChange={(e) => setNewStudent({ ...newStudent, fee_discount: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-sky-200 text-sm font-semibold"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Initial Paid Fee (₹)</label>
                <input
                  type="number"
                  value={newStudent.paid_fee}
                  onChange={(e) => setNewStudent({ ...newStudent, paid_fee: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-semibold"
                />
              </div>
              <div className="sm:col-span-2 lg:col-span-3">
                <label className="block text-xs font-bold text-slate-600 mb-1">Residential Address *</label>
                <input
                  type="text"
                  required
                  value={newStudent.address}
                  onChange={(e) => setNewStudent({ ...newStudent, address: e.target.value })}
                  placeholder="Society / Street, Nikol / Nava Naroda, Ahmedabad"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-semibold"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-600 mb-1">Teacher Remarks (Visible on Portal)</label>
                <input
                  type="text"
                  value={newStudent.teacher_remarks}
                  onChange={(e) => setNewStudent({ ...newStudent, teacher_remarks: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-semibold"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-[#B45309] mb-1">Admin Private Notes (Hidden)</label>
                <input
                  type="text"
                  value={newStudent.admin_notes}
                  onChange={(e) => setNewStudent({ ...newStudent, admin_notes: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-amber-200 text-sm font-semibold"
                />
              </div>

              <div className="sm:col-span-2 lg:col-span-4 flex justify-end">
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-[#2E7D32] text-white font-bold text-sm shadow hover:opacity-95 cursor-pointer"
                >
                  Save Student &amp; Generate Unique ID
                </button>
              </div>
            </form>
          )}

          {/* Student List + Detail Editor */}
          <div className="grid lg:grid-cols-12 gap-6">
            <div className="lg:col-span-6 min-w-0 bg-white rounded-3xl p-5 shadow-md border border-slate-100 space-y-3 max-h-[700px] overflow-y-auto">
              <h3 className="font-display text-lg font-bold text-[#082447]">Students ({filteredStudents.length})</h3>
              {filteredStudents.length === 0 ? (
                <div className="p-6 text-center bg-[#F4F9FE] rounded-2xl border border-sky-100 text-xs font-bold text-slate-600">
                  No students registered yet in this selection. Click &ldquo;Register Student &amp; Generate ID&rdquo; above to begin.
                </div>
              ) : (
                filteredStudents.map((s) => {
                  const isSelected = selectedStudent?.id === s.id;
                  const pendingRevAmt = (s.fee_payments || [])
                    .filter((fp) => fp.approval_status === 'Pending Review')
                    .reduce((sum, fp) => sum + Number(fp.amount || 0), 0);
                  return (
                    <div
                      key={s.id}
                      onClick={() => setSelectedStudent(s)}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                        isSelected ? 'bg-sky-50 border-[#0B4EA2] shadow-sm' : 'bg-slate-50/70 border-slate-200 hover:bg-sky-50/50'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="px-2.5 py-0.5 rounded-full bg-[#082447] text-white text-[11px] font-extrabold">
                              {s.unique_id}
                            </span>
                            {s.gr_no && (
                              <span className="px-2 py-0.5 rounded-full bg-slate-200 text-slate-700 text-[10px] font-bold">
                                GR: {s.gr_no}
                              </span>
                            )}
                            {pendingRevAmt > 0 && (
                              <span className="px-2 py-0.5 rounded-full bg-amber-100 text-[#B45309] text-[10px] font-extrabold border border-amber-300">
                                ⏳ ₹{pendingRevAmt.toLocaleString('en-IN')} Approval Pending
                              </span>
                            )}
                          </div>
                          <h4 className="font-bold text-[#082447] text-base mt-1">{s.name}</h4>
                          <div className="text-xs text-slate-600 font-semibold">
                            {s.class_name} ({s.section || 'A'}) • {s.wing_name} • Att: {s.attendance_pct}%
                          </div>
                        </div>
                        <div className="text-right">
                          {s.pending_fee === 0 ? (
                            <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-[#2E7D32] text-xs font-extrabold">Paid</span>
                          ) : (
                            <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-[#B45309] text-xs font-extrabold">
                              Due ₹{Number(s.pending_fee).toLocaleString('en-IN')}
                            </span>
                          )}
                          <div className="text-[11px] text-slate-500 font-bold mt-1">
                            ₹{Number(s.paid_fee).toLocaleString('en-IN')} / ₹{Number(s.total_fee).toLocaleString('en-IN')}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Right Detail Panel */}
            <div className="lg:col-span-6 min-w-0">
              {!selectedStudent ? (
                <div className="bg-white rounded-3xl p-10 shadow-md border border-slate-100 text-center text-slate-500 space-y-2">
                  <BookOpen className="w-10 h-10 mx-auto text-[#0B4EA2]" />
                  <h3 className="font-display text-xl font-bold text-[#082447]">Select a Student</h3>
                  <p className="text-sm font-semibold">
                    Click any student on the left to update Marks, record Fee Payments, or edit Profile.
                  </p>
                </div>
              ) : (
                <div className="bg-white rounded-3xl p-6 shadow-md border border-slate-100 space-y-6">
                  <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-4">
                    <div>
                      <span className="text-xs font-extrabold text-[#0B4EA2]">
                        {selectedStudent.unique_id} {selectedStudent.gr_no ? `• GR: ${selectedStudent.gr_no}` : ''}
                      </span>
                      <h3 className="font-display text-2xl font-bold text-[#082447]">{selectedStudent.name}</h3>
                      <p className="text-xs text-slate-500 font-semibold">
                        {selectedStudent.class_name} ({selectedStudent.section || 'A'}) • {selectedStudent.wing_name}
                      </p>
                    </div>
                    {isPrincipal && (
                      <button
                        onClick={() => handleDeleteStudent(selectedStudent.id)}
                        className="p-2 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 cursor-pointer"
                        title="Delete Student"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  {/* Profile Edit Form */}
                  <form onSubmit={handleSaveStudentNotes} className="space-y-3 bg-slate-50 p-4 rounded-2xl">
                    <div className="text-xs font-extrabold uppercase text-[#082447]">Edit Profile, Class &amp; Fees</div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      <div className="sm:col-span-2">
                        <label className="block text-[11px] font-bold text-slate-500">Student Name</label>
                        <input
                          type="text"
                          value={selectedStudent.name || ''}
                          onChange={(e) => setSelectedStudent({ ...selectedStudent, name: e.target.value })}
                          className="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-sm font-bold"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-500">GR No.</label>
                        <input
                          type="text"
                          value={selectedStudent.gr_no || ''}
                          onChange={(e) => setSelectedStudent({ ...selectedStudent, gr_no: e.target.value })}
                          className="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-sm font-bold"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-500">Class</label>
                        <select
                          value={selectedStudent.class_name || 'Class 1'}
                          onChange={(e) => setSelectedStudent({ ...selectedStudent, class_name: e.target.value })}
                          className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-sm font-bold"
                        >
                          {CLASSES.map((c) => (
                            <option key={c} value={c}>
                              {c}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-500">Section</label>
                        <input
                          type="text"
                          value={selectedStudent.section || 'A'}
                          onChange={(e) => setSelectedStudent({ ...selectedStudent, section: e.target.value })}
                          className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-sm font-bold"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-500">Date of Birth</label>
                        <input
                          type="date"
                          value={selectedStudent.dob || ''}
                          onChange={(e) => setSelectedStudent({ ...selectedStudent, dob: e.target.value })}
                          className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-sm font-semibold"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-500">Parent Name</label>
                        <input
                          type="text"
                          value={selectedStudent.parent_name || ''}
                          onChange={(e) => setSelectedStudent({ ...selectedStudent, parent_name: e.target.value })}
                          className="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-sm font-semibold"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-500">Parent Phone</label>
                        <input
                          type="tel"
                          value={selectedStudent.parent_phone || ''}
                          onChange={(e) => setSelectedStudent({ ...selectedStudent, parent_phone: e.target.value })}
                          className="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-sm font-semibold"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-500">Roll No.</label>
                        <input
                          type="text"
                          value={selectedStudent.roll_no || ''}
                          onChange={(e) => setSelectedStudent({ ...selectedStudent, roll_no: e.target.value })}
                          className="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-sm font-semibold"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-500">Gender</label>
                        <select
                          value={selectedStudent.gender || 'Male'}
                          onChange={(e) => setSelectedStudent({ ...selectedStudent, gender: e.target.value })}
                          className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-sm font-bold"
                        >
                          <option value="Male">Male</option>
                          <option value="Female">Female</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-500">Attendance %</label>
                        <input
                          type="number"
                          step="0.5"
                          value={selectedStudent.attendance_pct}
                          onChange={(e) => setSelectedStudent({ ...selectedStudent, attendance_pct: e.target.value })}
                          className="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-sm font-bold"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-500">Total Fee (₹)</label>
                        <input
                          type="number"
                          value={selectedStudent.total_fee}
                          onChange={(e) => setSelectedStudent({ ...selectedStudent, total_fee: e.target.value })}
                          className="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-sm font-bold"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-[#0B4EA2]">Discount (₹)</label>
                        <input
                          type="number"
                          min="0"
                          value={selectedStudent.fee_discount || 0}
                          onChange={(e) => setSelectedStudent({ ...selectedStudent, fee_discount: e.target.value })}
                          className="w-full px-3 py-1.5 rounded-lg border border-sky-200 bg-white text-sm font-bold"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-500">Address</label>
                      <input
                        type="text"
                        value={selectedStudent.address || ''}
                        onChange={(e) => setSelectedStudent({ ...selectedStudent, address: e.target.value })}
                        className="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-sm font-semibold"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500">Teacher Remarks (Visible on Portal)</label>
                      <input
                        type="text"
                        value={selectedStudent.teacher_remarks || ''}
                        onChange={(e) => setSelectedStudent({ ...selectedStudent, teacher_remarks: e.target.value })}
                        className="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-sm font-semibold"
                      />
                    </div>
                    {isPrincipal && (
                      <div>
                        <label className="block text-[11px] font-bold text-[#B45309]">Admin Internal Notes (Hidden)</label>
                        <input
                          type="text"
                          value={selectedStudent.admin_notes || ''}
                          onChange={(e) => setSelectedStudent({ ...selectedStudent, admin_notes: e.target.value })}
                          className="w-full px-3 py-1.5 rounded-lg border border-amber-200 bg-white text-sm font-semibold"
                        />
                      </div>
                    )}
                    <button type="submit" className="px-4 py-2 rounded-xl bg-[#0B2E59] text-white text-xs font-bold cursor-pointer">
                      Save Profile Updates
                    </button>
                  </form>

                  {/* Marks Section */}
                  {perms.can_enter_marks && (
                    <div className="space-y-3 border-t border-slate-100 pt-4">
                      <div className="flex items-center gap-2 text-sm font-extrabold text-[#082447]">
                        <Award className="w-4 h-4 text-[#0B4EA2]" />
                        <span>Add / Update Exam Marks (Live on Student Portal)</span>
                      </div>

                      {/* Smart Subject Quick-Picks based on Student Class/Stream */}
                      <div className="flex flex-wrap gap-1.5">
                        {getSuggestedSubjects(selectedStudent.class_name).map((sub) => (
                          <button
                            key={sub}
                            type="button"
                            onClick={() => setMarkForm({ ...markForm, subject: sub })}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border cursor-pointer ${
                              markForm.subject === sub
                                ? 'bg-[#0B4EA2] text-white border-[#0B4EA2]'
                                : 'bg-sky-50 text-[#0B4EA2] border-sky-200 hover:bg-sky-100'
                            }`}
                          >
                            {sub}
                          </button>
                        ))}
                      </div>

                      <form onSubmit={handleAddMark} className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        <select
                          value={markForm.term}
                          onChange={(e) => setMarkForm({ ...markForm, term: e.target.value })}
                          className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold bg-white"
                        >
                          {TERMS.map((t) => (
                            <option key={t} value={t}>
                              {t}
                            </option>
                          ))}
                        </select>
                        <input
                          type="text"
                          required
                          value={markForm.subject}
                          onChange={(e) => setMarkForm({ ...markForm, subject: e.target.value })}
                          placeholder="Subject Name"
                          className="sm:col-span-1 px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold"
                        />
                        <input
                          type="number"
                          required
                          value={markForm.obtained_marks}
                          onChange={(e) => setMarkForm({ ...markForm, obtained_marks: e.target.value })}
                          placeholder="Obtained"
                          className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold"
                        />
                        <input
                          type="number"
                          required
                          value={markForm.max_marks}
                          onChange={(e) => setMarkForm({ ...markForm, max_marks: e.target.value })}
                          placeholder="Max (100)"
                          className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold"
                        />
                        <input
                          type="text"
                          value={markForm.remarks}
                          onChange={(e) => setMarkForm({ ...markForm, remarks: e.target.value })}
                          placeholder="Subject remark (optional)"
                          className="col-span-2 sm:col-span-3 px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold"
                        />
                        <button
                          type="submit"
                          className="px-3 py-2 rounded-xl bg-[#0B4EA2] text-white text-xs font-bold flex items-center justify-center gap-1 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" /> Save Mark
                        </button>
                      </form>

                      {selectedStudent.marks?.length > 0 && (
                        <div className="space-y-1.5 max-h-40 overflow-y-auto">
                          {selectedStudent.marks.map((m) => (
                            <div
                              key={m.id}
                              className="flex items-center justify-between text-xs bg-[#F4F9FE] px-3 py-2 rounded-xl border border-sky-100"
                            >
                              <span className="font-bold text-[#082447]">
                                [{m.term}] {m.subject}: {m.obtained_marks}/{m.max_marks} ({m.grade})
                              </span>
                              <button onClick={() => handleDeleteMark(m.id)} className="text-red-500 hover:text-red-700 cursor-pointer">
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Fee Section */}
                  <div className="space-y-3 border-t border-slate-100 pt-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-sm font-extrabold text-[#2E7D32]">
                        <IndianRupee className="w-4 h-4" />
                        <span>{isPrincipal ? 'Record Fee Payment (Direct Approve)' : 'Submit Fee Payment (For Principal Review)'}</span>
                      </div>
                      <span className="text-xs font-extrabold text-[#B45309]">
                        Balance Due: ₹{Number(selectedStudent.pending_fee).toLocaleString('en-IN')}
                      </span>
                    </div>

                    <form onSubmit={handleRecordFee} className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      <input
                        type="number"
                        required
                        min="1"
                        value={feeForm.amount}
                        onChange={(e) => setFeeForm({ ...feeForm, amount: e.target.value })}
                        placeholder="Amount ₹"
                        className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold"
                      />
                      <input
                        type="date"
                        value={feeForm.payment_date}
                        onChange={(e) => setFeeForm({ ...feeForm, payment_date: e.target.value })}
                        className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold"
                      />
                      <select
                        value={feeForm.payment_mode}
                        onChange={(e) => setFeeForm({ ...feeForm, payment_mode: e.target.value })}
                        className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold bg-white"
                      >
                        <option value="UPI">UPI</option>
                        <option value="Cash">Cash</option>
                        <option value="Bank Transfer">Bank Transfer</option>
                        <option value="Cheque">Cheque</option>
                      </select>
                      <button
                        type="submit"
                        className="px-3 py-2 rounded-xl bg-[#2E7D32] text-white text-xs font-bold cursor-pointer"
                      >
                        + Record Fee
                      </button>
                      <input
                        type="text"
                        value={feeForm.remarks}
                        onChange={(e) => setFeeForm({ ...feeForm, remarks: e.target.value })}
                        placeholder="Installment note (e.g. Term 1 Tuition Fee)"
                        className="col-span-2 sm:col-span-4 px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold"
                      />
                    </form>

                    {selectedStudent.fee_payments?.length > 0 && (
                      <div className="space-y-1.5 max-h-40 overflow-y-auto">
                        {selectedStudent.fee_payments.map((fp) => (
                          <div
                            key={fp.id}
                            className="flex flex-wrap items-center justify-between gap-2 text-xs bg-slate-50 px-3 py-2 rounded-xl border border-slate-200"
                          >
                            <div>
                              <span className="font-bold text-[#082447]">{fp.receipt_no}</span> • ₹
                              {Number(fp.amount).toLocaleString('en-IN')} ({fp.payment_mode}) • {fp.payment_date}
                            </div>
                            <div className="flex items-center gap-1.5">
                              <span
                                className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                                  fp.approval_status === 'Approved'
                                    ? 'bg-emerald-100 text-[#2E7D32]'
                                    : fp.approval_status === 'Rejected'
                                    ? 'bg-red-100 text-red-700'
                                    : 'bg-amber-100 text-[#B45309]'
                                }`}
                              >
                                {fp.approval_status || 'Approved'}
                              </span>
                              {isPrincipal && fp.approval_status === 'Pending Review' && (
                                <>
                                  <button
                                    type="button"
                                    onClick={() => handleApproveFee(fp.id, 'Approved')}
                                    className="px-2 py-0.5 rounded-lg bg-[#2E7D32] text-white text-[10px] font-bold cursor-pointer"
                                  >
                                    ✓ Approve
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleApproveFee(fp.id, 'Rejected')}
                                    className="px-2 py-0.5 rounded-lg bg-red-600 text-white text-[10px] font-bold cursor-pointer"
                                  >
                                    ✗ Reject
                                  </button>
                                </>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ==================== TAB 2: DAILY ATTENDANCE ==================== */}
      {subTab === 'attendance' && (
        <div className="bg-white rounded-3xl p-6 shadow-md border border-slate-100 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="font-display text-2xl font-bold text-[#082447]">Daily Student Attendance</h3>
              <p className="text-xs text-slate-500 font-semibold">
                Mark daily attendance across Nursery to Class 12 or export a formatted Monthly Excel sheet.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <input
                type="date"
                value={attDate}
                onChange={(e) => setAttDate(e.target.value)}
                className="px-3 py-2 rounded-xl border border-slate-200 text-sm font-bold"
              />
              <select
                value={attClass}
                onChange={(e) => setAttClass(e.target.value)}
                className="px-3 py-2 rounded-xl border border-slate-200 text-sm font-bold bg-white"
              >
                <option value="ALL">All Classes</option>
                {CLASSES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              {isPrincipal && (
                <select
                  value={attWing}
                  onChange={(e) => setAttWing(e.target.value)}
                  className="px-3 py-2 rounded-xl border border-slate-200 text-sm font-bold bg-white"
                >
                  <option value="ALL">All Wings</option>
                  {wings.map((w) => (
                    <option key={w.id} value={w.name}>
                      {w.name}
                    </option>
                  ))}
                </select>
              )}
              <button
                type="button"
                onClick={() => setAttRows((prev) => prev.map((r) => ({ ...r, status: 'Present' })))}
                className="px-3.5 py-2 rounded-xl bg-emerald-100 text-[#2E7D32] border border-emerald-300 font-bold text-xs cursor-pointer"
              >
                ✓ All Present
              </button>
              <button
                type="button"
                onClick={() => setAttRows((prev) => prev.map((r) => ({ ...r, status: 'Absent' })))}
                className="px-3.5 py-2 rounded-xl bg-red-100 text-red-700 border border-red-300 font-bold text-xs cursor-pointer"
              >
                ✗ All Absent
              </button>
              <button
                onClick={handleSaveAttendance}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#2E7D32] to-[#0B4EA2] text-white font-bold text-sm shadow cursor-pointer"
              >
                Save / Update Attendance
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-[#F4F9FE] border border-sky-200">
            <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold">
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-[#2E7D32]">
                Present: {attRows.filter((r) => r.status === 'Present').length}
              </span>
              <span className="px-3 py-1 rounded-full bg-red-100 text-red-700">
                Absent: {attRows.filter((r) => r.status === 'Absent').length}
              </span>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-[#B45309]">
                Leave: {attRows.filter((r) => r.status === 'Leave').length}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-[#082447]">Month Export:</span>
              <input
                type="month"
                value={attMonth}
                onChange={(e) => setAttMonth(e.target.value)}
                className="px-3 py-1.5 rounded-xl border border-sky-300 bg-white text-xs font-bold text-[#082447]"
              />
              <button
                type="button"
                onClick={handleDownloadAttendanceExcel}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0B2E59] text-white font-bold text-xs shadow cursor-pointer hover:opacity-95"
              >
                <Download className="w-4 h-4" />
                <span>Download Excel Register (.xlsx)</span>
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-slate-200 text-xs text-slate-500">
                  <th className="py-2 pr-3">Present?</th>
                  <th className="py-2 pr-3">Unique ID</th>
                  <th className="py-2 pr-3">Student Name</th>
                  <th className="py-2 pr-3">Class &amp; Wing</th>
                  <th className="py-2 pr-3">Saved By</th>
                  <th className="py-2 pr-3">Overall %</th>
                  <th className="py-2 text-right">Status ({attDate})</th>
                </tr>
              </thead>
              <tbody>
                {attRows.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-8 text-center text-xs font-bold text-slate-500">
                      No students found in this filter. Register students first to mark attendance.
                    </td>
                  </tr>
                ) : (
                  attRows.map((r, idx) => (
                    <tr key={r.id} className="border-b border-slate-100">
                      <td className="py-3 pr-3">
                        <input
                          type="checkbox"
                          checked={r.status === 'Present'}
                          onChange={(e) => {
                            const copy = [...attRows];
                            copy[idx] = { ...copy[idx], status: e.target.checked ? 'Present' : 'Absent' };
                            setAttRows(copy);
                          }}
                          className="w-4 h-4 accent-[#2E7D32] cursor-pointer"
                        />
                      </td>
                      <td className="py-3 pr-3 font-bold text-[#082447]">{r.unique_id}</td>
                      <td className="py-3 pr-3 font-bold">{r.name}</td>
                      <td className="py-3 pr-3 text-xs font-semibold text-slate-600">
                        {r.class_name} ({r.section || 'A'}) • {r.wing_name}
                      </td>
                      <td className="py-3 pr-3">
                        {r.marked_by ? (
                          <span className="px-2 py-0.5 rounded-full bg-sky-50 text-[#0B4EA2] text-[10px] font-bold border border-sky-200">
                            {r.marked_by}
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-500 text-[10px] font-bold">
                            Not Marked
                          </span>
                        )}
                      </td>
                      <td className="py-3 pr-3 font-bold text-[#2E7D32]">{r.attendance_pct}%</td>
                      <td className="py-3 text-right space-x-1.5">
                        {['Present', 'Absent', 'Leave'].map((st) => (
                          <button
                            key={st}
                            type="button"
                            onClick={() => {
                              const copy = [...attRows];
                              copy[idx] = { ...copy[idx], status: st };
                              setAttRows(copy);
                            }}
                            className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer border ${
                              r.status === st
                                ? st === 'Present'
                                  ? 'bg-[#2E7D32] text-white border-[#2E7D32]'
                                  : st === 'Absent'
                                  ? 'bg-red-600 text-white border-red-600'
                                  : 'bg-[#B45309] text-white border-[#B45309]'
                                : 'bg-white text-slate-600 border-slate-200'
                            }`}
                          >
                            {st}
                          </button>
                        ))}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ==================== TAB 3: FEE APPROVALS ==================== */}
      {subTab === 'fee-alerts' && (
        <div className="bg-white rounded-3xl p-6 shadow-md border border-slate-100 space-y-4 overflow-x-auto">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-2xl font-bold text-[#082447]">
                {isPrincipal ? 'Wing-wise Fee Approvals & Audit Log' : 'Fee Review Log'}
              </h3>
              <p className="text-xs text-slate-500 font-semibold">
                {isPrincipal
                  ? 'Approve or reject fee entries submitted by Coordinators/Teachers. Approved payments appear immediately in Student Portal.'
                  : 'Track fee entries sent to Principal for approval.'}
              </p>
            </div>
            {isPrincipal && (
              <select
                value={feeWingFilter}
                onChange={(e) => setFeeWingFilter(e.target.value)}
                className="px-3.5 py-2 rounded-xl border border-slate-200 text-sm font-bold text-[#082447] bg-white"
              >
                <option value="ALL">All Wings</option>
                {wings.map((w) => (
                  <option key={w.id} value={w.name}>
                    {w.name}
                  </option>
                ))}
              </select>
            )}
          </div>
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="border-b border-slate-200 text-xs text-slate-500">
                <th className="py-2 pr-3">Receipt &amp; Date</th>
                <th className="py-2 pr-3">Wing</th>
                <th className="py-2 pr-3">Student</th>
                <th className="py-2 pr-3">Amount</th>
                <th className="py-2 pr-3">Mode</th>
                <th className="py-2 pr-3">Submitted By</th>
                <th className="py-2 pr-3">Status</th>
                {isPrincipal && <th className="py-2 text-right">Action</th>}
              </tr>
            </thead>
            <tbody>
              {feeAlerts
                .filter((fa) => !isPrincipal || feeWingFilter === 'ALL' || fa.wing_name === feeWingFilter)
                .map((fa) => (
                  <tr key={fa.id} className="border-b border-slate-100">
                    <td className="py-3 pr-3">
                      <div className="font-bold text-[#082447]">{fa.receipt_no}</div>
                      <div className="text-xs text-slate-500">{fa.payment_date}</div>
                    </td>
                    <td className="py-3 pr-3 font-bold text-[#0B4EA2] text-xs">{fa.wing_name}</td>
                    <td className="py-3 pr-3">
                      <div className="font-bold">{fa.student_name}</div>
                      <div className="text-xs text-slate-500">
                        {fa.unique_id} • {fa.class_name}
                      </div>
                    </td>
                    <td className="py-3 pr-3 font-extrabold text-[#2E7D32]">+₹{Number(fa.amount).toLocaleString('en-IN')}</td>
                    <td className="py-3 pr-3">
                      <span className="px-2 py-0.5 rounded-md bg-sky-50 text-[#0B4EA2] text-xs font-bold">{fa.payment_mode}</span>
                    </td>
                    <td className="py-3 pr-3 text-xs font-bold text-slate-700">{fa.recorded_by || 'Principal'}</td>
                    <td className="py-3 pr-3">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-extrabold ${
                          fa.approval_status === 'Approved'
                            ? 'bg-emerald-100 text-[#2E7D32]'
                            : fa.approval_status === 'Rejected'
                            ? 'bg-red-100 text-red-700'
                            : 'bg-amber-100 text-[#B45309]'
                        }`}
                      >
                        {fa.approval_status || 'Approved'}
                      </span>
                    </td>
                    {isPrincipal && (
                      <td className="py-3 text-right space-x-1.5">
                        {fa.approval_status === 'Pending Review' ? (
                          <>
                            <button
                              onClick={() => handleApproveFee(fa.id, 'Approved')}
                              className="px-3 py-1 rounded-lg bg-[#2E7D32] text-white text-xs font-bold cursor-pointer"
                            >
                              ✓ Approve
                            </button>
                            <button
                              onClick={() => handleApproveFee(fa.id, 'Rejected')}
                              className="px-3 py-1 rounded-lg bg-red-600 text-white text-xs font-bold cursor-pointer"
                            >
                              ✗ Reject
                            </button>
                          </>
                        ) : (
                          <span className="text-xs text-slate-400 font-semibold">
                            {fa.approved_by ? `By ${fa.approved_by}` : 'Done'}
                          </span>
                        )}
                      </td>
                    )}
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      )}

      {/* ==================== TAB 4: NOTICES & GALLERY ==================== */}
      {subTab === 'notices-gallery' && (
        <div className="space-y-8">
          {/* Publish School Notice */}
          <div className="grid lg:grid-cols-12 gap-6">
            <form
              onSubmit={handleCreateNotice}
              className="lg:col-span-5 min-w-0 bg-white rounded-3xl p-6 shadow-md border border-slate-100 space-y-3 self-start"
            >
              <h3 className="font-display text-xl font-bold text-[#082447]">Publish Notice / Circular</h3>
              <input
                type="text"
                required
                placeholder="Notice Title *"
                value={noticeForm.title}
                onChange={(e) => setNoticeForm({ ...noticeForm, title: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-semibold"
              />
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={noticeForm.category}
                  onChange={(e) => setNoticeForm({ ...noticeForm, category: e.target.value })}
                  className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold bg-white"
                >
                  <option value="Circular">Circular</option>
                  <option value="Exam Schedule">Exam Schedule</option>
                  <option value="Admissions">Admissions</option>
                  <option value="Holiday">Holiday</option>
                  <option value="Achievement">Achievement</option>
                </select>
                <select
                  value={noticeForm.target_wing}
                  onChange={(e) => setNoticeForm({ ...noticeForm, target_wing: e.target.value })}
                  className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold bg-white"
                >
                  <option value="All Students">All Students</option>
                  {wings.map((w) => (
                    <option key={w.id} value={w.name}>
                      {w.name}
                    </option>
                  ))}
                </select>
              </div>
              <textarea
                rows={3}
                required
                placeholder="Notice details..."
                value={noticeForm.content}
                onChange={(e) => setNoticeForm({ ...noticeForm, content: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-semibold"
              />
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-[#0B2E59] text-white font-bold text-sm cursor-pointer"
              >
                Publish Notice on Home &amp; Student Portal
              </button>
            </form>

            <div className="lg:col-span-7 min-w-0 bg-white rounded-3xl p-6 shadow-md border border-slate-100 space-y-3">
              <h3 className="font-display text-xl font-bold text-[#082447]">Active Notices ({noticesList.length})</h3>
              <div className="space-y-2.5 max-h-80 overflow-y-auto">
                {noticesList.map((n) => (
                  <div key={n.id} className="p-3.5 rounded-2xl bg-[#F4F9FE] border border-sky-100 flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 text-[10px] font-extrabold">
                        <span className="px-2 py-0.5 rounded-full bg-[#0B4EA2] text-white">{n.category}</span>
                        <span className="text-[#2E7D32]">{n.target_wing}</span>
                        <span className="text-slate-400">{n.notice_date}</span>
                      </div>
                      <h4 className="font-bold text-sm text-[#082447] mt-1">{n.title}</h4>
                      <p className="text-xs text-slate-600 mt-0.5">{n.content}</p>
                    </div>
                    <button
                      onClick={() => handleDeleteNotice(n.id)}
                      className="p-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Photo Gallery Upload */}
          <div className="grid lg:grid-cols-12 gap-6">
            <form
              onSubmit={handleUploadGallery}
              className="lg:col-span-5 min-w-0 bg-white rounded-3xl p-6 shadow-md border border-slate-100 space-y-4 self-start"
            >
              <h3 className="font-display text-xl font-bold text-[#082447]">Upload Activity / Event Photo</h3>
              <input
                type="text"
                required
                value={galleryForm.title}
                onChange={(e) => setGalleryForm({ ...galleryForm, title: e.target.value })}
                placeholder="e.g. Science Exhibition Winners 2026"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-semibold"
              />
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={galleryForm.category}
                  onChange={(e) => setGalleryForm({ ...galleryForm, category: e.target.value })}
                  className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold bg-white"
                >
                  <option value="Annual Function">Annual Function</option>
                  <option value="Science & Tech Expo">Science &amp; Tech Expo</option>
                  <option value="Sports Day">Sports Day</option>
                  <option value="Academic Achievement">Academic Achievement</option>
                  <option value="Picnic & Tour">Picnic &amp; Tour</option>
                  <option value="Festival Celebration">Festival Celebration</option>
                </select>
                <input
                  type="date"
                  value={galleryForm.event_date}
                  onChange={(e) => setGalleryForm({ ...galleryForm, event_date: e.target.value })}
                  className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold"
                />
              </div>
              {isPrincipal && (
                <select
                  value={galleryForm.wing_name}
                  onChange={(e) => setGalleryForm({ ...galleryForm, wing_name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold bg-white"
                >
                  <option value="All Wings">All Wings</option>
                  {wings.map((w) => (
                    <option key={w.id} value={w.name}>
                      {w.name}
                    </option>
                  ))}
                </select>
              )}
              <input
                type="file"
                accept="image/*"
                required
                onChange={handleGalleryFileChange}
                className="w-full text-xs font-semibold text-slate-600 file:mr-3 file:py-2 file:px-3 file:rounded-xl file:border-0 file:bg-sky-50 file:text-[#0B4EA2] file:font-bold cursor-pointer"
              />
              {galleryForm.image_base64 && (
                <img src={galleryForm.image_base64} alt="Preview" className="h-32 w-full object-cover rounded-xl border" />
              )}
              <textarea
                rows={2}
                value={galleryForm.description}
                onChange={(e) => setGalleryForm({ ...galleryForm, description: e.target.value })}
                placeholder="Short highlight..."
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-semibold"
              />
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-[#0B4EA2] to-[#2E7D32] text-white font-bold text-sm shadow cursor-pointer"
              >
                Upload to Campus Gallery
              </button>
            </form>

            <div className="lg:col-span-7 min-w-0 bg-white rounded-3xl p-6 shadow-md border border-slate-100 space-y-4">
              <h3 className="font-display text-xl font-bold text-[#082447]">Published Gallery Photos ({galleryItems.length})</h3>
              <div className="grid sm:grid-cols-2 gap-4 max-h-[500px] overflow-y-auto">
                {galleryItems.map((g) => (
                  <div key={g.id} className="rounded-2xl border border-slate-200 overflow-hidden bg-slate-50 flex flex-col">
                    <img src={g.image_url} alt={g.title} className="h-32 w-full object-cover" />
                    <div className="p-3 flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[10px] font-extrabold text-[#0B4EA2] uppercase">{g.category}</span>
                        <h4 className="font-bold text-xs text-[#082447]">{g.title}</h4>
                        <div className="text-[10px] text-slate-500 font-semibold">{g.wing_name}</div>
                      </div>
                      {(isPrincipal || g.wing_name === session?.wing_name) && (
                        <button
                          onClick={() => handleDeleteGallery(g.id)}
                          className="p-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================== TAB 5: CERTIFICATES & LETTERHEAD ==================== */}
      {subTab === 'certificates' && <CertificatesCenter students={students} wings={wings} classesList={CLASSES} />}

      {/* ==================== TAB 6: STAFF AUTHORIZATION ==================== */}
      {subTab === 'staff' && (
        <div className="grid lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleAddStaff}
            className="lg:col-span-5 min-w-0 bg-white rounded-3xl p-6 shadow-md border border-slate-100 space-y-4 self-start"
          >
            <h3 className="font-display text-xl font-bold text-[#082447]">
              {isPrincipal ? 'Authorize Wing Coordinator / Teacher' : `Authorize Teacher (${session?.wing_name})`}
            </h3>
            <input
              type="text"
              required
              value={newStaff.name}
              onChange={(e) => setNewStaff({ ...newStaff, name: e.target.value })}
              placeholder="Faculty Full Name *"
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-semibold"
            />
            <div className="grid grid-cols-2 gap-3">
              {isPrincipal ? (
                <select
                  value={newStaff.role}
                  onChange={(e) => setNewStaff({ ...newStaff, role: e.target.value })}
                  className="px-3 py-2 rounded-xl border border-slate-200 text-sm font-semibold bg-white"
                >
                  <option value="Vice Principal">Vice Principal</option>
                  <option value="Wing Coordinator">Wing Coordinator</option>
                  <option value="Teacher">Teacher</option>
                </select>
              ) : (
                <input type="text" disabled value="Teacher" className="px-3 py-2 rounded-xl border bg-slate-100 text-sm font-bold" />
              )}
              {isPrincipal ? (
                <select
                  value={newStaff.wing_name}
                  onChange={(e) => setNewStaff({ ...newStaff, wing_name: e.target.value })}
                  className="px-3 py-2 rounded-xl border border-slate-200 text-sm font-semibold bg-white"
                >
                  {wings.map((w) => (
                    <option key={w.id} value={w.name}>
                      {w.name}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type="text"
                  disabled
                  value={session?.wing_name || ''}
                  className="px-3 py-2 rounded-xl border bg-slate-100 text-sm font-bold"
                />
              )}
            </div>
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                required
                value={newStaff.username}
                onChange={(e) => setNewStaff({ ...newStaff, username: e.target.value })}
                placeholder="Staff UserID *"
                className="px-3 py-2 rounded-xl border border-slate-200 text-sm font-semibold"
              />
              <div className="flex gap-1.5">
                <input
                  type="text"
                  required
                  value={newStaff.password}
                  onChange={(e) => setNewStaff({ ...newStaff, password: e.target.value })}
                  placeholder="PIN *"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-semibold"
                />
                <button
                  type="button"
                  onClick={() => {
                    const code = newStaff.wing_name.slice(0, 3).toUpperCase().replace(/[^A-Z]/g, 'X');
                    const num = Math.floor(110 + Math.random() * 880);
                    const pin = String(Math.floor(1000 + Math.random() * 9000));
                    setNewStaff({ ...newStaff, username: `RIS-${code}-${num}`, password: pin });
                  }}
                  className="px-2.5 py-2 rounded-xl bg-sky-100 text-[#0B2E59] text-xs font-extrabold cursor-pointer"
                >
                  Auto
                </button>
              </div>
            </div>
            <div className="space-y-2 bg-[#F4F9FE] p-3 rounded-2xl border border-sky-100 text-xs font-bold text-slate-700">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={newStaff.can_register_students}
                  onChange={(e) => setNewStaff({ ...newStaff, can_register_students: e.target.checked })}
                />
                <span>Can Register Students</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={newStaff.can_take_attendance}
                  onChange={(e) => setNewStaff({ ...newStaff, can_take_attendance: e.target.checked })}
                />
                <span>Can Take Daily Attendance</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={newStaff.can_enter_marks}
                  onChange={(e) => setNewStaff({ ...newStaff, can_enter_marks: e.target.checked })}
                />
                <span>Can Enter Exam Marks</span>
              </label>
              {isPrincipal && (
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={newStaff.can_manage_fees}
                    onChange={(e) => setNewStaff({ ...newStaff, can_manage_fees: e.target.checked })}
                  />
                  <span>Can Record Fee Payments</span>
                </label>
              )}
            </div>
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-[#0B4EA2] to-[#2E7D32] text-white font-bold text-sm shadow cursor-pointer"
            >
              Add &amp; Authorize Faculty
            </button>
          </form>

          <div className="lg:col-span-7 min-w-0 bg-white rounded-3xl p-6 shadow-md border border-slate-100 space-y-4">
            <h3 className="font-display text-xl font-bold text-[#082447]">Authorized Faculty ({staffList.length})</h3>
            <div className="space-y-3">
              {staffList.map((st) => (
                <div key={st.id} className="p-4 rounded-2xl border border-slate-200 bg-slate-50/70 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#082447] text-white text-[11px] font-bold">
                        {st.wing_name}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-sky-100 text-[#0B4EA2] text-[11px] font-bold">
                        {st.role}
                      </span>
                    </div>
                    <h4 className="font-bold text-[#082447] mt-1">{st.name}</h4>
                    <div className="text-xs text-slate-500 font-semibold">
                      UserID: <code className="bg-white px-1.5 py-0.5 rounded border">{st.username}</code> • PIN:{' '}
                      <code className="bg-white px-1.5 py-0.5 rounded border">{st.password}</code>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleToggleStaffAuth(st)}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold cursor-pointer ${
                        st.is_authorized === 1
                          ? 'bg-emerald-100 text-[#2E7D32] border border-emerald-300'
                          : 'bg-red-100 text-red-700 border border-red-300'
                      }`}
                    >
                      {st.is_authorized === 1 ? <UserCheck className="w-3.5 h-3.5" /> : <UserX className="w-3.5 h-3.5" />}
                      <span>{st.is_authorized === 1 ? 'Allowed' : 'Revoked'}</span>
                    </button>
                    {isPrincipal && (
                      <button
                        onClick={() => handleDeleteStaff(st.id)}
                        className="p-2 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ==================== TAB 7: SCHOOL LEADERSHIP ==================== */}
      {subTab === 'leadership' && isPrincipal && (
        <div className="grid lg:grid-cols-12 gap-6">
          <form onSubmit={handleAddLeadership} className="lg:col-span-5 min-w-0 bg-white rounded-3xl p-6 shadow-md border border-slate-100 space-y-3 self-start">
            <h3 className="font-display text-xl font-bold text-[#082447]">Add Leadership / Academic Profile</h3>
            <select
              value={newLeader.category}
              onChange={(e) => setNewLeader({ ...newLeader, category: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-bold bg-white"
            >
              <option value="director">Principal &amp; School Management</option>
              <option value="academic">Academic Coordination Team</option>
            </select>
            <input
              type="text"
              required
              placeholder="Full Name *"
              value={newLeader.name}
              onChange={(e) => setNewLeader({ ...newLeader, name: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-semibold"
            />
            <input
              type="text"
              required
              placeholder="Designation / Role *"
              value={newLeader.role}
              onChange={(e) => setNewLeader({ ...newLeader, role: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-semibold"
            />
            <input
              type="text"
              placeholder="Qualification"
              value={newLeader.qualification}
              onChange={(e) => setNewLeader({ ...newLeader, qualification: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-semibold"
            />
            <input
              type="text"
              placeholder="Phone (Optional)"
              value={newLeader.phone}
              onChange={(e) => setNewLeader({ ...newLeader, phone: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-semibold"
            />
            <textarea
              rows={2}
              placeholder="Message / Bio"
              value={newLeader.bio}
              onChange={(e) => setNewLeader({ ...newLeader, bio: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-semibold"
            />
            <button type="submit" className="w-full py-2.5 rounded-xl bg-[#0B2E59] text-white font-bold text-sm cursor-pointer">
              + Add Leadership Profile
            </button>
          </form>

          <div className="lg:col-span-7 min-w-0 bg-white rounded-3xl p-6 shadow-md border border-slate-100 space-y-4">
            <h3 className="font-display text-xl font-bold text-[#082447]">Current Leadership Profiles</h3>
            <div className="space-y-3">
              {[...(siteInfo?.directors || []), ...(siteInfo?.academics || [])].map((l) => (
                <div key={l.id} className="p-4 rounded-2xl border border-slate-200 flex items-center justify-between gap-3">
                  <div>
                    <span className="px-2 py-0.5 rounded-full bg-sky-100 text-[#0B4EA2] text-[10px] font-extrabold uppercase">
                      {l.category === 'director' ? 'Management / Principal' : 'Academic Council'}
                    </span>
                    <h4 className="font-bold text-[#082447] mt-1">{l.name}</h4>
                    <div className="text-xs text-slate-500 font-semibold">{l.role}</div>
                  </div>
                  <button
                    onClick={() => handleDeleteLeadership(l.id)}
                    className="p-2 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ==================== TAB 8: ENQUIRIES ==================== */}
      {subTab === 'enquiries' && (
        <div className="bg-white rounded-3xl p-6 shadow-md border border-slate-100 overflow-x-auto">
          <h3 className="font-display text-xl font-bold text-[#082447] mb-4">Admission &amp; Campus Enquiries</h3>
          {enquiries.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-500 font-semibold">No admission enquiries received yet.</div>
          ) : (
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-slate-200 text-xs text-slate-500">
                  <th className="py-2 pr-3">Parent &amp; Student</th>
                  <th className="py-2 pr-3">Class &amp; Stream</th>
                  <th className="py-2 pr-3">Wing</th>
                  <th className="py-2 pr-3">Phone</th>
                  <th className="py-2 pr-3">Message</th>
                  <th className="py-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {enquiries.map((eq) => (
                  <tr key={eq.id} className="border-b border-slate-100">
                    <td className="py-3 pr-3">
                      <div className="font-bold text-[#082447]">{eq.parent_name}</div>
                      <div className="text-xs text-slate-500">Student: {eq.student_name}</div>
                    </td>
                    <td className="py-3 pr-3">
                      <div className="font-semibold text-[#0B4EA2]">{eq.applying_class}</div>
                      <div className="text-xs text-slate-500">{eq.stream}</div>
                    </td>
                    <td className="py-3 pr-3 font-bold text-[#2E7D32] text-xs">{eq.wing_name}</td>
                    <td className="py-3 pr-3 font-semibold">{eq.phone}</td>
                    <td className="py-3 pr-3 text-xs text-slate-600 max-w-xs">{eq.message || eq.reason}</td>
                    <td className="py-3">
                      <select
                        value={eq.status}
                        onChange={(e) => handleUpdateEnquiryStatus(eq.id, e.target.value)}
                        className="px-2.5 py-1 rounded-lg border border-slate-200 text-xs font-bold bg-white"
                      >
                        <option value="New">New</option>
                        <option value="Contacted">Contacted</option>
                        <option value="Enrolled">Enrolled</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {/* ==================== TAB 9: MANAGE ACADEMIC WINGS ==================== */}
      {subTab === 'wings' && isPrincipal && (
        <div className="space-y-4">
          {editWing && (
            <form onSubmit={handleSaveWing} className="bg-white rounded-3xl p-6 shadow-lg border-2 border-sky-200 space-y-4">
              <h3 className="font-display text-xl font-bold text-[#082447]">Edit {editWing.name}</h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Coordinator Name</label>
                  <input
                    type="text"
                    value={editWing.head_name}
                    onChange={(e) => setEditWing({ ...editWing, head_name: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Phone</label>
                  <input
                    type="text"
                    value={editWing.phone}
                    onChange={(e) => setEditWing({ ...editWing, phone: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Timings</label>
                  <input
                    type="text"
                    value={editWing.timings}
                    onChange={(e) => setEditWing({ ...editWing, timings: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Grades Range</label>
                  <input
                    type="text"
                    value={editWing.grades_range}
                    onChange={(e) => setEditWing({ ...editWing, grades_range: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-semibold"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <button type="submit" className="px-5 py-2 rounded-xl bg-[#2E7D32] text-white text-xs font-bold cursor-pointer">
                  Save Wing Changes
                </button>
                <button
                  type="button"
                  onClick={() => setEditWing(null)}
                  className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {wings.map((w) => (
              <div key={w.id} className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 flex flex-col justify-between gap-3">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded-full text-white text-[11px] font-bold" style={{ backgroundColor: w.color }}>
                      {w.code}
                    </span>
                    <button
                      onClick={() => setEditWing(w)}
                      className="p-1.5 rounded-lg bg-sky-50 text-[#0B4EA2] hover:bg-sky-100 cursor-pointer"
                      title="Edit Wing"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                  </div>
                  <h4 className="font-display text-lg font-bold text-[#082447] mt-2">{w.name}</h4>
                  <div className="text-xs font-bold text-[#2E7D32]">{w.grades_range}</div>
                  <p className="text-xs text-slate-600 mt-1.5">{w.description}</p>
                </div>
                <div className="text-xs font-semibold text-slate-500 pt-2 border-t border-slate-100">
                  {w.head_name} • {w.timings}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
