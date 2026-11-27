import React, { useState, useMemo, useEffect } from 'react';
import {
  Search,
  SlidersHorizontal,
  X,
  SearchX,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ShieldCheck,
  Award,
  Clock,
  Calendar,
  Star,
  Globe,
  Video,
  BookOpen,
  Heart,
  Users,
  Sparkles,
  Scale,
} from 'lucide-react';
import heroIllustration from '../assets/edupath-illustration.svg';
import { calcPricing, formatINR } from '../data/mockCourses';
import {
  CourseCard,
  Pagination,
  EmptyState,
  AlertBanner,
  ProgressBar,
  ModalDialog,
} from './ui';

export function HomeView({
  courses,
  lang,
  wishlistIds,
  compareIds,
  onToggleWishlist,
  onToggleCompare,
  onOpenCourse,
  onApplyPreset,
  onSearchSubmit,
  t,
}) {
  const [heroInput, setHeroInput] = useState('');
  const [searchHint, setSearchHint] = useState(false);

  const publishedCourses = courses.filter((c) => c.status === 'Published');
  const featured = publishedCourses.slice(0, 3);

  const categories = [
    { name: 'Data & Analytics', desc: 'SQL, Product Analytics, Python EDA', count: publishedCourses.filter((c) => c.category === 'Data & Analytics').length },
    { name: 'Product & UX', desc: 'Figma Systems, UX Research, PM', count: publishedCourses.filter((c) => c.category === 'Product & UX').length },
    { name: 'Full-Stack Dev', desc: 'React, TypeScript & Architecture', count: publishedCourses.filter((c) => c.category === 'Full-Stack Dev').length },
    { name: 'Cloud & DevOps', desc: 'AWS, Terraform & Containers', count: publishedCourses.filter((c) => c.category === 'Cloud & DevOps').length },
  ];

  const handleHeroSearch = (e) => {
    e.preventDefault();
    if (!heroInput.trim()) {
      setSearchHint(true);
      return;
    }
    setSearchHint(false);
    onSearchSubmit(heroInput.trim());
  };

  return (
    <div>
      <section className="hero-section">
        <div className="container">
          <div className="hero-grid">
            <div>
              <span className="badge badge-live" style={{ marginBottom: 12 }}>
                <Sparkles size={14} /> Bangalore Upskilling Academy • Transparent INR Fees
              </span>
              <h1 className="hero-title">
                Practical Upskilling Cohorts Built for Career Transitions
              </h1>
              <p className="hero-sub">
                Compare live weekend cohorts and self-paced tracks with clear weekly syllabi,
                mentor profiles, and exact GST-inclusive fees before you enrol.
              </p>

              <form className="hero-search-form" onSubmit={handleHeroSearch}>
                <div className="hero-search-input-wrap">
                  <Search size={18} aria-hidden="true" />
                  <input
                    type="text"
                    value={heroInput}
                    onChange={(e) => {
                      setHeroInput(e.target.value);
                      if (searchHint) setSearchHint(false);
                    }}
                    placeholder="Try 'Product Analytics', 'UI/UX', 'SQL', or 'React'..."
                    aria-label="Search courses"
                  />
                </div>
                <button type="submit" className="btn btn-primary btn-lg">
                  Find Courses <ArrowRight size={18} />
                </button>
              </form>

              {searchHint && (
                <div className="field-error" style={{ marginTop: 8 }}>
                  Enter a skill or topic (for example: Analytics, SQL, or UI/UX), or pick a filter below.
                </div>
              )}

              <div className="quick-pills" aria-label="Quick filter shortcuts">
                <button type="button" className="chip-btn" onClick={() => onApplyPreset({ mode: ['Live Cohort'] })}>
                  <Video size={14} /> Weekend Live Cohorts
                </button>
                <button type="button" className="chip-btn" onClick={() => onApplyPreset({ budget: 'under-15000' })}>
                  Under ₹15,000
                </button>
                <button type="button" className="chip-btn" onClick={() => onApplyPreset({ level: ['Beginner'] })}>
                  Beginner Friendly
                </button>
                <button type="button" className="chip-btn" onClick={() => onApplyPreset({ language: ['Hindi'] })}>
                  Hindi Courses
                </button>
              </div>
            </div>

            <div className="desktop-only" style={{ textAlign: 'center' }}>
              <img
                src={heroIllustration}
                alt="EduPath structured course card and instant confirmation preview"
                style={{ width: '100%', maxWidth: 420 }}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="container">
          <div className="section-head">
            <h2>Explore by Track</h2>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => onApplyPreset({})}>
              View All Courses <ArrowRight size={15} />
            </button>
          </div>
          <div className="grid-4">
            {categories.map((cat) => (
              <button
                key={cat.name}
                type="button"
                className="card category-tile"
                onClick={() => onApplyPreset({ category: cat.name })}
              >
                <strong style={{ fontSize: '1.05rem', color: 'var(--text-primary)' }}>{cat.name}</strong>
                <span style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-muted)' }}>{cat.desc}</span>
                <span className="badge badge-neutral" style={{ marginTop: 'auto' }}>
                  {cat.count} {cat.count === 1 ? 'course' : 'courses'}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head">
            <h2>Featured Upcoming Cohorts</h2>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => onApplyPreset({})}>
              Browse All ({publishedCourses.length})
            </button>
          </div>
          <div className="grid-3">
            {featured.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                lang={lang}
                isWishlisted={wishlistIds.includes(course.id)}
                isCompared={compareIds.includes(course.id)}
                onToggleWishlist={onToggleWishlist}
                onToggleCompare={onToggleCompare}
                onOpenCourse={onOpenCourse}
                t={t}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section-block" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="card" style={{ padding: '24px' }}>
            <div className="grid-3">
              <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                <ShieldCheck size={24} color="var(--secondary-700)" style={{ flexShrink: 0 }} />
                <div>
                  <h4>Upfront INR & GST Clarity</h4>
                  <p style={{ margin: 0, fontSize: 'var(--fs-sm)', color: 'var(--text-muted)' }}>
                    Every fee shown includes 18% GST and zero-cost EMI options—zero hidden checkout surprises.
                  </p>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                <Users size={24} color="var(--primary-600)" style={{ flexShrink: 0 }} />
                <div>
                  <h4>Practitioner Mentors</h4>
                  <p style={{ margin: 0, fontSize: 'var(--fs-sm)', color: 'var(--text-muted)' }}>
                    Learn directly from Bangalore product, data, and engineering leads with live feedback.
                  </p>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                <Award size={24} color="var(--accent-600)" style={{ flexShrink: 0 }} />
                <div>
                  <h4>7-Day Full Refund Policy</h4>
                  <p style={{ margin: 0, fontSize: 'var(--fs-sm)', color: 'var(--text-muted)' }}>
                    Evaluate Week 1 live or self-paced before committing. Cancel within 7 days for a full refund.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function CategoriesView({ courses, onSelectCategory }) {
  const published = courses.filter((c) => c.status === 'Published');
  const categoryList = [
    { name: 'Data & Analytics', skills: 'SQL, Funnel Analysis, Python, Excel, Experimentation' },
    { name: 'Product & UX', skills: 'UX Research, Figma Design Systems, Usability Testing, PM' },
    { name: 'Full-Stack Dev', skills: 'React, TypeScript, Accessibility, Automated Testing' },
    { name: 'Cloud & DevOps', skills: 'AWS ECS/EKS, Terraform, CI/CD, Observability' },
  ];

  return (
    <div className="container section-block">
      <h1>Course Categories</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: 24 }}>
        Choose a career track to view matching live weekend cohorts and self-paced modules.
      </p>
      <div className="grid-2">
        {categoryList.map((cat) => {
          const count = published.filter((c) => c.category === cat.name).length;
          return (
            <div key={cat.name} className="card" style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2 style={{ fontSize: '1.25rem', margin: 0 }}>{cat.name}</h2>
                <span className="badge badge-live">{count} courses</span>
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--fs-sm)', margin: 0 }}>{cat.skills}</p>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                style={{ alignSelf: 'flex-start', marginTop: 8 }}
                onClick={() => onSelectCategory(cat.name)}
              >
                Explore {cat.name} <ArrowRight size={15} />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function CourseListingView({
  courses,
  filters,
  onUpdateFilters,
  onClearFilters,
  searchQuery,
  onClearSearch,
  sortBy,
  onSortChange,
  lang,
  wishlistIds,
  compareIds,
  onToggleWishlist,
  onToggleCompare,
  onOpenCourse,
  t,
}) {
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [page, setPage] = useState(1);
  const perPage = 4;

  useEffect(() => {
    setPage(1);
  }, [searchQuery, filters]);

  const publishedCourses = useMemo(
    () => courses.filter((c) => c.status === 'Published'),
    [courses]
  );

  const filteredCourses = useMemo(() => {
    let list = publishedCourses.filter((c) => {
      const { total } = calcPricing(c.baseFee);
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const hay = `${c.title} ${c.titleHi || ''} ${c.category} ${c.level} ${c.mode} ${c.language}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (filters.category && c.category !== filters.category) return false;
      if (filters.mode.length > 0 && !filters.mode.includes(c.mode)) return false;
      if (filters.level.length > 0 && !filters.level.includes(c.level)) return false;
      if (filters.duration.length > 0 && !filters.duration.includes(c.durationBucket || 'medium')) return false;
      if (filters.language.length > 0) {
        const matchLang = filters.language.some((l) => c.language.includes(l));
        if (!matchLang) return false;
      }
      if (filters.budget === 'under-5000' && total >= 5000) return false;
      if (filters.budget === 'under-15000' && total > 15000) return false;
      if (filters.budget === 'under-20000' && total > 20000) return false;
      if (filters.budget === 'above-15000' && total <= 15000) return false;
      return true;
    });

    if (sortBy === 'fee-low') {
      list = [...list].sort((a, b) => a.baseFee - b.baseFee);
    } else if (sortBy === 'fee-high') {
      list = [...list].sort((a, b) => b.baseFee - a.baseFee);
    } else if (sortBy === 'duration') {
      const order = { short: 1, medium: 2, long: 3 };
      list = [...list].sort((a, b) => (order[a.durationBucket] || 2) - (order[b.durationBucket] || 2));
    } else {
      list = [...list].sort((a, b) => b.rating - a.rating);
    }
    return list;
  }, [publishedCourses, filters, searchQuery, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredCourses.length / perPage));
  const safePage = Math.min(page, totalPages);
  const pagedCourses = filteredCourses.slice((safePage - 1) * perPage, safePage * perPage);

  const toggleArrayFilter = (key, val) => {
    setPage(1);
    const curr = filters[key];
    const next = curr.includes(val) ? curr.filter((x) => x !== val) : [...curr, val];
    onUpdateFilters({ ...filters, [key]: next });
  };

  const activeChips = [];
  if (searchQuery.trim()) activeChips.push({ label: `Search: "${searchQuery}"`, onRemove: onClearSearch });
  if (filters.category) activeChips.push({ label: filters.category, onRemove: () => onUpdateFilters({ ...filters, category: '' }) });
  filters.mode.forEach((m) => activeChips.push({ label: m, onRemove: () => toggleArrayFilter('mode', m) }));
  filters.level.forEach((l) => activeChips.push({ label: l, onRemove: () => toggleArrayFilter('level', l) }));
  filters.duration.forEach((d) => activeChips.push({ label: `Duration: ${d}`, onRemove: () => toggleArrayFilter('duration', d) }));
  filters.language.forEach((lg) => activeChips.push({ label: lg, onRemove: () => toggleArrayFilter('language', lg) }));
  if (filters.budget && filters.budget !== 'all') {
    activeChips.push({ label: `Budget: ${filters.budget}`, onRemove: () => onUpdateFilters({ ...filters, budget: 'all' }) });
  }

  const filterPanelContent = (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <h3 style={{ margin: 0 }}>{t.filtersTitle}</h3>
        {activeChips.length > 0 && (
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => { setPage(1); onClearFilters(); onClearSearch(); }}>
            {t.clearAll}
          </button>
        )}
      </div>

      <div className="filter-group">
        <h4>{t.modeLabel}</h4>
        {['Live Cohort', 'Self-Paced'].map((m) => (
          <label key={m} className="check-row">
            <input type="checkbox" checked={filters.mode.includes(m)} onChange={() => toggleArrayFilter('mode', m)} />
            <span>{m === 'Live Cohort' ? t.liveBadge : t.selfBadge}</span>
          </label>
        ))}
      </div>

      <div className="filter-group">
        <h4>{t.levelLabel}</h4>
        {['Beginner', 'Intermediate', 'Advanced'].map((lv) => (
          <label key={lv} className="check-row">
            <input type="checkbox" checked={filters.level.includes(lv)} onChange={() => toggleArrayFilter('level', lv)} />
            <span>{lv}</span>
          </label>
        ))}
      </div>

      <div className="filter-group">
        <h4>{t.durationLabel}</h4>
        {[
          { val: 'short', label: 'Short (Under 30 hrs)' },
          { val: 'medium', label: 'Medium (6–8 Weeks)' },
          { val: 'long', label: 'Long (10+ Weeks)' },
        ].map((d) => (
          <label key={d.val} className="check-row">
            <input type="checkbox" checked={filters.duration.includes(d.val)} onChange={() => toggleArrayFilter('duration', d.val)} />
            <span>{d.label}</span>
          </label>
        ))}
      </div>

      <div className="filter-group">
        <h4>{t.budgetLabel}</h4>
        {[
          { val: 'all', label: 'All Prices' },
          { val: 'under-5000', label: 'Under ₹5,000' },
          { val: 'under-15000', label: 'Under ₹15,000' },
          { val: 'under-20000', label: 'Under ₹20,000' },
          { val: 'above-15000', label: 'Above ₹15,000' },
        ].map((b) => (
          <label key={b.val} className="check-row">
            <input
              type="radio"
              name="budget-filter"
              checked={filters.budget === b.val}
              onChange={() => { setPage(1); onUpdateFilters({ ...filters, budget: b.val }); }}
            />
            <span>{b.label}</span>
          </label>
        ))}
      </div>

      <div className="filter-group">
        <h4>{t.languageLabel}</h4>
        {['English', 'Hindi'].map((lg) => (
          <label key={lg} className="check-row">
            <input type="checkbox" checked={filters.language.includes(lg)} onChange={() => toggleArrayFilter('language', lg)} />
            <span>{lg}</span>
          </label>
        ))}
      </div>
    </div>
  );

  return (
    <div className="container section-block">
      <div style={{ marginBottom: 20 }}>
        <h1>{searchQuery ? `Results for "${searchQuery}"` : t.exploreCourses}</h1>
        <p style={{ color: 'var(--text-muted)', margin: 0 }}>
          {t.showingPrefix} <strong className="tabular-nums">{filteredCourses.length}</strong> {t.coursesSuffix}
        </p>
      </div>

      <div className="mobile-filter-bar">
        <button type="button" className="btn btn-outline" style={{ flex: 1 }} onClick={() => setMobileFilterOpen(true)}>
          <SlidersHorizontal size={16} /> {t.filtersTitle} ({activeChips.length})
        </button>
        <select className="field-select" style={{ flex: 1 }} value={sortBy} onChange={(e) => onSortChange(e.target.value)} aria-label="Sort courses">
          <option value="popular">{t.sortPopular}</option>
          <option value="fee-low">{t.sortFeeLow}</option>
          <option value="fee-high">{t.sortFeeHigh}</option>
          <option value="duration">{t.sortDuration}</option>
        </select>
      </div>

      <div className="catalog-layout">
        <aside className="card filter-rail desktop-rail" aria-label="Course filters">
          {filterPanelContent}
        </aside>

        <div>
          <div className="section-head desktop-only" style={{ marginBottom: 16 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }} aria-live="polite">
              {activeChips.map((chip) => (
                <button key={chip.label} type="button" className="chip-btn active" onClick={chip.onRemove}>
                  <span>{chip.label}</span>
                  <X size={14} />
                </button>
              ))}
            </div>
            <select className="field-select" style={{ width: 230 }} value={sortBy} onChange={(e) => onSortChange(e.target.value)} aria-label="Sort courses">
              <option value="popular">{t.sortPopular}</option>
              <option value="fee-low">{t.sortFeeLow}</option>
              <option value="fee-high">{t.sortFeeHigh}</option>
              <option value="duration">{t.sortDuration}</option>
            </select>
          </div>

          {pagedCourses.length === 0 ? (
            <EmptyState
              icon={SearchX}
              title={t.emptyFilterTitle}
              description={t.emptyFilterDesc}
              actionLabel={t.clearAll}
              onAction={() => { setPage(1); onClearFilters(); onClearSearch(); }}
            />
          ) : (
            <>
              <div className="grid-2">
                {pagedCourses.map((course) => (
                  <CourseCard
                    key={course.id}
                    course={course}
                    lang={lang}
                    isWishlisted={wishlistIds.includes(course.id)}
                    isCompared={compareIds.includes(course.id)}
                    onToggleWishlist={onToggleWishlist}
                    onToggleCompare={onToggleCompare}
                    onOpenCourse={onOpenCourse}
                    t={t}
                  />
                ))}
              </div>
              <Pagination page={safePage} totalPages={totalPages} onPageChange={setPage} />
            </>
          )}
        </div>
      </div>

      <ModalDialog
        isOpen={mobileFilterOpen}
        title={`${t.filtersTitle} (${filteredCourses.length})`}
        onClose={() => setMobileFilterOpen(false)}
        footer={
          <button type="button" className="btn btn-primary btn-full" onClick={() => setMobileFilterOpen(false)}>
            Show {filteredCourses.length} Courses
          </button>
        }
      >
        {filterPanelContent}
      </ModalDialog>
    </div>
  );
}

export function CourseComparisonView({ courses, compareIds, onRemoveCompare, onOpenCourse, onStartEnrol, onExplore }) {
  const compared = courses.filter((c) => compareIds.includes(c.id));

  return (
    <div className="container section-block">
      <div className="section-head">
        <div>
          <h1>Course Comparison ({compared.length}/3)</h1>
          <p style={{ color: 'var(--text-muted)', margin: 0 }}>
            Compare schedule mode, duration, total INR fees, and outcomes side by side.
          </p>
        </div>
        <button type="button" className="btn btn-outline btn-sm" onClick={onExplore}>
          Browse Courses
        </button>
      </div>

      {compared.length === 0 ? (
        <EmptyState
          icon={Scale}
          title="No courses selected for comparison"
          description="Click the Compare button on up to 3 course cards to evaluate them side by side."
          actionLabel="Explore Courses"
          onAction={onExplore}
        />
      ) : (
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Attribute</th>
                {compared.map((c) => (
                  <th key={c.id} style={{ minWidth: 220 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                      <span>{c.title}</span>
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        aria-label={`Remove ${c.title} from comparison`}
                        onClick={() => onRemoveCompare(c.id)}
                      >
                        <X size={14} />
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Learning Mode</strong></td>
                {compared.map((c) => <td key={c.id}>{c.mode}</td>)}
              </tr>
              <tr>
                <td><strong>Difficulty Level</strong></td>
                {compared.map((c) => <td key={c.id}>{c.level}</td>)}
              </tr>
              <tr>
                <td><strong>Duration & Schedule</strong></td>
                {compared.map((c) => <td key={c.id}>{c.duration} ({c.schedule})</td>)}
              </tr>
              <tr>
                <td><strong>Next Cohort</strong></td>
                {compared.map((c) => <td key={c.id}>{c.nextBatch}</td>)}
              </tr>
              <tr>
                <td><strong>Language</strong></td>
                {compared.map((c) => <td key={c.id}>{c.language}</td>)}
              </tr>
              <tr>
                <td><strong>Total Fee (incl. 18% GST)</strong></td>
                {compared.map((c) => (
                  <td key={c.id} className="tabular-nums">
                    <strong>{formatINR(calcPricing(c.baseFee).total)}</strong>
                    {c.emiFrom > 0 && <div style={{ fontSize: 'var(--fs-caption)', color: 'var(--text-muted)' }}>EMI from {formatINR(c.emiFrom)}/mo</div>}
                  </td>
                ))}
              </tr>
              <tr>
                <td><strong>Lead Mentor</strong></td>
                {compared.map((c) => <td key={c.id}>{c.mentor.name}</td>)}
              </tr>
              <tr>
                <td><strong>Actions</strong></td>
                {compared.map((c) => (
                  <td key={c.id}>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button type="button" className="btn btn-outline btn-sm" onClick={() => onOpenCourse(c.id)}>Details</button>
                      <button type="button" className="btn btn-primary btn-sm" onClick={() => onStartEnrol(c.id)}>Enrol</button>
                    </div>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export function CourseDetailsView({
  course,
  lang,
  isWishlisted,
  onToggleWishlist,
  onStartEnrol,
  onBack,
  t,
}) {
  const [openWeek, setOpenWeek] = useState(0);
  const [waitlistOpen, setWaitlistOpen] = useState(false);
  const [waitlistSent, setWaitlistSent] = useState(false);

  if (!course) {
    return (
      <div className="container section-block">
        <EmptyState
          icon={SearchX}
          title="Course not found"
          description="The requested course may have been moved or unpublished."
          actionLabel={t.backToCourses}
          onAction={onBack}
        />
      </div>
    );
  }

  const { base, gst, total } = calcPricing(course.baseFee);
  const isFull = course.seatsFilled >= course.seatsTotal;
  const title = lang === 'hi' && course.titleHi ? course.titleHi : course.title;
  const cat = lang === 'hi' && course.categoryHi ? course.categoryHi : course.category;
  const outcomes = lang === 'hi' && course.outcomesHi ? course.outcomesHi : course.outcomes;

  return (
    <div className="container section-block has-mobile-cta">
      <button type="button" className="btn btn-ghost btn-sm" onClick={onBack} style={{ marginBottom: 16 }}>
        <ArrowLeft size={16} /> {t.backToCourses}
      </button>

      <div className="details-layout">
        <div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
            <span className={`badge ${course.mode === 'Live Cohort' ? 'badge-live' : 'badge-self'}`}>
              {course.mode === 'Live Cohort' ? <Video size={14} /> : <BookOpen size={14} />}
              {course.mode === 'Live Cohort' ? t.liveBadge : t.selfBadge}
            </span>
            <span className="badge badge-neutral">{cat}</span>
            <span className="badge badge-neutral">{course.level}</span>
            <span className="badge badge-neutral">
              <Globe size={13} /> {course.language}
            </span>
          </div>

          <h1 style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', marginBottom: 12 }}>{title}</h1>

          <div className="course-meta" style={{ marginBottom: 24 }}>
            <span>
              <Star size={16} fill="#d97706" color="#d97706" /> <strong>{course.rating}</strong> ({course.reviewsCount} reviews)
            </span>
            <span><Clock size={16} /> {course.duration}</span>
            <span><Calendar size={16} /> {course.schedule}</span>
          </div>

          {isFull && (
            <AlertBanner tone="warning" title="Current cohort is full">
              All {course.seatsTotal} seats for the {course.nextBatch} batch are filled. Join the priority waitlist to get notified first when the next batch opens.
            </AlertBanner>
          )}

          <div className="card" style={{ padding: 24, marginBottom: 24 }}>
            <h2 style={{ fontSize: '1.25rem', marginBottom: 14 }}>{t.whatYouLearn}</h2>
            <div className="grid-2" style={{ gap: 12 }}>
              {outcomes.map((item, idx) => (
                <div key={idx} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <CheckCircle2 size={18} color="var(--secondary-700)" style={{ flexShrink: 0, marginTop: 3 }} />
                  <span style={{ fontSize: 'var(--fs-sm)' }}>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: 24 }}>
            <h2 style={{ fontSize: '1.25rem', marginBottom: 12 }}>{t.syllabusTitle}</h2>
            {course.syllabus.map((mod, idx) => {
              const isOpen = openWeek === idx;
              const modTitle = lang === 'hi' && mod.titleHi ? mod.titleHi : `${mod.week}: ${mod.title}`;
              return (
                <div key={idx} className="accordion-item">
                  <button
                    type="button"
                    className="accordion-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenWeek(isOpen ? -1 : idx)}
                  >
                    <span>{modTitle}</span>
                    {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </button>
                  {isOpen && <div className="accordion-body">{mod.topics}</div>}
                </div>
              );
            })}
          </div>

          <div className="card" style={{ padding: 20 }}>
            <h3 style={{ marginBottom: 8 }}>Lead Mentor</h3>
            <div style={{ fontWeight: 700 }}>{course.mentor.name}</div>
            <div style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-muted)' }}>{course.mentor.role}</div>
          </div>
        </div>

        <aside className="card sticky-summary" aria-label="Course fee and enrolment summary">
          <div style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-muted)' }}>Next Batch: {course.nextBatch}</div>
          <div className="price-main tabular-nums" style={{ fontSize: '1.75rem', margin: '4px 0' }}>{formatINR(total)}</div>
          <div style={{ fontSize: 'var(--fs-caption)', color: 'var(--text-muted)', marginBottom: 16 }}>
            {t.inclGst}
            {course.emiFrom > 0 ? ` • ${t.emiPrefix} ${formatINR(course.emiFrom)}/mo` : ''}
          </div>

          <div style={{ marginBottom: 16 }}>
            <div className="fee-row"><span>{t.baseFeeLabel}</span><span className="tabular-nums">{formatINR(base)}</span></div>
            <div className="fee-row"><span>{t.gstLabel}</span><span className="tabular-nums">{formatINR(gst)}</span></div>
            <div className="fee-row total"><span>{t.totalPayable}</span><span className="tabular-nums">{formatINR(total)}</span></div>
          </div>

          <div style={{ marginBottom: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--fs-caption)', marginBottom: 6 }}>
              <span>Batch Seat Availability</span>
              <strong className="tabular-nums">
                {Math.max(0, course.seatsTotal - course.seatsFilled)} of {course.seatsTotal} left
              </strong>
            </div>
            <ProgressBar value={course.seatsFilled} max={course.seatsTotal} />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {isFull ? (
              <button type="button" className="btn btn-secondary btn-lg btn-full" onClick={() => { setWaitlistSent(false); setWaitlistOpen(true); }}>
                {t.joinWaitlist}
              </button>
            ) : (
              <button type="button" className="btn btn-primary btn-lg btn-full" onClick={() => onStartEnrol(course.id)}>
                {t.enrolNow} <ArrowRight size={18} />
              </button>
            )}

            <button type="button" className="btn btn-outline btn-full" onClick={() => onToggleWishlist(course.id)}>
              <Heart size={16} fill={isWishlisted ? '#dc2626' : 'none'} color={isWishlisted ? '#dc2626' : 'currentColor'} />
              <span>{isWishlisted ? t.savedWishlist : t.saveWishlist}</span>
            </button>
          </div>

          <div style={{ marginTop: 16, paddingTop: 14, borderTop: '1px solid var(--border-muted)', fontSize: 'var(--fs-caption)', color: 'var(--text-muted)', display: 'flex', gap: 8, alignItems: 'center' }}>
            <ShieldCheck size={16} color="var(--secondary-700)" style={{ flexShrink: 0 }} />
            <span>{t.refundNote}</span>
          </div>
        </aside>
      </div>

      <div className="mobile-sticky-cta">
        <div>
          <div className="tabular-nums" style={{ fontWeight: 700, fontSize: '1.125rem' }}>{formatINR(total)}</div>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{t.inclGst}</div>
        </div>
        <button type="button" className="btn btn-primary" onClick={() => (isFull ? setWaitlistOpen(true) : onStartEnrol(course.id))}>
          {isFull ? t.joinWaitlist : t.enrolNow}
        </button>
      </div>

      <ModalDialog isOpen={waitlistOpen} title={`Join Waitlist — ${title}`} onClose={() => setWaitlistOpen(false)}>
        {waitlistSent ? (
          <AlertBanner tone="success" title="Added to priority waitlist">
            Our coordinator team will notify you as soon as a seat opens or the next cohort dates are announced.
          </AlertBanner>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setWaitlistSent(true); }}>
            <div className="field-group">
              <label className="field-label" htmlFor="wl-email">Email Address *</label>
              <input id="wl-email" type="email" required className="field-input" placeholder="you@example.com" />
            </div>
            <button type="submit" className="btn btn-primary btn-full">Notify Me When Seats Open</button>
          </form>
        )}
      </ModalDialog>
    </div>
  );
}
