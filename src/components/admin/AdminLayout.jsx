import React, { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Hotel, CalendarCheck, Users, Settings, ChevronLeft, ChevronRight, LogOut, Sun, Moon, Waves, Trees, Star } from 'lucide-react';
import { useApp } from '../../context/AppContext.jsx';
import './AdminLayout.css';

const NAV = [
  { to: '/admin', icon: LayoutDashboard, label: 'Dashboard', end: true },
  { to: '/admin/hotels', icon: Hotel, label: 'Hotels' },
  { to: '/admin/bookings', icon: CalendarCheck, label: 'Bookings' },
  { to: '/admin/users', icon: Users, label: 'Users' },
  { to: '/admin/settings', icon: Settings, label: 'Settings' },
];

const THEMES = [
  { id: 'light', icon: Sun }, { id: 'dark', icon: Moon },
  { id: 'ocean', icon: Waves }, { id: 'forest', icon: Trees }, { id: 'midnight', icon: Star },
];

export default function AdminLayout() {
  const { currentUser, logout, theme, setTheme } = useApp();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className={`admin-layout ${collapsed ? 'collapsed' : ''}`}>
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="admin-sidebar-header">
          {!collapsed && <div className="admin-logo"><span>✦</span> LuxeStay</div>}
          <button className="collapse-btn" onClick={() => setCollapsed(!collapsed)}>
            {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>
        </div>

        <nav className="admin-nav">
          {NAV.map(({ to, icon: Icon, label, end }) => (
            <NavLink key={to} to={to} end={end} className={({ isActive }) => `admin-nav-link ${isActive ? 'active' : ''}`}>
              <Icon size={18} />
              {!collapsed && <span>{label}</span>}
            </NavLink>
          ))}
        </nav>

        {!collapsed && (
          <div className="admin-sidebar-footer">
            <div className="admin-theme-row">
              {THEMES.map(({ id, icon: Icon }) => (
                <button key={id} className={`admin-theme-btn ${theme === id ? 'active' : ''}`} onClick={() => setTheme(id)} title={id}>
                  <Icon size={14} />
                </button>
              ))}
            </div>
            <div className="admin-user">
              <div className="avatar-sm">{currentUser?.name?.[0]}</div>
              <div className="admin-user-info">
                <strong>{currentUser?.name}</strong>
                <span>Administrator</span>
              </div>
              <button className="icon-btn" onClick={() => { logout(); navigate('/'); }} title="Logout">
                <LogOut size={15} />
              </button>
            </div>
          </div>
        )}
      </aside>

      {/* Main Content */}
      <main className="admin-main">
        <div className="admin-topbar">
          <div />
          <div className="admin-topbar-right">
            <div className="avatar-sm">{currentUser?.name?.[0]}</div>
            <span style={{ fontSize: 14, fontWeight: 500 }}>{currentUser?.name}</span>
            <button className="btn btn-ghost btn-sm" onClick={() => navigate('/')} style={{ marginLeft: 8 }}>
              ← Back to Site
            </button>
          </div>
        </div>
        <div className="admin-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
