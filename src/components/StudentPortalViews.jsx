import React, { useState } from 'react';
import {
  Heart,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  Download,
  BookOpen,
  Calendar,
  Eye,
  Languages,
  UserCheck,
  Trash2,
  Bell,
  RotateCcw,
} from 'lucide-react';
import { calcPricing, formatINR } from '../data/mockCourses';
import { AlertBanner, EmptyState, ProgressBar, StatusBadge } from './ui';

export function WishlistView({
  courses,
  wishlistIds,
  onToggleWishlist,
  onOpenCourse,
  onStartEnrol,
  onExplore,
  lang,
  t,
}) {
  const saved = courses.filter((c) => wishlistIds.includes(c.id));

  return (
    <div className="container section-block">
      <div className="section-head">
        <div>
          <h1>{t.navWishlist} ({saved.length})</h1>
          <p style={{ color: 'var(--text-muted)', margin: 0 }}>
            Compare saved schedules, durations, and GST-inclusive fees side by side.
          </p>
        </div>
      </div>

      {saved.length === 0 ? (
        <EmptyState
          icon={Heart}
          title="Your wishlist is empty"
          description="Save courses while browsing to compare batch dates, modes, and fees before enrolling."
          actionLabel={t.exploreCourses}
          onAction={onExplore}
        />
      ) : (
        <div className="grid-3">
          {saved.map((c) => {
            const { total } = calcPricing(c.baseFee);
            return (
              <div key={c.id} className="card course-card">
                <div className="course-card-top">
                  <span className={`badge ${c.mode === 'Live Cohort' ? 'badge-live' : 'badge-self'}`}>{c.mode}</span>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => onToggleWishlist(c.id)}
                    aria-label={`Remove ${c.title} from wishlist`}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
                <h3 className="course-title">{lang === 'hi' && c.titleHi ? c.titleHi : c.title}</h3>
                <div className="course-meta">
                  <span>{c.duration}</span>
                  <span>Starts: {c.nextBatch}</span>
                </div>
                <div className="price-main tabular-nums">{formatINR(total)} <span className="price-sub">({t.inclGst})</span></div>
                <div style={{ display: 'flex', gap: 8, marginTop: 'auto' }}>
                  <button type="button" className="btn btn-outline btn-sm" style={{ flex: 1 }} onClick={() => onOpenCourse(c.id)}>{t.viewDetails}</button>
                  <button type="button" className="btn btn-primary btn-sm" style={{ flex: 1 }} onClick={() => onStartEnrol(c.id)}>{t.enrolNow}</button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function AuthView({ onLogin, onSwitchCoordinator }) {
  const [tab, setTab] = useState('signin');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (tab === 'register' && !name.trim()) errs.name = 'Full name is required.';
    if (!/^\S+@\S+\.\S+$/.test(email)) errs.email = 'Enter a valid email address.';
    if (password.length < 6) errs.password = 'Password must be at least 6 characters.';
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    onLogin({
      name: tab === 'register' ? name.trim() : 'Aarav Kulkarni',
      email: email.trim(),
      phone: '9876543210',
    });
  };

  return (
    <div className="container section-block">
      <div className="card" style={{ maxWidth: 440, margin: '0 auto', padding: 28 }}>
        <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
          <button type="button" className={`btn ${tab === 'signin' ? 'btn-primary' : 'btn-outline'}`} style={{ flex: 1 }} onClick={() => { setTab('signin'); setErrors({}); }}>
            Sign In
          </button>
          <button type="button" className={`btn ${tab === 'register' ? 'btn-primary' : 'btn-outline'}`} style={{ flex: 1 }} onClick={() => { setTab('register'); setErrors({}); }}>
            Create Account
          </button>
        </div>

        <h1 style={{ fontSize: '1.5rem', marginBottom: 8 }}>
          {tab === 'signin' ? 'Welcome Back to EduPath' : 'Create Learner Account'}
        </h1>
        <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-muted)', marginBottom: 20 }}>
          Demo authentication persisted via localStorage for interactive walkthroughs.
        </p>

        <form onSubmit={handleSubmit} noValidate>
          {tab === 'register' && (
            <div className="field-group">
              <label className="field-label" htmlFor="auth-name">Full Name *</label>
              <input id="auth-name" type="text" className={`field-input ${errors.name ? 'has-error' : ''}`} value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Aarav Kulkarni" />
              {errors.name && <div className="field-error"><AlertCircle size={14} /> {errors.name}</div>}
            </div>
          )}

          <div className="field-group">
            <label className="field-label" htmlFor="auth-email">Email Address *</label>
            <input id="auth-email" type="email" className={`field-input ${errors.email ? 'has-error' : ''}`} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="aarav@example.in" />
            {errors.email && <div className="field-error"><AlertCircle size={14} /> {errors.email}</div>}
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="auth-pw">Password *</label>
            <input id="auth-pw" type="password" className={`field-input ${errors.password ? 'has-error' : ''}`} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Minimum 6 characters" />
            {errors.password && <div className="field-error"><AlertCircle size={14} /> {errors.password}</div>}
          </div>

          <button type="submit" className="btn btn-primary btn-lg btn-full">
            {tab === 'signin' ? 'Sign In as Student' : 'Create Account'}
          </button>
        </form>

        <div style={{ marginTop: 18, paddingTop: 14, borderTop: '1px solid var(--border-muted)', textAlign: 'center' }}>
          <button type="button" className="btn btn-ghost btn-sm" onClick={onSwitchCoordinator}>
            Demo: Open Coordinator Portal Instead
          </button>
        </div>
      </div>
    </div>
  );
}

export function EnrolmentView({ course, user, lang, onBackToCourse, onCompleteEnrolment, t }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    fullName: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    experience: '0-2 years',
    method: 'UPI (GPay / PhonePe)',
    upiId: 'aarav@okicici',
    simulateFailure: false,
  });
  const [errors, setErrors] = useState({});
  const [paymentError, setPaymentError] = useState(false);

  if (!course) return null;
  const { base, gst, total } = calcPricing(course.baseFee);
  const title = lang === 'hi' && course.titleHi ? course.titleHi : course.title;

  const validateStep1 = () => {
    const e = {};
    if (!form.fullName.trim()) e.fullName = 'Please enter your full name.';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Please enter a valid email address.';
    if (!/^[6-9]\d{9}$/.test(form.phone.trim())) {
      e.phone = lang === 'hi'
        ? 'कृपया सही 10-अंकीय मोबाइल नंबर दर्ज करें।'
        : 'Enter a valid 10-digit Indian mobile number.';
    }
    setErrors(e);
    if (Object.keys(e).length === 0) setStep(2);
  };

  const handlePay = (e) => {
    e.preventDefault();
    if (form.method.startsWith('UPI') && !form.upiId.includes('@')) {
      setErrors({ upiId: 'Enter a valid UPI ID (e.g. name@okicici).' });
      return;
    }
    setErrors({});
    if (form.simulateFailure) {
      setPaymentError(true);
      return;
    }
    setPaymentError(false);
    onCompleteEnrolment({
      courseId: course.id,
      courseTitle: course.title,
      batch: course.nextBatch,
      studentName: form.fullName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      amount: total,
      method: form.method,
    });
  };

  return (
    <div className="container section-block">
      <button type="button" className="btn btn-ghost btn-sm" onClick={onBackToCourse} style={{ marginBottom: 16 }}>
        <ArrowLeft size={16} /> Back to {title}
      </button>

      <div className="stepper" aria-label="Enrolment progress">
        <div className={`step-item ${step === 1 ? 'active' : 'done'}`}>
          <span className="step-circle">{step > 1 ? <CheckCircle2 size={16} /> : '1'}</span>
          <span>Details</span>
        </div>
        <div className="step-line" />
        <div className={`step-item ${step === 2 ? 'active' : ''}`}>
          <span className="step-circle">2</span>
          <span>Payment</span>
        </div>
      </div>

      <div className="details-layout">
        <div className="card" style={{ padding: 24 }}>
          {step === 1 ? (
            <div>
              <h1 style={{ fontSize: '1.35rem', marginBottom: 18 }}>{t.step1Title}</h1>

              <div className="field-group">
                <label className="field-label" htmlFor="enrol-name">{t.fullName} *</label>
                <input id="enrol-name" type="text" className={`field-input ${errors.fullName ? 'has-error' : ''}`} value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} placeholder="e.g. Aarav Kulkarni" />
                {errors.fullName && <div className="field-error"><AlertCircle size={14} /> {errors.fullName}</div>}
              </div>

              <div className="field-group">
                <label className="field-label" htmlFor="enrol-email">{t.emailLabel} *</label>
                <input id="enrol-email" type="email" className={`field-input ${errors.email ? 'has-error' : ''}`} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="aarav@example.in" />
                {errors.email && <div className="field-error"><AlertCircle size={14} /> {errors.email}</div>}
              </div>

              <div className="field-group">
                <label className="field-label" htmlFor="enrol-phone">{t.mobileLabel} *</label>
                <input id="enrol-phone" type="tel" maxLength={10} className={`field-input ${errors.phone ? 'has-error' : ''}`} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value.replace(/\D/g, '') })} placeholder="9876543210" />
                {errors.phone ? (
                  <div className="field-error"><AlertCircle size={14} /> {errors.phone}</div>
                ) : (
                  <div className="field-help">Used only for cohort orientation & confirmation SMS.</div>
                )}
              </div>

              <div className="field-group">
                <label className="field-label" htmlFor="enrol-exp">Current Experience Level</label>
                <select id="enrol-exp" className="field-select" value={form.experience} onChange={(e) => setForm({ ...form, experience: e.target.value })}>
                  <option>Student / Fresh Graduate</option>
                  <option>0-2 years</option>
                  <option>2-5 years</option>
                  <option>5+ years</option>
                </select>
              </div>

              <button type="button" className="btn btn-primary btn-lg btn-full" onClick={validateStep1}>
                {t.continuePay} <ArrowRight size={18} />
              </button>
            </div>
          ) : (
            <form onSubmit={handlePay}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <h1 style={{ fontSize: '1.35rem', margin: 0 }}>{t.step2Title}</h1>
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => setStep(1)}>Edit Details</button>
              </div>

              {paymentError && (
                <AlertBanner tone="error" title="Payment could not be completed">
                  Your UPI/payment simulation timed out. <strong>No amount was deducted</strong> and your details are preserved. Uncheck the failure toggle or switch method to retry.
                </AlertBanner>
              )}

              <div className="field-group">
                <label className="field-label">Select Payment Method</label>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {['UPI (GPay / PhonePe)', 'Credit / Debit Card', 'No-Cost EMI (3 Months)'].map((m) => (
                    <label
                      key={m}
                      className="card"
                      style={{
                        padding: '12px 14px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                        cursor: 'pointer',
                        borderColor: form.method === m ? 'var(--primary-600)' : 'var(--border-muted)',
                        background: form.method === m ? 'var(--primary-50)' : 'var(--bg-surface)',
                      }}
                    >
                      <input type="radio" name="pay-method" checked={form.method === m} onChange={() => setForm({ ...form, method: m })} />
                      <span style={{ fontWeight: 600 }}>{m}</span>
                    </label>
                  ))}
                </div>
              </div>

              {form.method.startsWith('UPI') && (
                <div className="field-group">
                  <label className="field-label" htmlFor="upi-id">UPI ID *</label>
                  <input id="upi-id" type="text" className={`field-input ${errors.upiId ? 'has-error' : ''}`} value={form.upiId} onChange={(e) => setForm({ ...form, upiId: e.target.value })} />
                  {errors.upiId && <div className="field-error"><AlertCircle size={14} /> {errors.upiId}</div>}
                </div>
              )}

              <label className="check-row" style={{ marginBottom: 16 }}>
                <input type="checkbox" checked={form.simulateFailure} onChange={(e) => setForm({ ...form, simulateFailure: e.target.checked })} />
                <span style={{ fontSize: 'var(--fs-caption)', color: 'var(--text-muted)' }}>
                  Demo toggle: Simulate payment timeout error state
                </span>
              </label>

              <button type="submit" className="btn btn-primary btn-lg btn-full">
                {t.payAndEnrol} ({formatINR(total)})
              </button>
            </form>
          )}
        </div>

        <aside className="card sticky-summary">
          <h3 style={{ marginBottom: 4 }}>Order Summary</h3>
          <div style={{ fontWeight: 600, marginBottom: 4 }}>{title}</div>
          <div style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-muted)', marginBottom: 14 }}>
            Batch: {course.nextBatch} • {course.mode}
          </div>

          <div className="fee-row"><span>{t.baseFeeLabel}</span><span className="tabular-nums">{formatINR(base)}</span></div>
          <div className="fee-row"><span>{t.gstLabel}</span><span className="tabular-nums">{formatINR(gst)}</span></div>
          <div className="fee-row total"><span>{t.totalPayable}</span><span className="tabular-nums">{formatINR(total)}</span></div>

          <div style={{ marginTop: 14, fontSize: 'var(--fs-caption)', color: 'var(--text-muted)', display: 'flex', gap: 8 }}>
            <ShieldCheck size={16} color="var(--secondary-700)" style={{ flexShrink: 0 }} />
            <span>{t.refundNote}</span>
          </div>
        </aside>
      </div>
    </div>
  );
}

export function ConfirmationView({ enrolment, onGoMyCourses, onExplore, t }) {
  const [receiptDownloaded, setReceiptDownloaded] = useState(false);

  if (!enrolment) return null;
  return (
    <div className="container section-block">
      <div className="card" style={{ maxWidth: 680, margin: '0 auto', padding: 32 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
          <div style={{ width: 48, height: 48, borderRadius: 'var(--radius-full)', background: 'var(--success-bg)', color: 'var(--success-text)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <CheckCircle2 size={28} />
          </div>
          <div>
            <h1 style={{ fontSize: '1.5rem', margin: 0 }}>{t.confirmTitle}</h1>
            <div style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-muted)' }}>
              Booking ID: <strong className="tabular-nums">{enrolment.id}</strong>
            </div>
          </div>
        </div>

        <AlertBanner tone="success" title="Seat Reserved & Confirmation Sent">
          Receipt and orientation calendar invite sent to <strong>{enrolment.email}</strong> and <strong>+91 {enrolment.phone}</strong>.
        </AlertBanner>

        <div className="card" style={{ padding: 16, background: 'var(--bg-subtle)', marginBottom: 20 }}>
          <div className="fee-row"><span>Course</span><strong>{enrolment.courseTitle}</strong></div>
          <div className="fee-row"><span>Cohort Starts</span><strong>{enrolment.batch}</strong></div>
          <div className="fee-row"><span>Amount Paid ({enrolment.method})</span><strong className="tabular-nums">{formatINR(enrolment.amount)}</strong></div>
          <div className="fee-row"><span>Status</span><StatusBadge status={enrolment.status} /></div>
        </div>

        {receiptDownloaded && (
          <AlertBanner tone="info">
            Sample invoice <strong>{enrolment.id}-receipt.pdf</strong> prepared for download (simulated in prototype).
          </AlertBanner>
        )}

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          <button type="button" className="btn btn-primary btn-lg" onClick={onGoMyCourses}><BookOpen size={18} /> Go to My Courses</button>
          <button type="button" className="btn btn-outline btn-lg" onClick={() => setReceiptDownloaded(true)}><Download size={18} /> Download Receipt</button>
          <button type="button" className="btn btn-ghost btn-lg" onClick={onExplore}>Browse More Courses</button>
        </div>
      </div>
    </div>
  );
}

export function StudentDashboardView({ user, enrolments, wishlistCount, onGoMyCourses, onGoWishlist, onExplore }) {
  const myList = enrolments.slice(0, 2);
  return (
    <div className="container section-block">
      <div className="section-head">
        <div>
          <h1>Welcome back, {user?.name || 'Aarav'}</h1>
          <p style={{ color: 'var(--text-muted)', margin: 0 }}>Track your active cohorts, upcoming classes, and saved courses.</p>
        </div>
        <button type="button" className="btn btn-outline" onClick={onExplore}>Explore Catalog</button>
      </div>

      <div className="grid-3" style={{ marginBottom: 24 }}>
        <div className="card" style={{ padding: 20 }}>
          <div style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-muted)' }}>Enrolled Courses</div>
          <div style={{ fontSize: '1.75rem', fontWeight: 700 }} className="tabular-nums">{enrolments.length}</div>
        </div>
        <div className="card" style={{ padding: 20 }}>
          <div style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-muted)' }}>Saved in Wishlist</div>
          <div style={{ fontSize: '1.75rem', fontWeight: 700 }} className="tabular-nums">{wishlistCount}</div>
          <button type="button" className="btn btn-ghost btn-sm" style={{ paddingLeft: 0 }} onClick={onGoWishlist}>Compare saved →</button>
        </div>
        <div className="card" style={{ padding: 20 }}>
          <div style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-muted)' }}>Next Live Orientation</div>
          <div style={{ fontSize: '1.125rem', fontWeight: 700, marginTop: 4 }}>Sat, 10:00 AM IST</div>
        </div>
      </div>

      {enrolments.length === 0 ? (
        <EmptyState icon={BookOpen} title="No active courses yet" description="Explore our upcoming weekend cohorts and self-paced modules to start learning." actionLabel="Explore Courses" onAction={onExplore} />
      ) : (
        <div className="card" style={{ padding: 24 }}>
          <div className="section-head" style={{ marginBottom: 16 }}>
            <h2 style={{ fontSize: '1.25rem', margin: 0 }}>Your Learning Progress</h2>
            <button type="button" className="btn btn-ghost btn-sm" onClick={onGoMyCourses}>View All</button>
          </div>
          {myList.map((e, i) => (
            <div key={e.id} style={{ padding: '14px 0', borderBottom: i === 0 && myList.length > 1 ? '1px solid var(--border-muted)' : 'none' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, marginBottom: 8 }}>
                <strong>{e.courseTitle}</strong>
                <StatusBadge status={e.status} />
              </div>
              <div style={{ fontSize: 'var(--fs-caption)', color: 'var(--text-muted)', marginBottom: 8 }}>
                <Calendar size={13} style={{ verticalAlign: 'middle' }} /> Batch: {e.batch} • Booking {e.id}
              </div>
              <ProgressBar value={e.status === 'Verified' ? 35 : 10} max={100} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function MyCoursesView({ enrolments, onExplore }) {
  const [tab, setTab] = useState('all');
  const filtered = enrolments.filter((e) => {
    if (tab === 'verified') return e.status === 'Verified';
    if (tab === 'pending') return e.status === 'Pending' || e.status === 'Waitlisted';
    if (tab === 'completed') return false;
    return true;
  });

  return (
    <div className="container section-block">
      <h1>My Courses</h1>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}>
        {[
          { key: 'all', label: `All (${enrolments.length})` },
          { key: 'verified', label: 'Active / Verified' },
          { key: 'pending', label: 'Pending / Waitlisted' },
          { key: 'completed', label: 'Completed (0)' },
        ].map((tb) => (
          <button key={tb.key} type="button" className={`chip-btn ${tab === tb.key ? 'active' : ''}`} onClick={() => setTab(tb.key)}>
            {tb.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon={BookOpen} title={tab === 'completed' ? 'No completed courses yet' : 'No courses in this tab'} description="Keep progressing through your enrolled cohorts or discover a new course." actionLabel="Browse Courses" onAction={onExplore} />
      ) : (
        <div className="grid-2">
          {filtered.map((e) => (
            <div key={e.id} className="card" style={{ padding: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, marginBottom: 8 }}>
                <span style={{ fontSize: 'var(--fs-caption)', color: 'var(--text-muted)' }}>ID: {e.id}</span>
                <StatusBadge status={e.status} />
              </div>
              <h3 style={{ marginBottom: 6 }}>{e.courseTitle}</h3>
              <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-muted)' }}>Batch: {e.batch} • Paid {formatINR(e.amount)}</p>
              <ProgressBar value={e.status === 'Verified' ? 35 : 5} max={100} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function StudentNotificationsView({ notifications, onMarkAllRead }) {
  return (
    <div className="container section-block">
      <div className="section-head">
        <div>
          <h1>Notifications</h1>
          <p style={{ color: 'var(--text-muted)', margin: 0 }}>Cohort updates, orientation alerts, and enrolment verification notices.</p>
        </div>
        {notifications.some((n) => !n.read) && (
          <button type="button" className="btn btn-outline btn-sm" onClick={onMarkAllRead}>
            Mark All Read
          </button>
        )}
      </div>

      {notifications.length === 0 ? (
        <EmptyState icon={Bell} title="No notifications yet" description="Announcements from your course coordinators will appear here." />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {notifications.map((n) => (
            <div key={n.id} className="card" style={{ padding: 20, borderLeft: !n.read ? '4px solid var(--primary-600)' : undefined }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                <strong>{n.subject}</strong>
                {!n.read && <span className="badge badge-info">New</span>}
              </div>
              {n.message && <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-secondary)', marginBottom: 6 }}>{n.message}</p>}
              <div style={{ fontSize: 'var(--fs-caption)', color: 'var(--text-muted)' }}>
                {n.cohort} • {n.sentAt}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function ProfileView({ user, onUpdateUser, onLogout, lang, onToggleLang, lowVision, onToggleLowVision, onResetDemo }) {
  const [name, setName] = useState(user?.name || 'Aarav Kulkarni');
  const [email, setEmail] = useState(user?.email || 'aarav.k@example.in');
  const [phone, setPhone] = useState(user?.phone || '9876543210');
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    onUpdateUser({ name, email, phone });
    setSaved(true);
  };

  return (
    <div className="container section-block">
      <h1>Profile & Accessibility Settings</h1>
      <div className="grid-2">
        <form className="card" style={{ padding: 24 }} onSubmit={handleSave}>
          <h2 style={{ fontSize: '1.2rem', marginBottom: 16 }}>
            <UserCheck size={18} style={{ verticalAlign: 'middle', marginRight: 6 }} /> Learner Details
          </h2>
          {saved && <AlertBanner tone="success">Profile preferences saved.</AlertBanner>}
          <div className="field-group">
            <label className="field-label" htmlFor="prof-name">Full Name</label>
            <input id="prof-name" className="field-input" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="field-group">
            <label className="field-label" htmlFor="prof-email">Email</label>
            <input id="prof-email" type="email" className="field-input" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="field-group">
            <label className="field-label" htmlFor="prof-phone">Mobile (10 digits)</label>
            <input id="prof-phone" className="field-input" maxLength={10} value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))} />
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button type="submit" className="btn btn-primary">Save Changes</button>
            <button type="button" className="btn btn-outline" onClick={onLogout}>Log Out</button>
          </div>
        </form>

        <div className="card" style={{ padding: 24 }}>
          <h2 style={{ fontSize: '1.2rem', marginBottom: 16 }}>Accessibility, Language & Demo Controls</h2>

          <div className="card" style={{ padding: 16, marginBottom: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
              <div>
                <div style={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Eye size={18} /> Low-Vision High-Contrast Mode
                </div>
                <div style={{ fontSize: 'var(--fs-caption)', color: 'var(--text-muted)' }}>
                  Enlarges body text (≥19px), sets AAA contrast borders, and activates amber focus rings.
                </div>
              </div>
              <button type="button" className={`btn btn-sm ${lowVision ? 'btn-primary' : 'btn-outline'}`} onClick={onToggleLowVision}>
                {lowVision ? 'ON' : 'OFF'}
              </button>
            </div>
          </div>

          <div className="card" style={{ padding: 16, marginBottom: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
              <div>
                <div style={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Languages size={18} /> Interface Language (English / हिन्दी)
                </div>
                <div style={{ fontSize: 'var(--fs-caption)', color: 'var(--text-muted)' }}>
                  Applies natural Hindi translations & Noto Sans Devanagari spacing on Course Listing & Enrolment.
                </div>
              </div>
              <button type="button" className="btn btn-outline btn-sm" onClick={onToggleLang}>
                {lang === 'en' ? 'Switch to हिन्दी' : 'Switch to English'}
              </button>
            </div>
          </div>

          <div className="card" style={{ padding: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
              <div>
                <div style={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <RotateCcw size={18} /> Reset Prototype LocalStorage
                </div>
                <div style={{ fontSize: 'var(--fs-caption)', color: 'var(--text-muted)' }}>
                  Restore default Bangalore demo courses, enrolments, and notifications.
                </div>
              </div>
              <button type="button" className="btn btn-danger btn-sm" onClick={onResetDemo}>Reset</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
