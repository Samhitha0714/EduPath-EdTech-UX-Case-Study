import React, { useEffect } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Info,
  AlertTriangle,
  Heart,
  Star,
  Calendar,
  Globe,
  Video,
  BookOpen,
  Users,
  XCircle,
  X,
  Scale,
} from 'lucide-react';
import { calcPricing, formatINR } from '../data/mockCourses';

export function StatusBadge({ status }) {
  const map = {
    Verified: { cls: 'badge-success', icon: CheckCircle2, label: 'Verified' },
    Enrolled: { cls: 'badge-success', icon: CheckCircle2, label: 'Enrolled' },
    Published: { cls: 'badge-live', icon: CheckCircle2, label: 'Published' },
    Delivered: { cls: 'badge-success', icon: CheckCircle2, label: 'Delivered' },
    Pending: { cls: 'badge-warning', icon: Clock, label: 'Pending' },
    Waitlisted: { cls: 'badge-info', icon: Users, label: 'Waitlisted' },
    'Payment Failed': { cls: 'badge-error', icon: XCircle, label: 'Payment Failed' },
    Draft: { cls: 'badge-neutral', icon: Info, label: 'Draft' },
  };
  const cfg = map[status] || { cls: 'badge-neutral', icon: Info, label: status };
  const Icon = cfg.icon;
  return (
    <span className={`badge ${cfg.cls}`}>
      <Icon size={14} aria-hidden="true" />
      <span>{cfg.label}</span>
    </span>
  );
}

export function AlertBanner({ tone = 'info', title, children, onClose }) {
  const icons = {
    success: CheckCircle2,
    warning: AlertTriangle,
    error: AlertCircle,
    info: Info,
  };
  const Icon = icons[tone] || Info;
  return (
    <div className={`alert alert-${tone}`} role={tone === 'error' ? 'alert' : 'status'}>
      <Icon size={20} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
      <div style={{ flex: 1 }}>
        {title && <div style={{ fontWeight: 700, marginBottom: 4 }}>{title}</div>}
        <div style={{ fontSize: 'var(--fs-sm)' }}>{children}</div>
      </div>
      {onClose && (
        <button
          type="button"
          className="btn btn-ghost btn-sm"
          onClick={onClose}
          aria-label="Dismiss message"
          style={{ minHeight: 32, padding: 4 }}
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
}

export function CourseCard({
  course,
  lang = 'en',
  isWishlisted = false,
  isCompared = false,
  onToggleWishlist,
  onToggleCompare,
  onOpenCourse,
  t,
}) {
  const { total } = calcPricing(course.baseFee);
  const title = lang === 'hi' && course.titleHi ? course.titleHi : course.title;
  const isFull = course.seatsFilled >= course.seatsTotal;

  return (
    <article className="card course-card">
      <div className="course-card-top">
        <span className={`badge ${course.mode === 'Live Cohort' ? 'badge-live' : 'badge-self'}`}>
          {course.mode === 'Live Cohort' ? <Video size={14} aria-hidden="true" /> : <BookOpen size={14} aria-hidden="true" />}
          <span>{course.mode === 'Live Cohort' ? t.liveBadge : t.selfBadge}</span>
        </span>
        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          {onToggleCompare && (
            <button
              type="button"
              className={`pill-toggle ${isCompared ? 'is-on' : ''}`}
              onClick={() => onToggleCompare(course.id)}
              aria-pressed={isCompared}
              aria-label={`${isCompared ? t.compareAdded : t.compareAdd}: ${title}`}
            >
              <Scale size={13} aria-hidden="true" />
              <span>{isCompared ? t.compareAdded : t.compareAdd}</span>
            </button>
          )}
          <button
            type="button"
            className={`wishlist-icon-btn ${isWishlisted ? 'saved' : ''}`}
            onClick={() => onToggleWishlist(course.id)}
            aria-label={isWishlisted ? `${t.savedWishlist}: ${title}` : `${t.saveWishlist}: ${title}`}
            aria-pressed={isWishlisted}
          >
            <Heart size={18} fill={isWishlisted ? '#dc2626' : 'none'} />
          </button>
        </div>
      </div>

      <h3 className="course-title">{title}</h3>

      <div className="course-meta">
        <span>
          <Clock size={14} aria-hidden="true" /> {course.duration}
        </span>
        <span>
          <Calendar size={14} aria-hidden="true" /> {course.nextBatch}
        </span>
      </div>

      <div className="course-meta">
        <span>
          <Star size={14} fill="#d97706" color="#d97706" aria-hidden="true" />
          <strong>{course.rating}</strong> ({course.reviewsCount})
        </span>
        <span>
          <Globe size={14} aria-hidden="true" /> {course.language}
        </span>
        <span>{course.level}</span>
      </div>

      {isFull && (
        <span className="badge badge-warning">
          <AlertTriangle size={13} aria-hidden="true" /> Batch Full (Waitlist Open)
        </span>
      )}

      <div className="course-price-block">
        <div>
          <div className="price-main tabular-nums">{formatINR(total)}</div>
          <div className="price-sub">
            {t.inclGst}
            {course.emiFrom > 0 ? ` • ${t.emiPrefix} ${formatINR(course.emiFrom)}/mo` : ''}
          </div>
        </div>
        <button
          type="button"
          className="btn btn-primary btn-sm"
          onClick={() => onOpenCourse(course.id)}
        >
          {t.viewDetails}
        </button>
      </div>
    </article>
  );
}

export function ProgressBar({ value = 0, max = 100, warnThreshold = 85 }) {
  const pct = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0;
  return (
    <div className="progress-track" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
      <div
        className={`progress-fill ${pct >= warnThreshold ? 'warn' : ''}`}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

export function Pagination({ page, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  return (
    <nav className="pagination" aria-label="Course listing pagination">
      <button
        type="button"
        className="page-btn"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
      >
        Prev
      </button>
      {pages.map((p) => (
        <button
          key={p}
          type="button"
          className={`page-btn ${p === page ? 'active' : ''}`}
          aria-current={p === page ? 'page' : undefined}
          onClick={() => onPageChange(p)}
        >
          {p}
        </button>
      ))}
      <button
        type="button"
        className="page-btn"
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
      >
        Next
      </button>
    </nav>
  );
}

export function EmptyState({ icon: Icon, title, description, actionLabel, onAction }) {
  return (
    <div className="card empty-state">
      <div className="empty-icon-circle">
        <Icon size={28} aria-hidden="true" />
      </div>
      <h3>{title}</h3>
      <p style={{ color: 'var(--text-muted)', fontSize: 'var(--fs-sm)' }}>{description}</p>
      {actionLabel && onAction && (
        <button type="button" className="btn btn-primary" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  );
}

export function ModalDialog({ isOpen, title, onClose, children, footer }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={title}>
      <div className="modal-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <h3 style={{ margin: 0 }}>{title}</h3>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>
        <div>{children}</div>
        {footer && (
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12, marginTop: 20 }}>
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
