import React, { useState, useContext } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import { GLOBAL_TRANSLATIONS } from "../translations";

// ─────────────────────────────────────────────
// Theme Toggle — animated sun/moon pill button
// ─────────────────────────────────────────────
function ThemeToggle({ isLight, toggleTheme }) {
  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle theme"
      title={isLight ? "Switch to Dark Mode" : "Switch to Light Mode"}
      className="relative flex items-center gap-2 px-3 py-1.5 rounded-full border text-[10px] font-bold uppercase tracking-wider cursor-pointer bg-[var(--color-theme-bg)] border-[var(--color-theme-border)] text-[var(--color-theme-text)] hover:text-[var(--color-theme-primary)] hover:border-[var(--color-theme-primary)]/40"
    >
      <span className="text-sm">{isLight ? "🌙" : "☀️"}</span>
      <span className="hidden sm:inline">{isLight ? "Dark" : "Light"}</span>
    </button>
  );
}

// ─────────────────────────────────────────────
// Admin Navbar
// ─────────────────────────────────────────────
function AdminNavbar({ user, logoutUser, navigate, isLight, toggleTheme, lang, setLang }) {
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="bg-[var(--color-theme-surface)] border-b border-[var(--color-theme-border)] text-[var(--color-theme-text)] sticky top-0 z-50">
      {/* Accent top bar */}
      <div className="h-[3px] bg-[var(--color-theme-primary)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Brand */}
          <Link to="/admin" className="flex items-center gap-2">
            <span className="text-lg font-black tracking-tight text-[var(--color-theme-text)]">
              Colorlib<span className="text-[var(--color-theme-primary)]">Admin</span>
            </span>
            <span className="px-2 py-0.5 rounded bg-red-500/10 text-red-500 text-[9px] font-bold uppercase tracking-wider">
              Admin
            </span>
          </Link>

          {/* Right */}
          <div className="flex items-center gap-4">
            <ThemeToggle isLight={isLight} toggleTheme={toggleTheme} />

            {/* Language Picker */}
            <div className="relative">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="text-[10px] font-black uppercase tracking-wider hover:text-[var(--color-theme-primary)] cursor-pointer flex items-center gap-1 text-[var(--color-theme-text-muted)]"
              >
                <span>{lang}</span>
                <span className="text-[8px] opacity-60">▼</span>
              </button>

              {langOpen && (
                <div className="absolute right-0 mt-2 w-32 rounded-lg border shadow-xl z-50 p-1 text-[10px] text-left font-bold bg-[var(--color-theme-surface)] border-[var(--color-theme-border)] text-[var(--color-theme-text)]">
                  {[
                    { code: "en", name: "English" },
                    { code: "es", name: "Español" },
                    { code: "fr", name: "Français" },
                    { code: "de", name: "Deutsch" }
                  ].map((l) => (
                    <button
                      key={l.code}
                      onClick={() => { setLang(l.code); setLangOpen(false); }}
                      className="w-full px-2 py-1.5 rounded text-left hover:text-[var(--color-theme-primary)] hover:bg-[var(--color-theme-bg)] flex justify-between items-center cursor-pointer"
                    >
                      <span>{l.name}</span>
                      {lang === l.code && <span className="text-[var(--color-theme-primary)]">✓</span>}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <Link
              to={location.pathname === "/admin" ? "/dashboard" : "/admin"}
              className="hidden sm:inline-block text-xs font-bold uppercase tracking-wider text-[var(--color-theme-text-muted)] hover:text-[var(--color-theme-primary)]"
            >
              {location.pathname === "/admin" ? "View Site" : "Admin Panel"}
            </Link>

            {/* Profile Dropdown */}
            <div className="relative">
              <button
                onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                className="flex items-center gap-2 text-xs font-bold cursor-pointer text-[var(--color-theme-text)] hover:text-[var(--color-theme-primary)]"
              >
                <span>{user.name}</span>
                <span className="text-[10px] opacity-50">▼</span>
              </button>

              {profileMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 rounded-lg border shadow-xl z-50 p-2 text-xs text-left bg-[var(--color-theme-surface)] border-[var(--color-theme-border)] text-[var(--color-theme-text)]">
                  <div className="pb-2 border-b mb-1 border-[var(--color-theme-border)]">
                    <p className="font-bold">{user.name}</p>
                    <p className="text-[10px] text-[var(--color-theme-text-muted)] truncate">{user.email}</p>
                  </div>
                  <Link
                    to="/account"
                    onClick={() => setProfileMenuOpen(false)}
                    className="block py-1.5 hover:text-[var(--color-theme-primary)]"
                  >
                    My Account
                  </Link>
                  <button
                    onClick={() => { setProfileMenuOpen(false); logoutUser(); navigate("/"); }}
                    className="w-full text-left py-1.5 text-red-500 hover:text-red-400 border-t border-[var(--color-theme-border)] mt-1 pt-1.5 cursor-pointer font-bold"
                  >
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

// ─────────────────────────────────────────────
// Regular User Navbar
// ─────────────────────────────────────────────
export default function CustomNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const { user, logoutUser, cart, favorites, designConfig, toggleTheme, lang, setLang, togglePremium } = useContext(AppContext);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logoutUser();
    navigate("/");
  };

  const isLight = designConfig?.theme === "light";

  if (user?.role === "admin") {
    return (
      <AdminNavbar
        user={user}
        logoutUser={logoutUser}
        navigate={navigate}
        isLight={isLight}
        toggleTheme={toggleTheme}
        lang={lang}
        setLang={setLang}
      />
    );
  }

  const isDashboardActive = location.pathname === "/" || location.pathname === "/dashboard";
  const isDesignActive = location.pathname === "/design";
  const isDocsActive = location.pathname === "/docs";
  const isStructuresActive = location.pathname === "/structures";

  const t = GLOBAL_TRANSLATIONS[lang]?.navbar || GLOBAL_TRANSLATIONS.en.navbar;

  const getLinkClass = (isActive) => {
    if (isActive) {
      return "text-xs uppercase tracking-wider font-extrabold text-[var(--color-theme-primary)]";
    }
    return "text-xs uppercase tracking-wider font-bold text-[var(--color-theme-text-muted)] hover:text-[var(--color-theme-primary)]";
  };

  return (
    <nav className="bg-[var(--color-theme-surface)] border-b border-[var(--color-theme-border)] text-[var(--color-theme-text)] sticky top-0 z-50">
      {/* Accent top bar */}
      <div className="h-[3px] bg-[var(--color-theme-primary)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo / Brand */}
          <div className="flex items-center">
            <Link to="/" className="text-xl font-black tracking-tight flex items-center gap-0.5">
              <span className="text-[var(--color-theme-text)]">Colorlib</span>
              <span className="text-[var(--color-theme-primary)]">Pro</span>
            </Link>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-7">
            <Link to="/" className={getLinkClass(isDashboardActive)}>
              {user ? t.dashboard : t.home}
            </Link>
            {user && (
              <Link to="/design" className={getLinkClass(isDesignActive)}>
                {t.designTool}
              </Link>
            )}
            <Link to="/docs" className={getLinkClass(isDocsActive)}>
              {t.docs}
            </Link>
            <Link to="/structures" className={getLinkClass(isStructuresActive)}>
              {t.structures}
            </Link>
          </div>

          {/* Desktop Right Side */}
          <div className="hidden md:flex items-center space-x-5">

            {/* Theme Toggle */}
            <ThemeToggle isLight={isLight} toggleTheme={toggleTheme} />

            {/* Language Picker */}
            <div className="relative">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="text-[10px] font-black uppercase tracking-wider hover:text-[var(--color-theme-primary)] cursor-pointer flex items-center gap-1 text-[var(--color-theme-text-muted)]"
              >
                <span>{lang}</span>
                <span className="text-[8px] opacity-60">▼</span>
              </button>

              {langOpen && (
                <div className="absolute right-0 mt-2 w-32 rounded-lg border shadow-xl z-50 p-1 text-[10px] text-left font-bold bg-[var(--color-theme-surface)] border-[var(--color-theme-border)] text-[var(--color-theme-text)]">
                  {[
                    { code: "en", name: "English" },
                    { code: "es", name: "Español" },
                    { code: "fr", name: "Français" },
                    { code: "de", name: "Deutsch" }
                  ].map((l) => (
                    <button
                      key={l.code}
                      onClick={() => { setLang(l.code); setLangOpen(false); }}
                      className="w-full px-2 py-1.5 rounded text-left hover:text-[var(--color-theme-primary)] hover:bg-[var(--color-theme-bg)] flex justify-between items-center cursor-pointer"
                    >
                      <span>{l.name}</span>
                      {lang === l.code && <span className="text-[var(--color-theme-primary)]">✓</span>}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {user ? (
              <>
                {/* Favorites */}
                <Link to="/favorites" className={`${getLinkClass(location.pathname === "/favorites")} flex items-center gap-1.5`}>
                  <span>Favorites</span>
                  <span className="bg-red-500/10 text-red-500 text-[10px] font-bold px-1.5 rounded border border-red-500/15">
                    {favorites.length}
                  </span>
                </Link>

                {/* Cart */}
                <Link to="/basket" className={`${getLinkClass(location.pathname === "/basket")} flex items-center gap-1.5`}>
                  <span>Cart</span>
                  <span className="bg-[var(--color-theme-primary)]/10 text-[var(--color-theme-primary)] text-[10px] font-bold px-1.5 rounded border border-[var(--color-theme-primary)]/20">
                    {cart.length}
                  </span>
                </Link>

                {/* Profile menu */}
                <div className="relative flex items-center gap-2 border-l border-[var(--color-theme-border)] pl-4">
                  <button
                    onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                    className="flex items-center gap-1.5 text-xs font-bold cursor-pointer text-[var(--color-theme-text)] hover:text-[var(--color-theme-primary)]"
                  >
                    <span>{user.name}</span>
                    <span className="text-[9px] opacity-50">▼</span>
                  </button>

                  {profileMenuOpen && (
                    <div className="absolute right-0 mt-36 w-52 rounded-lg border shadow-xl z-50 p-2 text-xs text-left bg-[var(--color-theme-surface)] border-[var(--color-theme-border)] text-[var(--color-theme-text)]">
                      <div className="pb-2 border-b mb-1 border-[var(--color-theme-border)]">
                        <p className="font-bold">{user.name}</p>
                        <p className="text-[10px] text-[var(--color-theme-text-muted)] truncate">{user.email}</p>
                        <span className={`inline-block mt-1 text-[9px] font-bold px-2 py-0.5 rounded ${user.isPremium ? "bg-amber-500/10 text-amber-500 border border-amber-500/20" : "bg-[var(--color-theme-bg)] text-[var(--color-theme-text-muted)] border border-[var(--color-theme-border)]"}`}>
                          {user.isPremium ? "⭐ Premium" : "Free Plan"}
                        </span>
                      </div>
                      <Link
                        to="/account"
                        onClick={() => setProfileMenuOpen(false)}
                        className="block py-1.5 hover:text-[var(--color-theme-primary)]"
                      >
                        Account Settings
                      </Link>
                      <button
                        onClick={() => { togglePremium(); setProfileMenuOpen(false); }}
                        className="w-full text-left py-1.5 hover:text-[var(--color-theme-primary)] cursor-pointer"
                      >
                        {user.isPremium ? "Simulate Free" : "Simulate Premium"}
                      </button>
                      <button
                        onClick={() => { setProfileMenuOpen(false); handleLogout(); }}
                        className="w-full text-left py-1.5 text-red-500 hover:text-red-400 border-t border-[var(--color-theme-border)] mt-1 pt-1.5 cursor-pointer font-bold"
                      >
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <Link
                to="/login"
                className="px-5 py-2 bg-[var(--color-theme-primary)] hover:bg-[var(--color-theme-primary-hover)] text-white text-xs font-bold uppercase tracking-wider rounded-lg hover:scale-[1.03]"
              >
                Get Started
              </Link>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center gap-3">
            <ThemeToggle isLight={isLight} toggleTheme={toggleTheme} />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-1.5 border border-[var(--color-theme-border)] rounded-lg text-[var(--color-theme-text)]"
              aria-label="Toggle menu"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden p-4 space-y-3 border-t border-[var(--color-theme-border)] bg-[var(--color-theme-surface)]">
          <div className="flex flex-col gap-3">
            <Link to="/" onClick={() => setIsOpen(false)} className={getLinkClass(isDashboardActive)}>
              {user ? t.dashboard : t.home}
            </Link>
            {user && (
              <Link to="/design" onClick={() => setIsOpen(false)} className={getLinkClass(isDesignActive)}>
                {t.designTool}
              </Link>
            )}
            <Link to="/docs" onClick={() => setIsOpen(false)} className={getLinkClass(isDocsActive)}>
              {t.docs}
            </Link>
            <Link to="/structures" onClick={() => setIsOpen(false)} className={getLinkClass(isStructuresActive)}>
              {t.structures}
            </Link>
          </div>

          <div className="pt-3 border-t border-[var(--color-theme-border)] flex flex-col gap-2.5">
            {user ? (
              <>
                <Link to="/favorites" onClick={() => setIsOpen(false)} className="flex justify-between items-center text-xs font-bold uppercase tracking-wider text-[var(--color-theme-text-muted)]">
                  <span>Favorites</span>
                  <span className="bg-red-500/10 text-red-500 px-1.5 py-0.5 rounded text-[10px]">{favorites.length}</span>
                </Link>
                <Link to="/basket" onClick={() => setIsOpen(false)} className="flex justify-between items-center text-xs font-bold uppercase tracking-wider text-[var(--color-theme-text-muted)]">
                  <span>Cart</span>
                  <span className="bg-[var(--color-theme-primary)]/10 text-[var(--color-theme-primary)] px-1.5 py-0.5 rounded text-[10px]">{cart.length}</span>
                </Link>
                <div className="pt-3 border-t border-[var(--color-theme-border)] flex justify-between items-center">
                  <Link to="/account" onClick={() => setIsOpen(false)} className="text-xs font-bold text-[var(--color-theme-text)] hover:text-[var(--color-theme-primary)]">
                    {user.name}
                  </Link>
                  <button
                    onClick={() => { setIsOpen(false); handleLogout(); }}
                    className="text-xs font-bold text-red-500 cursor-pointer"
                  >
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="block w-full py-2.5 bg-[var(--color-theme-primary)] hover:bg-[var(--color-theme-primary-hover)] text-white text-xs font-bold uppercase tracking-wider rounded-lg text-center"
              >
                Get Started
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}