import React, { useState, useEffect } from 'react';
import {
  GraduationCap,
  Search,
  Heart,
  BookOpen,
  LayoutDashboard,
  User,
  Menu,
  X,
  Eye,
  Languages,
  Briefcase,
  LogIn,
  Bell,
  Scale,
} from 'lucide-react';

export function Navbar({
  portal,
  onSwitchPortal,
  route,
  onNavigate,
  searchQuery,
  onSearchSubmit,
  wishlistCount,
  compareCount,
  unreadNotifs,
  user,
  lang,
  onToggleLang,
  lowVision,
  onToggleLowVision,
  t,
}) {
  const [localSearch, setLocalSearch] = useState(searchQuery || '');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setLocalSearch(searchQuery || '');
  }, [searchQuery]);

  const handleSearch = (e) => {
    e.preventDefault();
    onSearchSubmit(localSearch);
    setMobileOpen(false);
  };

  const navTo = (target) => {
    onNavigate(target);
    setMobileOpen(false);
  };

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div className="proto-notice">
        <span>
          <strong>EduPath UX Prototype</strong> — {t.protoTag}
        </span>
        <button
          type="button"
          className="pill-toggle"
          onClick={() => onSwitchPortal(portal === 'student' ? 'coordinator' : 'student')}
          style={{ minHeight: 28, fontSize: 12 }}
        >
          <Briefcase size={13} />
          {portal === 'student' ? 'Switch to Coordinator Portal' : 'Switch to Student Portal'}
        </button>
      </div>

      <header className="top-header">
        <div className="top-header-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            <button
              type="button"
              className="brand-btn"
              onClick={() => (portal === 'student' ? navTo('home') : navTo('coord-dashboard'))}
            >
              <span className="brand-mark">
                <GraduationCap size={20} />
              </span>
              <span>{t.brand}</span>
            </button>
          </div>

          {portal === 'student' && (
            <>
              <nav className="nav-links" aria-label="Primary Student Navigation">
                <button type="button" className={`nav-link-btn ${route === 'home' ? 'active' : ''}`} onClick={() => navTo('home')}>
                  {t.navHome}
                </button>
                <button type="button" className={`nav-link-btn ${route === 'courses' || route === 'search' ? 'active' : ''}`} onClick={() => navTo('courses')}>
                  {t.navCourses}
                </button>
                <button type="button" className={`nav-link-btn ${route === 'categories' ? 'active' : ''}`} onClick={() => navTo('categories')}>
                  {t.navCategories}
                </button>
                <button type="button" className={`nav-link-btn ${route === 'compare' ? 'active' : ''}`} onClick={() => navTo('compare')}>
                  <Scale size={14} /> {t.navCompare} ({compareCount})
                </button>
                <button type="button" className={`nav-link-btn ${route === 'dashboard' ? 'active' : ''}`} onClick={() => navTo('dashboard')}>
                  <LayoutDashboard size={14} /> {t.navDashboard}
                </button>
                <button type="button" className={`nav-link-btn ${route === 'my-courses' ? 'active' : ''}`} onClick={() => navTo('my-courses')}>
                  <BookOpen size={14} /> {t.navMyCourses}
                </button>
              </nav>

              <form className="header-search" onSubmit={handleSearch} role="search">
                <Search size={16} className="header-search-icon" aria-hidden="true" />
                <input
                  type="search"
                  value={localSearch}
                  onChange={(e) => setLocalSearch(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  aria-label={t.searchPlaceholder}
                />
                {localSearch && (
                  <button
                    type="button"
                    className="header-clear-btn"
                    onClick={() => {
                      setLocalSearch('');
                      onSearchSubmit('');
                    }}
                    aria-label="Clear search"
                  >
                    <X size={14} />
                  </button>
                )}
              </form>
            </>
          )}

          <div className="header-actions">
            <button
              type="button"
              className={`pill-toggle desktop-only ${lang === 'hi' ? 'is-on' : ''}`}
              onClick={onToggleLang}
              aria-pressed={lang === 'hi'}
              title="Toggle English / Hindi"
            >
              <Languages size={14} />
              <span>{lang === 'en' ? 'EN / हिंदी' : 'हिंदी / EN'}</span>
            </button>

            <button
              type="button"
              className={`pill-toggle desktop-only ${lowVision ? 'is-on' : ''}`}
              onClick={onToggleLowVision}
              aria-pressed={lowVision}
              title="Toggle Low-Vision High-Contrast Mode"
            >
              <Eye size={14} />
              <span>{lowVision ? 'Low-Vision: ON' : 'Low-Vision'}</span>
            </button>

            {portal === 'student' && (
              <>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => navTo('notifications')}
                  aria-label={`${t.navNotifications} (${unreadNotifs} unread)`}
                >
                  <Bell size={17} />
                  {unreadNotifs > 0 && <span className="badge badge-warning tabular-nums">{unreadNotifs}</span>}
                </button>

                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => navTo('wishlist')}
                  aria-label={`${t.navWishlist} (${wishlistCount})`}
                >
                  <Heart size={17} />
                  <span className="badge badge-info tabular-nums">{wishlistCount}</span>
                </button>

                {user ? (
                  <button
                    type="button"
                    className="btn btn-outline btn-sm desktop-only"
                    onClick={() => navTo('profile')}
                  >
                    <User size={16} />
                    <span>{user.name.split(' ')[0]}</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn btn-primary btn-sm desktop-only"
                    onClick={() => navTo('auth')}
                  >
                    <LogIn size={16} />
                    <span>Log In</span>
                  </button>
                )}
              </>
            )}
          </div>
        </div>

        {mobileOpen && (
          <div className="mobile-drawer" role="region" aria-label="Mobile menu">
            {portal === 'student' && (
              <form onSubmit={handleSearch} style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
                <input
                  type="search"
                  className="field-input"
                  value={localSearch}
                  onChange={(e) => setLocalSearch(e.target.value)}
                  placeholder={t.searchPlaceholder}
                />
                <button type="submit" className="btn btn-primary btn-sm" aria-label="Submit search">
                  <Search size={16} />
                </button>
              </form>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {portal === 'student' ? (
                <>
                  <button type="button" className="btn btn-ghost" style={{ justifyContent: 'flex-start' }} onClick={() => navTo('home')}>{t.navHome}</button>
                  <button type="button" className="btn btn-ghost" style={{ justifyContent: 'flex-start' }} onClick={() => navTo('courses')}>{t.navCourses}</button>
                  <button type="button" className="btn btn-ghost" style={{ justifyContent: 'flex-start' }} onClick={() => navTo('categories')}>{t.navCategories}</button>
                  <button type="button" className="btn btn-ghost" style={{ justifyContent: 'flex-start' }} onClick={() => navTo('compare')}>{t.navCompare} ({compareCount})</button>
                  <button type="button" className="btn btn-ghost" style={{ justifyContent: 'flex-start' }} onClick={() => navTo('dashboard')}>{t.navDashboard}</button>
                  <button type="button" className="btn btn-ghost" style={{ justifyContent: 'flex-start' }} onClick={() => navTo('my-courses')}>{t.navMyCourses}</button>
                  <button type="button" className="btn btn-ghost" style={{ justifyContent: 'flex-start' }} onClick={() => navTo('notifications')}>{t.navNotifications} ({unreadNotifs})</button>
                  <button type="button" className="btn btn-ghost" style={{ justifyContent: 'flex-start' }} onClick={() => navTo('profile')}>{t.navProfile}</button>
                  <button type="button" className="btn btn-outline" onClick={() => navTo('auth')}>
                    {user ? `Account (${user.name})` : 'Log In / Register'}
                  </button>
                </>
              ) : (
                <button type="button" className="btn btn-outline" onClick={() => onSwitchPortal('student')}>
                  Back to Student Portal
                </button>
              )}

              <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                <button type="button" className={`pill-toggle ${lang === 'hi' ? 'is-on' : ''}`} onClick={onToggleLang}>
                  <Languages size={14} /> {lang === 'en' ? 'हिंदी' : 'English'}
                </button>
                <button type="button" className={`pill-toggle ${lowVision ? 'is-on' : ''}`} onClick={onToggleLowVision}>
                  <Eye size={14} /> Low-Vision
                </button>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
