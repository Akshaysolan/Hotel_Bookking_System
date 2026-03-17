import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Mail, Phone, Calendar, Edit3, Save, X, LogOut, Settings } from 'lucide-react';
import { useApp } from '../../context/AppContext.jsx';
import { HOTELS } from '../../data/hotels.js';
import toast from 'react-hot-toast';
import './ProfilePage.css';

export default function ProfilePage() {
  const { currentUser, logout, bookings, wishlist } = useApp();
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: currentUser?.name || '', phone: currentUser?.phone || '', email: currentUser?.email || '' });

  const myBookings = bookings.filter(b => b.userId === currentUser?.id);
  const totalSpent = myBookings.filter(b => b.status === 'confirmed').reduce((sum, b) => sum + (b.totalPrice || 0), 0);

  const handleSave = () => {
    toast.success('Profile updated!');
    setEditing(false);
  };

  return (
    <div className="page profile-page">
      <div className="container">
        <div className="profile-layout">
          {/* LEFT - Profile Card */}
          <div className="profile-sidebar">
            <div className="profile-card">
              <div className="profile-avatar-lg">{currentUser?.name?.[0]}</div>
              <h2>{currentUser?.name}</h2>
              <p className="profile-email">{currentUser?.email}</p>
              {currentUser?.role === 'admin' && <span className="badge badge-accent" style={{ margin: '4px auto 0' }}>Admin</span>}
              <div className="profile-since">Member since {currentUser?.joined}</div>
              <div className="profile-stats">
                <div className="profile-stat">
                  <strong>{myBookings.length}</strong>
                  <span>Bookings</span>
                </div>
                <div className="profile-stat">
                  <strong>{wishlist.length}</strong>
                  <span>Wishlist</span>
                </div>
                <div className="profile-stat">
                  <strong>${totalSpent.toLocaleString()}</strong>
                  <span>Spent</span>
                </div>
              </div>
              <button className="btn btn-ghost btn-sm" style={{ width: '100%', marginTop: 8 }}
                onClick={() => { logout(); navigate('/'); }}>
                <LogOut size={15} /> Sign Out
              </button>
              {currentUser?.role === 'admin' && (
                <button className="btn btn-primary btn-sm" style={{ width: '100%', marginTop: 8 }}
                  onClick={() => navigate('/admin')}>
                  <Settings size={15} /> Admin Panel
                </button>
              )}
            </div>
          </div>

          {/* RIGHT */}
          <div className="profile-main">
            {/* Info Section */}
            <div className="profile-section">
              <div className="profile-section-header">
                <h3>Personal Information</h3>
                {!editing
                  ? <button className="btn btn-secondary btn-sm" onClick={() => setEditing(true)}><Edit3 size={14} /> Edit</button>
                  : (
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button className="btn btn-secondary btn-sm" onClick={() => setEditing(false)}><X size={14} /> Cancel</button>
                      <button className="btn btn-primary btn-sm" onClick={handleSave}><Save size={14} /> Save</button>
                    </div>
                  )
                }
              </div>
              <div className="profile-info-grid">
                {[
                  { icon: User, label: 'Full Name', key: 'name' },
                  { icon: Mail, label: 'Email Address', key: 'email' },
                  { icon: Phone, label: 'Phone', key: 'phone' },
                ].map(({ icon: Icon, label, key }) => (
                  <div key={key} className="profile-info-item">
                    <div className="profile-info-icon"><Icon size={16} /></div>
                    <div className="profile-info-content">
                      <label>{label}</label>
                      {editing
                        ? <input value={form[key]} onChange={e => setForm(p => ({ ...p, [key]: e.target.value }))} />
                        : <span>{currentUser?.[key] || '—'}</span>
                      }
                    </div>
                  </div>
                ))}
                <div className="profile-info-item">
                  <div className="profile-info-icon"><Calendar size={16} /></div>
                  <div className="profile-info-content">
                    <label>Member Since</label>
                    <span>{currentUser?.joined}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Bookings */}
            <div className="profile-section">
              <div className="profile-section-header">
                <h3>Recent Bookings</h3>
                <button className="btn btn-ghost btn-sm" onClick={() => navigate('/my-bookings')}>View All</button>
              </div>
              {myBookings.length === 0 ? (
                <p style={{ color: 'var(--text-3)', fontSize: 14 }}>No bookings yet.</p>
              ) : (
                <div className="recent-bookings">
                  {myBookings.slice(0, 3).map(booking => {
                    const hotel = HOTELS.find(h => h.id === booking.hotelId);
                    if (!hotel) return null;
                    return (
                      <div key={booking.id} className="recent-booking-item">
                        <img src={hotel.images[0]} alt={hotel.name} />
                        <div className="recent-booking-info">
                          <strong>{hotel.name}</strong>
                          <span>{booking.checkIn} → {booking.checkOut}</span>
                        </div>
                        <span className={`booking-status ${booking.status}`}>{booking.status}</span>
                        <strong className="recent-price">${booking.totalPrice?.toLocaleString()}</strong>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
