import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Hotel, CalendarCheck, Users, DollarSign, TrendingUp, Clock, CheckCircle, XCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext.jsx';
import { HOTELS, ROOMS, USERS_DB } from '../../data/hotels.js';
import '../../components/admin/AdminLayout.css';

export default function AdminDashboard() {
  const { bookings, updateBookingStatus } = useApp();
  const navigate = useNavigate();

  const totalRevenue = bookings.filter(b => b.status === 'confirmed').reduce((s, b) => s + (b.totalPrice || 0), 0);
  const pending = bookings.filter(b => b.status === 'pending');
  const confirmed = bookings.filter(b => b.status === 'confirmed');
  const cancelled = bookings.filter(b => b.status === 'cancelled');

  const recentBookings = [...bookings].sort((a, b) => b.id - a.id).slice(0, 5);

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome back! Here's what's happening today.</p>
        </div>
        <button className="btn btn-primary btn-sm" onClick={() => navigate('/admin/bookings')}>
          View All Bookings
        </button>
      </div>

      {/* STATS */}
      <div className="stats-cards">
        {[
          { icon: DollarSign, label: 'Total Revenue', value: `$${totalRevenue.toLocaleString()}`, change: '+12.5%' },
          { icon: CalendarCheck, label: 'Total Bookings', value: bookings.length, change: '+8.3%' },
          { icon: Hotel, label: 'Active Hotels', value: HOTELS.length, change: '+2' },
          { icon: Users, label: 'Registered Users', value: USERS_DB.filter(u => u.role === 'user').length, change: '+5.1%' },
        ].map(({ icon: Icon, label, value, change }) => (
          <div key={label} className="stat-card">
            <div className="stat-card-header">
              <div className="stat-card-icon"><Icon size={20} /></div>
              <span className="stat-card-change">{change}</span>
            </div>
            <div className="stat-card-value">{value}</div>
            <div className="stat-card-label">{label}</div>
          </div>
        ))}
      </div>

      <div className="dashboard-grid">
        {/* Recent Bookings */}
        <div className="dashboard-card">
          <div className="dashboard-card-header">
            <h3>Recent Bookings</h3>
            <button className="btn btn-ghost btn-sm" onClick={() => navigate('/admin/bookings')}>View All</button>
          </div>
          <div className="table-wrap">
            <table>
              <thead><tr>
                <th>Booking ID</th><th>Hotel</th><th>Amount</th><th>Status</th><th>Action</th>
              </tr></thead>
              <tbody>
                {recentBookings.map(b => {
                  const hotel = HOTELS.find(h => h.id === b.hotelId);
                  return (
                    <tr key={b.id}>
                      <td><code style={{ fontSize: 12 }}>{b.id}</code></td>
                      <td style={{ maxWidth: 160, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {hotel?.name || 'Unknown'}
                      </td>
                      <td><strong>${b.totalPrice?.toLocaleString()}</strong></td>
                      <td><span className={`badge badge-${b.status === 'confirmed' ? 'success' : b.status === 'pending' ? 'warning' : 'danger'}`}>{b.status}</span></td>
                      <td>
                        {b.status === 'pending' && (
                          <div style={{ display: 'flex', gap: 4 }}>
                            <button className="btn btn-sm" style={{ background: 'var(--success)', color: '#fff', padding: '4px 8px' }}
                              onClick={() => updateBookingStatus(b.id, 'confirmed')}>
                              <CheckCircle size={13} />
                            </button>
                            <button className="btn btn-sm" style={{ background: 'var(--danger)', color: '#fff', padding: '4px 8px' }}
                              onClick={() => updateBookingStatus(b.id, 'cancelled')}>
                              <XCircle size={13} />
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Booking Status */}
        <div className="dashboard-card">
          <div className="dashboard-card-header"><h3>Booking Overview</h3></div>
          <div className="overview-list">
            {[
              { label: 'Confirmed', count: confirmed.length, color: 'var(--success)', icon: CheckCircle },
              { label: 'Pending', count: pending.length, color: 'var(--warning)', icon: Clock },
              { label: 'Cancelled', count: cancelled.length, color: 'var(--danger)', icon: XCircle },
            ].map(({ label, count, color, icon: Icon }) => (
              <div key={label} className="overview-item">
                <div className="overview-icon" style={{ background: `color-mix(in srgb, ${color} 15%, transparent)`, color }}>
                  <Icon size={18} />
                </div>
                <div className="overview-info">
                  <strong>{count}</strong>
                  <span>{label}</span>
                </div>
                <div className="overview-bar-wrap">
                  <div className="overview-bar" style={{ width: `${bookings.length ? (count / bookings.length) * 100 : 0}%`, background: color }} />
                </div>
                <span className="overview-pct">{bookings.length ? Math.round((count / bookings.length) * 100) : 0}%</span>
              </div>
            ))}
          </div>

          <div className="dashboard-card-header" style={{ marginTop: 24 }}><h3>Top Hotels</h3></div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {HOTELS.slice(0, 4).map(h => (
              <div key={h.id} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <img src={h.images[0]} alt="" style={{ width: 44, height: 36, objectFit: 'cover', borderRadius: 6 }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{h.name}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-3)' }}>{h.location}</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 3, fontSize: 12, color: 'var(--warning)' }}>
                  ★ {h.rating}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
