import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  BookOpen,
  Users,
  Bell,
  Plus,
  Edit3,
  Trash2,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
  Send,
  Search,
  X,
  ArrowRight,
  Clock,
  User,
} from 'lucide-react';
import { calcPricing, formatINR } from '../data/mockCourses';
import { AlertBanner, EmptyState, ModalDialog, ProgressBar, StatusBadge } from './ui';

export function CoordinatorWorkspace({
  courses,
  enrolments,
  notifications,
  activePage,
  onNavigate,
  onSaveCourse,
  onTogglePublish,
  onDeleteCourse,
  onUpdateEnrolmentStatus,
  onSendNotification,
  onResetDemo,
  onSwitchToStudent,
}) {
  const [editingCourse, setEditingCourse] = useState(null);
  const pendingCount = enrolments.filter((e) => e.status === 'Pending').length;

  const openAddCourse = () => {
    setEditingCourse(null);
    onNavigate('coord-add-course');
  };

  const openEditCourse = (course) => {
    setEditingCourse(course);
    onNavigate('coord-add-course');
  };

  return (
    <div className="coord-shell">
      <aside className="coord-sidebar" aria-label="Coordinator Portal Sidebar">
        <button type="button" className={`sidebar-btn ${activePage === 'coord-dashboard' ? 'active' : ''}`} onClick={() => onNavigate('coord-dashboard')}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}><LayoutDashboard size={18} /> Dashboard</span>
        </button>

        <button type="button" className={`sidebar-btn ${activePage === 'coord-courses' || activePage === 'coord-add-course' ? 'active' : ''}`} onClick={() => onNavigate('coord-courses')}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}><BookOpen size={18} /> Course Management</span>
        </button>

        <button type="button" className={`sidebar-btn ${activePage === 'coord-enrolments' ? 'active' : ''}`} onClick={() => onNavigate('coord-enrolments')}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}><Users size={18} /> Student Enrolments</span>
          {pendingCount > 0 && <span className="badge badge-warning tabular-nums">{pendingCount}</span>}
        </button>

        <button type="button" className={`sidebar-btn ${activePage === 'coord-notifications' ? 'active' : ''}`} onClick={() => onNavigate('coord-notifications')}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}><Bell size={18} /> Notifications</span>
        </button>

        <button type="button" className={`sidebar-btn ${activePage === 'coord-profile' ? 'active' : ''}`} onClick={() => onNavigate('coord-profile')}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}><User size={18} /> Coordinator Profile</span>
        </button>

        <div style={{ marginTop: 'auto', paddingTop: 12, borderTop: '1px solid var(--border-muted)' }}>
          <button type="button" className="sidebar-btn" onClick={onSwitchToStudent}>
            <span>← Student View</span>
          </button>
        </div>
      </aside>

      <div className="coord-main">
        {activePage === 'coord-dashboard' && (
          <CoordDashboard courses={courses} enrolments={enrolments} onAddCourse={openAddCourse} onOpenEnrolments={() => onNavigate('coord-enrolments')} />
        )}

        {activePage === 'coord-courses' && (
          <CourseManagement
            courses={courses}
            onAddCourse={openAddCourse}
            onEditCourse={openEditCourse}
            onTogglePublish={onTogglePublish}
            onDeleteCourse={onDeleteCourse}
          />
        )}

        {activePage === 'coord-add-course' && (
          <AddEditCourse
            initialCourse={editingCourse}
            onCancel={() => onNavigate('coord-courses')}
            onSave={(courseObj) => {
              onSaveCourse(courseObj);
              onNavigate('coord-courses');
            }}
          />
        )}

        {activePage === 'coord-enrolments' && (
          <StudentEnrolments enrolments={enrolments} onUpdateStatus={onUpdateEnrolmentStatus} />
        )}

        {activePage === 'coord-notifications' && (
          <NotificationsView courses={courses} notifications={notifications} onSend={onSendNotification} />
        )}

        {activePage === 'coord-profile' && (
          <CoordinatorProfile onResetDemo={onResetDemo} />
        )}
      </div>
    </div>
  );
}

function CoordDashboard({ courses, enrolments, onAddCourse, onOpenEnrolments }) {
  const published = courses.filter((c) => c.status === 'Published');
  const pending = enrolments.filter((e) => e.status === 'Pending');
  const avgFill = published.length
    ? Math.round((published.reduce((acc, c) => acc + c.seatsFilled / Math.max(1, c.seatsTotal), 0) / published.length) * 100)
    : 0;
  const nearFull = published.filter((c) => c.seatsFilled / Math.max(1, c.seatsTotal) >= 0.85);

  return (
    <div>
      <div className="section-head">
        <div>
          <h1>Coordinator Dashboard</h1>
          <p style={{ color: 'var(--text-muted)', margin: 0 }}>Manage active batches, verify payments, and notify learners.</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={onAddCourse}><Plus size={18} /> Add New Course</button>
      </div>

      <div className="grid-4" style={{ marginBottom: 24 }}>
        <div className="card" style={{ padding: 20 }}>
          <div style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-muted)' }}>Published Courses</div>
          <div style={{ fontSize: '1.75rem', fontWeight: 700 }} className="tabular-nums">{published.length}</div>
        </div>
        <div className="card" style={{ padding: 20 }}>
          <div style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-muted)' }}>Pending Verifications</div>
          <div style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--warning-text)' }} className="tabular-nums">{pending.length}</div>
        </div>
        <div className="card" style={{ padding: 20 }}>
          <div style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-muted)' }}>Avg Seat Occupancy</div>
          <div style={{ fontSize: '1.75rem', fontWeight: 700 }} className="tabular-nums">{avgFill}%</div>
        </div>
        <div className="card" style={{ padding: 20 }}>
          <div style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-muted)' }}>Total Enrolments</div>
          <div style={{ fontSize: '1.75rem', fontWeight: 700 }} className="tabular-nums">{enrolments.length}</div>
        </div>
      </div>

      <div className="grid-2">
        <div className="card" style={{ padding: 20 }}>
          <div className="section-head" style={{ marginBottom: 12 }}>
            <h2 style={{ fontSize: '1.15rem', margin: 0 }}>Pending Verification Queue</h2>
            <button type="button" className="btn btn-ghost btn-sm" onClick={onOpenEnrolments}>Review All <ArrowRight size={14} /></button>
          </div>
          {pending.length === 0 ? (
            <AlertBanner tone="success">All caught up! Zero pending verifications.</AlertBanner>
          ) : (
            pending.map((e) => (
              <div key={e.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid var(--border-muted)', gap: 10 }}>
                <div>
                  <strong>{e.studentName}</strong>
                  <div style={{ fontSize: 'var(--fs-caption)', color: 'var(--text-muted)' }}>{e.courseTitle} • {e.paymentRef}</div>
                </div>
                <button type="button" className="btn btn-outline btn-sm" onClick={onOpenEnrolments}>Review</button>
              </div>
            ))
          )}
        </div>

        <div className="card" style={{ padding: 20 }}>
          <h2 style={{ fontSize: '1.15rem', marginBottom: 12 }}>Batch Capacity Alerts</h2>
          {nearFull.length === 0 ? (
            <p style={{ color: 'var(--text-muted)', fontSize: 'var(--fs-sm)' }}>All cohorts have healthy seat capacity.</p>
          ) : (
            nearFull.map((c) => (
              <div key={c.id} style={{ marginBottom: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--fs-sm)', marginBottom: 6 }}>
                  <strong>{c.title}</strong>
                  <span className="tabular-nums">{c.seatsFilled}/{c.seatsTotal} seats</span>
                </div>
                <ProgressBar value={c.seatsFilled} max={c.seatsTotal} />
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

function CourseManagement({ courses, onAddCourse, onEditCourse, onTogglePublish, onDeleteCourse }) {
  const [tab, setTab] = useState('All');
  const [query, setQuery] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);

  const visible = courses.filter((c) => {
    if (tab !== 'All' && c.status !== tab) return false;
    if (query.trim() && !c.title.toLowerCase().includes(query.toLowerCase())) return false;
    return true;
  });

  return (
    <div>
      <div className="section-head">
        <h1>Course Management</h1>
        <button type="button" className="btn btn-primary" onClick={onAddCourse}><Plus size={18} /> Add Course</button>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12, marginBottom: 16 }}>
        <div style={{ display: 'flex', gap: 8 }}>
          {['All', 'Published', 'Draft'].map((tName) => (
            <button key={tName} type="button" className={`chip-btn ${tab === tName ? 'active' : ''}`} onClick={() => setTab(tName)}>
              {tName}
            </button>
          ))}
        </div>

        <div style={{ position: 'relative', minWidth: 240 }}>
          <Search size={16} style={{ position: 'absolute', left: 10, top: 14, color: 'var(--text-muted)' }} />
          <input type="search" className="field-input" style={{ paddingLeft: 34 }} placeholder="Filter courses by title..." value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
      </div>

      {visible.length === 0 ? (
        <EmptyState icon={BookOpen} title="No courses found" description="Try clearing your search filter or create a new course." actionLabel="Reset Filter" onAction={() => { setTab('All'); setQuery(''); }} />
      ) : (
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Course</th>
                <th>Batch Date</th>
                <th>Seats</th>
                <th>Total Fee (incl. GST)</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((c) => {
                const { total } = calcPricing(c.baseFee);
                return (
                  <tr key={c.id}>
                    <td>
                      <strong>{c.title}</strong>
                      <div style={{ fontSize: 'var(--fs-caption)', color: 'var(--text-muted)' }}>{c.mode} • {c.level}</div>
                    </td>
                    <td>{c.nextBatch}</td>
                    <td style={{ minWidth: 120 }}>
                      <div className="tabular-nums" style={{ fontSize: 'var(--fs-caption)', marginBottom: 4 }}>{c.seatsFilled} / {c.seatsTotal}</div>
                      <ProgressBar value={c.seatsFilled} max={c.seatsTotal} />
                    </td>
                    <td className="tabular-nums"><strong>{formatINR(total)}</strong></td>
                    <td><StatusBadge status={c.status} /></td>
                    <td>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button type="button" className="btn btn-outline btn-sm" onClick={() => onEditCourse(c)}><Edit3 size={14} /> Edit</button>
                        <button type="button" className="btn btn-ghost btn-sm" onClick={() => onTogglePublish(c.id)}>
                          {c.status === 'Published' ? 'Unpublish' : 'Publish'}
                        </button>
                        <button
                          type="button"
                          className="btn btn-danger btn-sm"
                          onClick={() => setDeleteTarget(c)}
                          aria-label={`Delete ${c.title}`}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <ModalDialog
        isOpen={Boolean(deleteTarget)}
        title="Delete Course?"
        onClose={() => setDeleteTarget(null)}
        footer={
          <>
            <button type="button" className="btn btn-outline" onClick={() => setDeleteTarget(null)}>Cancel</button>
            <button
              type="button"
              className="btn btn-danger"
              onClick={() => {
                onDeleteCourse(deleteTarget.id);
                setDeleteTarget(null);
              }}
            >
              Confirm Delete
            </button>
          </>
        }
      >
        <p style={{ margin: 0 }}>
          Deleting <strong>{deleteTarget?.title}</strong> will permanently remove it from the Course Management table and public Student catalog.
        </p>
      </ModalDialog>
    </div>
  );
}

function AddEditCourse({ initialCourse, onCancel, onSave }) {
  const [form, setForm] = useState({
    id: initialCourse?.id || `c-${Date.now()}`,
    slug: initialCourse?.slug || '',
    title: initialCourse?.title || '',
    category: initialCourse?.category || 'Data & Analytics',
    mode: initialCourse?.mode || 'Live Cohort',
    level: initialCourse?.level || 'Beginner',
    language: initialCourse?.language || 'English',
    duration: initialCourse?.duration || '8 Weeks',
    durationBucket: initialCourse?.durationBucket || 'medium',
    schedule: initialCourse?.schedule || 'Sat–Sun • 10:00 AM IST',
    nextBatch: initialCourse?.nextBatch || '',
    baseFee: initialCourse?.baseFee ?? 12711,
    seatsTotal: initialCourse?.seatsTotal ?? 25,
    seatsFilled: initialCourse?.seatsFilled ?? 0,
    syllabus: initialCourse?.syllabus || [{ week: 'Week 1', title: '', topics: '' }],
    mentor: initialCourse?.mentor || { name: 'EduPath Lead Mentor', role: 'Industry Practitioner' },
    outcomes: initialCourse?.outcomes || ['Build practical portfolio projects with mentor feedback'],
  });
  const [errors, setErrors] = useState({});
  const { gst, total } = calcPricing(form.baseFee);

  const validateForPublish = () => {
    const e = {};
    if (!form.title.trim()) e.title = 'Course title is required.';
    if (!form.nextBatch.trim()) e.nextBatch = 'Next batch start date is required.';
    if (Number(form.baseFee) <= 0) e.baseFee = 'Enter a valid base tuition fee in INR.';
    if (!form.syllabus[0]?.title?.trim()) e.syllabus = 'Add at least Week 1 module title before publishing.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSave = (targetStatus) => {
    if (targetStatus === 'Published' && !validateForPublish()) return;
    onSave({
      ...form,
      slug: form.slug || form.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      emiFrom: total >= 6000 ? Math.round(total / 6) : 0,
      rating: initialCourse?.rating || 4.8,
      reviewsCount: initialCourse?.reviewsCount || 0,
      status: targetStatus,
    });
  };

  return (
    <div style={{ maxWidth: 820 }}>
      <button type="button" className="btn btn-ghost btn-sm" onClick={onCancel} style={{ marginBottom: 12 }}>
        <ArrowLeft size={16} /> Back to Course Management
      </button>

      <h1>{initialCourse ? `Edit Course: ${initialCourse.title}` : 'Add New Course'}</h1>

      {Object.keys(errors).length > 0 && (
        <AlertBanner tone="error" title="Please resolve the highlighted fields before publishing">
          {Object.values(errors).join(' ')}
        </AlertBanner>
      )}

      <div className="card" style={{ padding: 24, marginBottom: 16 }}>
        <h3>1. Basic Information</h3>
        <div className="field-group">
          <label className="field-label" htmlFor="c-title">Course Title *</label>
          <input id="c-title" className={`field-input ${errors.title ? 'has-error' : ''}`} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. Applied Product Analytics Cohort" />
          {errors.title && <div className="field-error"><AlertCircle size={14} /> {errors.title}</div>}
        </div>
        <div className="grid-3">
          <div className="field-group">
            <label className="field-label" htmlFor="c-cat">Category</label>
            <select id="c-cat" className="field-select" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
              <option>Data & Analytics</option>
              <option>Product & UX</option>
              <option>Full-Stack Dev</option>
              <option>Cloud & DevOps</option>
            </select>
          </div>
          <div className="field-group">
            <label className="field-label" htmlFor="c-mode">Learning Mode</label>
            <select id="c-mode" className="field-select" value={form.mode} onChange={(e) => setForm({ ...form, mode: e.target.value })}>
              <option>Live Cohort</option>
              <option>Self-Paced</option>
            </select>
          </div>
          <div className="field-group">
            <label className="field-label" htmlFor="c-level">Level</label>
            <select id="c-level" className="field-select" value={form.level} onChange={(e) => setForm({ ...form, level: e.target.value })}>
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
            </select>
          </div>
        </div>
      </div>

      <div className="card" style={{ padding: 24, marginBottom: 16 }}>
        <h3>2. Schedule & Pricing (Auto-Calculated 18% GST)</h3>
        <div className="grid-3">
          <div className="field-group">
            <label className="field-label" htmlFor="c-batch">Next Batch Start *</label>
            <input id="c-batch" className={`field-input ${errors.nextBatch ? 'has-error' : ''}`} value={form.nextBatch} onChange={(e) => setForm({ ...form, nextBatch: e.target.value })} placeholder="e.g. 20 Jan 2027" />
            {errors.nextBatch && <div className="field-error"><AlertCircle size={14} /> {errors.nextBatch}</div>}
          </div>
          <div className="field-group">
            <label className="field-label" htmlFor="c-dur">Duration</label>
            <input id="c-dur" className="field-input" value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} />
          </div>
          <div className="field-group">
            <label className="field-label" htmlFor="c-seats">Max Seats</label>
            <input id="c-seats" type="number" className="field-input" value={form.seatsTotal} onChange={(e) => setForm({ ...form, seatsTotal: Number(e.target.value) })} />
          </div>
        </div>

        <div className="grid-2" style={{ alignItems: 'center' }}>
          <div className="field-group">
            <label className="field-label" htmlFor="c-fee">Base Tuition Fee (INR) *</label>
            <input id="c-fee" type="number" className={`field-input ${errors.baseFee ? 'has-error' : ''}`} value={form.baseFee} onChange={(e) => setForm({ ...form, baseFee: Number(e.target.value) })} />
            {errors.baseFee && <div className="field-error"><AlertCircle size={14} /> {errors.baseFee}</div>}
          </div>
          <div className="card" style={{ padding: 14, background: 'var(--bg-subtle)' }}>
            <div className="fee-row"><span>18% GST</span><span className="tabular-nums">{formatINR(gst)}</span></div>
            <div className="fee-row total" style={{ margin: 0 }}><span>Student Total</span><span className="tabular-nums">{formatINR(total)}</span></div>
          </div>
        </div>
      </div>

      <div className="card" style={{ padding: 24, marginBottom: 20 }}>
        <div className="section-head" style={{ marginBottom: 12 }}>
          <h3 style={{ margin: 0 }}>3. Weekly Syllabus</h3>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => setForm({ ...form, syllabus: [...form.syllabus, { week: `Week ${form.syllabus.length + 1}`, title: '', topics: '' }] })}
          >
            + Add Module
          </button>
        </div>
        {form.syllabus.map((mod, idx) => (
          <div key={idx} className="grid-2" style={{ marginBottom: 10 }}>
            <input
              className={`field-input ${idx === 0 && errors.syllabus ? 'has-error' : ''}`}
              placeholder={`${mod.week} Title *`}
              value={mod.title}
              onChange={(e) => {
                const next = [...form.syllabus];
                next[idx] = { ...next[idx], title: e.target.value };
                setForm({ ...form, syllabus: next });
              }}
            />
            <input
              className="field-input"
              placeholder="Key topics covered"
              value={mod.topics}
              onChange={(e) => {
                const next = [...form.syllabus];
                next[idx] = { ...next[idx], topics: e.target.value };
                setForm({ ...form, syllabus: next });
              }}
            />
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'flex-end' }}>
        <button type="button" className="btn btn-ghost" onClick={onCancel}>Cancel</button>
        <button type="button" className="btn btn-outline" onClick={() => handleSave('Draft')}>Save as Draft</button>
        <button type="button" className="btn btn-primary" onClick={() => handleSave('Published')}>Publish Live</button>
      </div>
    </div>
  );
}

function StudentEnrolments({ enrolments, onUpdateStatus }) {
  const [statusTab, setStatusTab] = useState('All');
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState(null);
  const [flagModalOpen, setFlagModalOpen] = useState(false);

  const selected = enrolments.find((e) => e.id === selectedId) || null;

  useEffect(() => {
    if (!selected) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape' && !flagModalOpen) setSelectedId(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected, flagModalOpen]);

  const filtered = enrolments.filter((e) => {
    if (statusTab !== 'All' && e.status !== statusTab) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      if (!`${e.id} ${e.studentName} ${e.courseTitle} ${e.paymentRef}`.toLowerCase().includes(q)) return false;
    }
    return true;
  });

  return (
    <div>
      <div className="section-head">
        <div>
          <h1>Student Enrolments</h1>
          <p style={{ color: 'var(--text-muted)', margin: 0 }}>Verify payment references, approve pending seats, or manage waitlists.</p>
        </div>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12, marginBottom: 16 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {['All', 'Pending', 'Verified', 'Waitlisted', 'Payment Failed'].map((st) => (
            <button key={st} type="button" className={`chip-btn ${statusTab === st ? 'active' : ''}`} onClick={() => setStatusTab(st)}>
              {st}
            </button>
          ))}
        </div>
        <input type="search" className="field-input" style={{ width: 260 }} placeholder="Search student, ID, or ref..." value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon={Users} title="No enrolments match this filter" description="Reset your search or status tab to see all student enrolments." actionLabel="Reset Filters" onAction={() => { setStatusTab('All'); setSearch(''); }} />
      ) : (
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Booking ID</th>
                <th>Learner</th>
                <th>Course & Batch</th>
                <th>Payment Ref</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((e) => (
                <tr key={e.id}>
                  <td className="tabular-nums"><strong>{e.id}</strong></td>
                  <td>
                    <div><strong>{e.studentName}</strong></div>
                    <div style={{ fontSize: 'var(--fs-caption)', color: 'var(--text-muted)' }}>+91 {e.phone}</div>
                  </td>
                  <td>
                    <div>{e.courseTitle}</div>
                    <div style={{ fontSize: 'var(--fs-caption)', color: 'var(--text-muted)' }}>{e.batch}</div>
                  </td>
                  <td>
                    <div className="tabular-nums">{formatINR(e.amount)}</div>
                    <div style={{ fontSize: 'var(--fs-caption)', color: 'var(--text-muted)' }}>{e.paymentRef}</div>
                  </td>
                  <td><StatusBadge status={e.status} /></td>
                  <td>
                    <button type="button" className="btn btn-outline btn-sm" onClick={() => setSelectedId(e.id)}>Review Details</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {selected && (
        <div className="drawer-backdrop" role="dialog" aria-modal="true" aria-label={`Enrolment Details ${selected.id}`}>
          <div className="drawer-panel">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <div>
                <div style={{ fontSize: 'var(--fs-caption)', color: 'var(--text-muted)' }}>Enrolment Details</div>
                <h2 style={{ margin: 0 }}>{selected.id}</h2>
              </div>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setSelectedId(null)} aria-label="Close drawer"><X size={20} /></button>
            </div>

            <div style={{ marginBottom: 16 }}><StatusBadge status={selected.status} /></div>

            <div className="card" style={{ padding: 16, marginBottom: 16 }}>
              <div className="fee-row"><span>Learner</span><strong>{selected.studentName}</strong></div>
              <div className="fee-row"><span>Email</span><span>{selected.email}</span></div>
              <div className="fee-row"><span>Phone</span><span className="tabular-nums">+91 {selected.phone}</span></div>
              <div className="fee-row"><span>Course</span><strong>{selected.courseTitle}</strong></div>
              <div className="fee-row"><span>Batch</span><span>{selected.batch}</span></div>
              <div className="fee-row"><span>Payment</span><span className="tabular-nums">{formatINR(selected.amount)} • {selected.method}</span></div>
              <div className="fee-row"><span>Reference ID</span><strong>{selected.paymentRef}</strong></div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <button type="button" className="btn btn-primary btn-full" onClick={() => onUpdateStatus(selected.id, 'Verified')}>
                <CheckCircle2 size={16} /> Approve & Notify Student
              </button>
              <button type="button" className="btn btn-outline btn-full" onClick={() => onUpdateStatus(selected.id, 'Waitlisted')}>
                <Clock size={16} /> Move to Waitlist
              </button>
              <button type="button" className="btn btn-danger btn-full" onClick={() => setFlagModalOpen(true)}>
                Flag Payment Issue
              </button>
            </div>
          </div>
        </div>
      )}

      <ModalDialog
        isOpen={flagModalOpen}
        title="Confirm Flag Payment Issue?"
        onClose={() => setFlagModalOpen(false)}
        footer={
          <>
            <button type="button" className="btn btn-outline" onClick={() => setFlagModalOpen(false)}>Cancel</button>
            <button
              type="button"
              className="btn btn-danger"
              onClick={() => {
                onUpdateStatus(selected.id, 'Payment Failed');
                setFlagModalOpen(false);
              }}
            >
              Confirm & Notify Retry
            </button>
          </>
        }
      >
        <p style={{ margin: 0 }}>
          This will mark <strong>{selected?.id}</strong> as <strong>Payment Failed</strong> and prompt <strong>{selected?.studentName}</strong> to retry payment.
        </p>
      </ModalDialog>
    </div>
  );
}

function NotificationsView({ courses, notifications, onSend }) {
  const published = courses.filter((c) => c.status === 'Published');
  const [cohort, setCohort] = useState(published[0] ? `${published[0].title} (${published[0].nextBatch})` : '');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSend = (e) => {
    e.preventDefault();
    if (!subject.trim() || !message.trim()) {
      setError('Both subject and message are required before sending.');
      return;
    }
    setError('');
    onSend({ cohort, subject: subject.trim(), message: message.trim(), channel: 'Email + SMS', recipients: 18 });
    setSubject('');
    setMessage('');
  };

  return (
    <div>
      <h1>Batch Notifications</h1>
      <div className="grid-2">
        <form className="card" style={{ padding: 24 }} onSubmit={handleSend}>
          <h2 style={{ fontSize: '1.15rem', marginBottom: 14 }}>Send Batch Announcement</h2>
          {error && <AlertBanner tone="error">{error}</AlertBanner>}

          <div className="field-group">
            <label className="field-label" htmlFor="n-cohort">Target Cohort</label>
            <select id="n-cohort" className="field-select" value={cohort} onChange={(e) => setCohort(e.target.value)}>
              {published.map((c) => (
                <option key={c.id} value={`${c.title} (${c.nextBatch})`}>{c.title} ({c.nextBatch})</option>
              ))}
            </select>
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="n-subj">Subject *</label>
            <input id="n-subj" className="field-input" value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="e.g. Weekend Orientation Link & Setup" />
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="n-msg">Message *</label>
            <textarea id="n-msg" className="field-textarea" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Write clear batch instructions for learners..." />
          </div>

          <button type="submit" className="btn btn-primary btn-full"><Send size={16} /> Send Notification</button>
        </form>

        <div className="card" style={{ padding: 24 }}>
          <h2 style={{ fontSize: '1.15rem', marginBottom: 14 }}>Sent Delivery Log ({notifications.length})</h2>
          {notifications.map((n) => (
            <div key={n.id} style={{ padding: '12px 0', borderBottom: '1px solid var(--border-muted)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, marginBottom: 4 }}>
                <strong>{n.subject}</strong>
                <StatusBadge status={n.status} />
              </div>
              <div style={{ fontSize: 'var(--fs-caption)', color: 'var(--text-muted)' }}>
                {n.cohort} • {n.recipients} recipients • {n.channel} • {n.sentAt}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CoordinatorProfile({ onResetDemo }) {
  return (
    <div style={{ maxWidth: 680 }}>
      <h1>Coordinator Profile</h1>
      <div className="card" style={{ padding: 24, marginBottom: 16 }}>
        <h2 style={{ fontSize: '1.2rem' }}>Meera Nair</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: 12 }}>Senior Program & Course Coordinator • EduPath Bangalore</p>
        <div className="fee-row"><span>Role Permissions</span><strong>Course CRUD, Enrolment Approval, Broadcast Alerts</strong></div>
        <div className="fee-row"><span>Workspace Email</span><span>meera.nair@edupath.example.in</span></div>
      </div>
      <div className="card" style={{ padding: 24 }}>
        <h3 style={{ marginBottom: 8 }}>Prototype Data Controls</h3>
        <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-muted)' }}>
          Reset localStorage to restore the initial sample courses, enrolments, and notifications.
        </p>
        <button type="button" className="btn btn-danger btn-sm" onClick={onResetDemo}>Reset Demo Data</button>
      </div>
    </div>
  );
}
