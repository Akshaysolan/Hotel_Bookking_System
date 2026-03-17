import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, Heart, Calendar, User, LogOut, Sun, Moon, Waves, Trees, Star, ChevronDown, Settings } from 'lucide-react';
import { useApp } from '../../context/AppContext.jsx';
import './Navbar.css';

const THEMES = [
  { id: 'light', label: 'Light', icon: Sun },
  { id: 'dark', label: 'Dark', icon: Moon },
  { id: 'ocean', label: 'Ocean', icon: Waves },
  { id: 'forest', label: 'Forest', icon: Trees },
  { id: 'midnight', label: 'Midnight', icon: Star },
];

export default function Navbar() {
  const { currentUser, logout, theme, setTheme, wishlist } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [themeOpen, setThemeOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const profileRef = useRef();
  const themeRef = useRef();

  useEffect(() => {
    const handler = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false);
      if (themeRef.current && !themeRef.current.contains(e.target)) setThemeOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [location]);

  const handleLogout = () => { logout(); navigate('/'); setProfileOpen(false); };
  const ThemeIcon = THEMES.find(t => t.id === theme)?.icon || Sun;

  return (
    <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="navbar-inner">
        {/* Logo */}
        <Link to="/" className="navbar-logo">
          <span className="logo-icon">✦</span>
          <span className="logo-text">LuxeStay</span>
        </Link>

        {/* Desktop Nav */}
        <div className="navbar-links hide-mobile">
          <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>Home</Link>
          <Link to="/hotels" className={`nav-link ${location.pathname === '/hotels' ? 'active' : ''}`}>Hotels</Link>
          {currentUser && (
            <>
              <Link to="/my-bookings" className={`nav-link ${location.pathname === '/my-bookings' ? 'active' : ''}`}>Bookings</Link>
            </>
          )}
        </div>

        {/* Right Side */}
        <div className="navbar-actions">
          {/* Theme Picker */}
          <div ref={themeRef} className="theme-picker">
            <button className="icon-btn" onClick={() => setThemeOpen(!themeOpen)} title="Change theme">
              <ThemeIcon size={18} />
            </button>
            {themeOpen && (
              <div className="theme-dropdown animate-scale">
                <p className="dropdown-label">Theme</p>
                {THEMES.map(t => {
                  const Icon = t.icon;
                  return (
                    <button
                      key={t.id}
                      className={`theme-option ${theme === t.id ? 'active' : ''}`}
                      onClick={() => { setTheme(t.id); setThemeOpen(false); }}
                    >
                      <Icon size={15} />
                      {t.label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {currentUser ? (
            <>
              {/* Wishlist */}
              <Link to="/wishlist" className="icon-btn" title="Wishlist">
                <Heart size={18} />
                {wishlist.length > 0 && <span className="badge-dot">{wishlist.length}</span>}
              </Link>

              {/* Profile Dropdown */}
              <div ref={profileRef} className="profile-picker">
                <button className="profile-btn" onClick={() => setProfileOpen(!profileOpen)}>
                  <div className="avatar-sm">{currentUser.name[0]}</div>
                  <span className="hide-mobile">{currentUser.name.split(' ')[0]}</span>
                  <ChevronDown size={14} />
                </button>
                {profileOpen && (
                  <div className="profile-dropdown animate-scale">
                    <div className="dropdown-user-info">
                      <div className="avatar-md">{currentUser.name[0]}</div>
                      <div>
                        <p className="dropdown-name">{currentUser.name}</p>
                        <p className="dropdown-email">{currentUser.email}</p>
                        {currentUser.role === 'admin' && <span className="badge badge-accent" style={{ fontSize: 11 }}>Admin</span>}
                      </div>
                    </div>
                    <div className="dropdown-divider" />
                    <Link to="/profile" className="dropdown-item" onClick={() => setProfileOpen(false)}><User size={15} /> Profile</Link>
                    <Link to="/my-bookings" className="dropdown-item" onClick={() => setProfileOpen(false)}><Calendar size={15} /> My Bookings</Link>
                    <Link to="/wishlist" className="dropdown-item" onClick={() => setProfileOpen(false)}><Heart size={15} /> Wishlist</Link>
                    {currentUser.role === 'admin' && (
                      <>
                        <div className="dropdown-divider" />
                        <Link to="/admin" className="dropdown-item accent" onClick={() => setProfileOpen(false)}><Settings size={15} /> Admin Panel</Link>
                      </>
                    )}
                    <div className="dropdown-divider" />
                    <button className="dropdown-item danger" onClick={handleLogout}><LogOut size={15} /> Sign Out</button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <Link to="/login" className="btn btn-primary btn-sm">Sign In</Link>
          )}

          {/* Mobile menu toggle */}
          <button className="icon-btn mobile-menu-btn" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="mobile-nav animate-fade">
          <Link to="/" className="mobile-nav-link">Home</Link>
          <Link to="/hotels" className="mobile-nav-link">Hotels</Link>
          {currentUser && (
            <>
              <Link to="/my-bookings" className="mobile-nav-link">My Bookings</Link>
              <Link to="/wishlist" className="mobile-nav-link">Wishlist</Link>
              <Link to="/profile" className="mobile-nav-link">Profile</Link>
              {currentUser.role === 'admin' && <Link to="/admin" className="mobile-nav-link">Admin Panel</Link>}
            </>
          )}
          <div className="mobile-theme-row">
            {THEMES.map(t => {
              const Icon = t.icon;
              return (
                <button key={t.id} className={`theme-chip ${theme === t.id ? 'active' : ''}`} onClick={() => setTheme(t.id)}>
                  <Icon size={14} />
                  {t.label}
                </button>
              );
            })}
          </div>
          {!currentUser && (
            <Link to="/login" className="btn btn-primary" style={{ margin: '8px 16px', justifyContent: 'center' }}>Sign In</Link>
          )}
          {currentUser && (
            <button className="mobile-nav-link danger" onClick={handleLogout}><LogOut size={15} /> Sign Out</button>
          )}
        </div>
      )}
    </nav>
  );
}
