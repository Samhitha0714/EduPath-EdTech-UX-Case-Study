import React, { useState, useEffect } from 'react';
import { Scale, ArrowRight } from 'lucide-react';
import {
  INITIAL_COURSES,
  INITIAL_ENROLMENTS,
  INITIAL_NOTIFICATIONS,
} from './data/mockCourses';
import { COPY } from './data/i18n';
import { loadStored, saveStored, clearEduPathStorage } from './utils/storage';
import { Navbar } from './components/Navbar';
import { AlertBanner } from './components/ui';
import {
  HomeView,
  CategoriesView,
  CourseListingView,
  CourseComparisonView,
  CourseDetailsView,
} from './components/StudentCatalogViews';
import {
  WishlistView,
  AuthView,
  EnrolmentView,
  ConfirmationView,
  StudentDashboardView,
  MyCoursesView,
  StudentNotificationsView,
  ProfileView,
} from './components/StudentPortalViews';
import { CoordinatorWorkspace } from './components/CoordinatorViews';

const DEFAULT_FILTERS = {
  category: '',
  mode: [],
  level: [],
  duration: [],
  language: [],
  budget: 'all',
};

const DEFAULT_USER = { name: 'Aarav Kulkarni', email: 'aarav.k@example.in', phone: '9876543210' };

export default function App() {
  const [portal, setPortal] = useState('student');
  const [route, setRoute] = useState('home');

  const [courses, setCourses] = useState(() => loadStored('edupath_courses_v1', INITIAL_COURSES));
  const [enrolments, setEnrolments] = useState(() => loadStored('edupath_enrolments_v1', INITIAL_ENROLMENTS));
  const [notifications, setNotifications] = useState(() => loadStored('edupath_notifications_v1', INITIAL_NOTIFICATIONS));
  const [wishlistIds, setWishlistIds] = useState(() => loadStored('edupath_wishlist_v1', ['c2']));
  const [compareIds, setCompareIds] = useState(() => loadStored('edupath_compare_v1', []));
  const [user, setUser] = useState(() => loadStored('edupath_user_v1', DEFAULT_USER));

  const [lang, setLang] = useState(() => loadStored('edupath_prefs_v1', { lang: 'en', lowVision: false }).lang);
  const [lowVision, setLowVision] = useState(() => loadStored('edupath_prefs_v1', { lang: 'en', lowVision: false }).lowVision);

  const [selectedCourseId, setSelectedCourseId] = useState('c1');
  const [latestEnrolment, setLatestEnrolment] = useState(null);
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('popular');
  const [toast, setToast] = useState(null);

  const t = COPY[lang] || COPY.en;

  useEffect(() => { saveStored('edupath_courses_v1', courses); }, [courses]);
  useEffect(() => { saveStored('edupath_enrolments_v1', enrolments); }, [enrolments]);
  useEffect(() => { saveStored('edupath_notifications_v1', notifications); }, [notifications]);
  useEffect(() => { saveStored('edupath_wishlist_v1', wishlistIds); }, [wishlistIds]);
  useEffect(() => { saveStored('edupath_compare_v1', compareIds); }, [compareIds]);
  useEffect(() => { saveStored('edupath_user_v1', user); }, [user]);
  useEffect(() => {
    saveStored('edupath_prefs_v1', { lang, lowVision });
    document.documentElement.setAttribute('data-low-vision', String(lowVision));
    document.documentElement.setAttribute('data-lang', lang);
  }, [lowVision, lang]);

  useEffect(() => {
    if (!toast) return undefined;
    const id = setTimeout(() => setToast(null), 3600);
    return () => clearTimeout(id);
  }, [toast]);

  const showToast = (tone, message) => setToast({ tone, message });

  const handleToggleWishlist = (courseId) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(courseId);
      showToast('info', exists ? 'Removed from Wishlist' : 'Saved to Wishlist');
      return exists ? prev.filter((id) => id !== courseId) : [...prev, courseId];
    });
  };

  const handleToggleCompare = (courseId) => {
    setCompareIds((prev) => {
      if (prev.includes(courseId)) return prev.filter((id) => id !== courseId);
      if (prev.length >= 3) {
        showToast('warning', 'You can compare up to 3 courses at once.');
        return prev;
      }
      return [...prev, courseId];
    });
  };

  const handleSwitchPortal = (nextPortal) => {
    setPortal(nextPortal);
    setRoute(nextPortal === 'coordinator' ? 'coord-dashboard' : 'home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (nextRoute) => {
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenCourse = (courseId) => {
    setSelectedCourseId(courseId);
    handleNavigate('course-details');
  };

  const handleStartEnrol = (courseId) => {
    setSelectedCourseId(courseId);
    handleNavigate('enrol');
  };

  const handleCompleteEnrolment = (payload) => {
    const newRecord = {
      id: `EP-2026-${1043 + enrolments.length}`,
      ...payload,
      paymentRef: `${payload.method.slice(0, 3).toUpperCase()}-${Math.floor(100000 + Math.random() * 899999)}`,
      date: '2026-11-26 Just now',
      status: 'Pending',
    };
    setEnrolments((prev) => [newRecord, ...prev]);
    setCourses((prev) =>
      prev.map((c) => (c.id === payload.courseId ? { ...c, seatsFilled: Math.min(c.seatsTotal, c.seatsFilled + 1) } : c))
    );
    setNotifications((prev) => [
      {
        id: `N-${Date.now().toString().slice(-3)}`,
        cohort: `${payload.courseTitle} (${payload.batch})`,
        subject: `Enrolment received: ${newRecord.id}`,
        message: 'Your payment is being verified by our Bangalore coordinator team.',
        channel: 'Email + SMS',
        recipients: 1,
        sentAt: 'Just now',
        status: 'Delivered',
        read: false,
      },
      ...prev,
    ]);
    setLatestEnrolment(newRecord);
    handleNavigate('confirmed');
  };

  const handleSaveCourse = (courseObj) => {
    setCourses((prev) => {
      const exists = prev.some((c) => c.id === courseObj.id);
      return exists ? prev.map((c) => (c.id === courseObj.id ? courseObj : c)) : [courseObj, ...prev];
    });
    showToast('success', `Course "${courseObj.title}" saved as ${courseObj.status}.`);
  };

  const handleTogglePublish = (courseId) => {
    setCourses((prev) =>
      prev.map((c) => (c.id === courseId ? { ...c, status: c.status === 'Published' ? 'Draft' : 'Published' } : c))
    );
    showToast('info', 'Course visibility updated.');
  };

  const handleDeleteCourse = (courseId) => {
    setCourses((prev) => prev.filter((c) => c.id !== courseId));
    setWishlistIds((prev) => prev.filter((id) => id !== courseId));
    setCompareIds((prev) => prev.filter((id) => id !== courseId));
    showToast('warning', 'Course deleted from catalog.');
  };

  const handleUpdateEnrolmentStatus = (enrolmentId, nextStatus) => {
    setEnrolments((prev) => prev.map((e) => (e.id === enrolmentId ? { ...e, status: nextStatus } : e)));
    const target = enrolments.find((e) => e.id === enrolmentId);
    if (target) {
      setNotifications((prev) => [
        {
          id: `N-${Date.now().toString().slice(-3)}`,
          cohort: `${target.courseTitle} (${target.batch})`,
          subject: `Status updated to ${nextStatus} for ${target.studentName}`,
          message: `Your enrolment (${enrolmentId}) is now marked ${nextStatus}.`,
          channel: 'Email + SMS',
          recipients: 1,
          sentAt: 'Just now',
          status: 'Delivered',
          read: false,
        },
        ...prev,
      ]);
    }
    showToast('success', `Enrolment ${enrolmentId} marked as ${nextStatus} & learner notified.`);
  };

  const handleSendNotification = (item) => {
    setNotifications((prev) => [
      { id: `N-${Date.now().toString().slice(-3)}`, ...item, sentAt: 'Just now', status: 'Delivered', read: false },
      ...prev,
    ]);
    showToast('success', 'Batch notification delivered.');
  };

  const handleResetDemo = () => {
    clearEduPathStorage();
    setCourses(INITIAL_COURSES);
    setEnrolments(INITIAL_ENROLMENTS);
    setNotifications(INITIAL_NOTIFICATIONS);
    setWishlistIds(['c2']);
    setCompareIds([]);
    setUser(DEFAULT_USER);
    setLang('en');
    setLowVision(false);
    showToast('info', 'Demo data restored to defaults.');
  };

  const selectedCourse = courses.find((c) => c.id === selectedCourseId);
  const studentEnrolments = enrolments.filter(
    (e) => e.email === user?.email || e.id === latestEnrolment?.id || e.status === 'Verified'
  );
  const unreadNotifs = notifications.filter((n) => !n.read).length;

  return (
    <div>
      <Navbar
        portal={portal}
        onSwitchPortal={handleSwitchPortal}
        route={route}
        onNavigate={handleNavigate}
        searchQuery={searchQuery}
        onSearchSubmit={(q) => {
          setSearchQuery(q);
          handleNavigate(q.trim() ? 'search' : 'courses');
        }}
        wishlistCount={wishlistIds.length}
        compareCount={compareIds.length}
        unreadNotifs={unreadNotifs}
        user={user}
        lang={lang}
        onToggleLang={() => setLang((l) => (l === 'en' ? 'hi' : 'en'))}
        lowVision={lowVision}
        onToggleLowVision={() => setLowVision((v) => !v)}
        t={t}
      />

      <main id="main-content">
        {portal === 'student' ? (
          <>
            {route === 'home' && (
              <HomeView
                courses={courses}
                lang={lang}
                wishlistIds={wishlistIds}
                compareIds={compareIds}
                onToggleWishlist={handleToggleWishlist}
                onToggleCompare={handleToggleCompare}
                onOpenCourse={handleOpenCourse}
                onApplyPreset={(preset) => {
                  setFilters({ ...DEFAULT_FILTERS, ...preset });
                  setSearchQuery('');
                  handleNavigate('courses');
                }}
                onSearchSubmit={(q) => {
                  setSearchQuery(q);
                  handleNavigate('search');
                }}
                t={t}
              />
            )}

            {route === 'categories' && (
              <CategoriesView
                courses={courses}
                onSelectCategory={(cat) => {
                  setFilters({ ...DEFAULT_FILTERS, category: cat });
                  setSearchQuery('');
                  handleNavigate('courses');
                }}
              />
            )}

            {(route === 'courses' || route === 'search') && (
              <CourseListingView
                courses={courses}
                filters={filters}
                onUpdateFilters={setFilters}
                onClearFilters={() => setFilters(DEFAULT_FILTERS)}
                searchQuery={searchQuery}
                onClearSearch={() => setSearchQuery('')}
                sortBy={sortBy}
                onSortChange={setSortBy}
                lang={lang}
                wishlistIds={wishlistIds}
                compareIds={compareIds}
                onToggleWishlist={handleToggleWishlist}
                onToggleCompare={handleToggleCompare}
                onOpenCourse={handleOpenCourse}
                t={t}
              />
            )}

            {route === 'compare' && (
              <CourseComparisonView
                courses={courses}
                compareIds={compareIds}
                onRemoveCompare={handleToggleCompare}
                onOpenCourse={handleOpenCourse}
                onStartEnrol={handleStartEnrol}
                onExplore={() => handleNavigate('courses')}
              />
            )}

            {route === 'course-details' && (
              <CourseDetailsView
                course={selectedCourse}
                lang={lang}
                isWishlisted={wishlistIds.includes(selectedCourseId)}
                onToggleWishlist={handleToggleWishlist}
                onStartEnrol={handleStartEnrol}
                onBack={() => handleNavigate('courses')}
                t={t}
              />
            )}

            {route === 'wishlist' && (
              <WishlistView
                courses={courses}
                wishlistIds={wishlistIds}
                onToggleWishlist={handleToggleWishlist}
                onOpenCourse={handleOpenCourse}
                onStartEnrol={handleStartEnrol}
                onExplore={() => handleNavigate('courses')}
                lang={lang}
                t={t}
              />
            )}

            {route === 'auth' && (
              <AuthView
                onLogin={(u) => {
                  setUser(u);
                  showToast('success', `Signed in as ${u.name}`);
                  handleNavigate('dashboard');
                }}
                onSwitchCoordinator={() => handleSwitchPortal('coordinator')}
              />
            )}

            {route === 'enrol' && (
              <EnrolmentView
                course={selectedCourse}
                user={user}
                lang={lang}
                onBackToCourse={() => handleNavigate('course-details')}
                onCompleteEnrolment={handleCompleteEnrolment}
                t={t}
              />
            )}

            {route === 'confirmed' && (
              <ConfirmationView
                enrolment={latestEnrolment}
                onGoMyCourses={() => handleNavigate('my-courses')}
                onExplore={() => handleNavigate('courses')}
                t={t}
              />
            )}

            {route === 'dashboard' && (
              <StudentDashboardView
                user={user}
                enrolments={studentEnrolments}
                wishlistCount={wishlistIds.length}
                onGoMyCourses={() => handleNavigate('my-courses')}
                onGoWishlist={() => handleNavigate('wishlist')}
                onExplore={() => handleNavigate('courses')}
              />
            )}

            {route === 'my-courses' && (
              <MyCoursesView enrolments={studentEnrolments} onExplore={() => handleNavigate('courses')} />
            )}

            {route === 'notifications' && (
              <StudentNotificationsView
                notifications={notifications}
                onMarkAllRead={() => setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))}
              />
            )}

            {route === 'profile' && (
              <ProfileView
                user={user}
                onUpdateUser={(u) => setUser(u)}
                onLogout={() => {
                  setUser(null);
                  showToast('info', 'Signed out.');
                  handleNavigate('auth');
                }}
                lang={lang}
                onToggleLang={() => setLang((l) => (l === 'en' ? 'hi' : 'en'))}
                lowVision={lowVision}
                onToggleLowVision={() => setLowVision((v) => !v)}
                onResetDemo={handleResetDemo}
              />
            )}
          </>
        ) : (
          <CoordinatorWorkspace
            courses={courses}
            enrolments={enrolments}
            notifications={notifications}
            activePage={route}
            onNavigate={handleNavigate}
            onSaveCourse={handleSaveCourse}
            onTogglePublish={handleTogglePublish}
            onDeleteCourse={handleDeleteCourse}
            onUpdateEnrolmentStatus={handleUpdateEnrolmentStatus}
            onSendNotification={handleSendNotification}
            onResetDemo={handleResetDemo}
            onSwitchToStudent={() => handleSwitchPortal('student')}
          />
        )}
      </main>

      {portal === 'student' && compareIds.length > 0 && route !== 'compare' && (
        <div className="compare-tray" role="region" aria-label="Course comparison bar">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 'var(--fs-sm)' }}>
            <Scale size={16} /> <strong>{compareIds.length}/3</strong> selected to compare
          </span>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => handleNavigate('compare')}>
            Compare Now <ArrowRight size={14} />
          </button>
        </div>
      )}

      {toast && (
        <div className="toast-fixed">
          <AlertBanner tone={toast.tone} onClose={() => setToast(null)}>
            {toast.message}
          </AlertBanner>
        </div>
      )}

      <footer className="site-footer">
        <div className="container" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12 }}>
          <span><strong>EduPath Academy (Fictional Bangalore Case Study)</strong> — Working React Prototype.</span>
          <span>Figma Design & Clickable Prototype remain separate internship deliverables.</span>
        </div>
      </footer>
    </div>
  );
}
