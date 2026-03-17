import React, { useState } from 'react';
import { CheckCircle, XCircle, Clock, Search, Filter } from 'lucide-react';
import { HOTELS, ROOMS, USERS_DB } from '../../data/hotels.js';
import { useApp } from '../../context/AppContext.jsx';
import './AdminDashboard.css';

export default function AdminBookings() {
  const { bookings, updateBookingStatus } = useApp();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = bookings.filter(b => {
    const hotel = HOTELS.find(h => h.id === b.hotelId);
    const user = USERS_DB.find(u => u.id === b.userId);
    const matchSearch = !search ||
      b.id.toLowerCase().includes(search.toLowerCase()) ||
      hotel?.name?.toLowerCase().includes(search.toLowerCase()) ||
      user?.name?.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || b.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <h1>Bookings</h1>
          <p>{bookings.length} total bookings</p>
        </div>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'var(--bg-card)', border: '1.5px solid var(--border)', borderRadius: 'var(--radius-sm)', padding: '0 12px', flex: '1', minWidth: 200 }}>
          <Search size={15} style={{ color: 'var(--text-3)' }} />
          <input style={{ border: 'none', background: 'transparent', padding: '9px 0', fontSize: 14, color: 'var(--text)', outline: 'none', width: '100%' }}
            placeholder="Search by ID, hotel, guest..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          {['all', 'confirmed', 'pending', 'cancelled'].map(s => (
            <button key={s} className={`btn btn-sm ${statusFilter === s ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setStatusFilter(s)} style={{ textTransform: 'capitalize' }}>
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="table-wrap">
        <table>
          <thead><tr>
            <th>Booking ID</th><th>Guest</th><th>Hotel / Room</th><th>Dates</th><th>Guests</th><th>Total</th><th>Status</th><th>Actions</th>
          </tr></thead>
          <tbody>
            {filtered.map(b => {
              const hotel = HOTELS.find(h => h.id === b.hotelId);
              const room = ROOMS.find(r => r.id === b.roomId);
              const user = USERS_DB.find(u => u.id === b.userId);
              const nights = Math.round((new Date(b.checkOut) - new Date(b.checkIn)) / 86400000);
              return (
                <tr key={b.id}>
                  <td><code style={{ fontSize: 11, color: 'var(--text-3)' }}>{b.id}</code></td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{ width: 28, height: 28, borderRadius: 7, background: 'var(--accent)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 600 }}>
                        {user?.name?.[0] || '?'}
                      </div>
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 600 }}>{user?.name || b.userId}</div>
                        <div style={{ fontSize: 11, color: 'var(--text-3)' }}>{user?.email}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div style={{ fontSize: 13, fontWeight: 600, maxWidth: 180, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{hotel?.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-3)' }}>{room?.type}</div>
                  </td>
                  <td>
                    <div style={{ fontSize: 12 }}>{b.checkIn} → {b.checkOut}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-3)' }}>{nights} night{nights !== 1 ? 's' : ''}</div>
                  </td>
                  <td style={{ fontSize: 13 }}>{b.guests}</td>
                  <td><strong style={{ fontFamily: 'var(--font-display)', fontSize: 15 }}>${b.totalPrice?.toLocaleString()}</strong></td>
                  <td>
                    <span className={`badge badge-${b.status === 'confirmed' ? 'success' : b.status === 'pending' ? 'warning' : 'danger'}`}>
                      {b.status}
                    </span>
                  </td>
                  <td>
                    {b.status === 'pending' && (
                      <div style={{ display: 'flex', gap: 4 }}>
                        <button className="btn btn-sm" style={{ background: 'var(--success)', color: '#fff', padding: '5px 10px', gap: 4 }}
                          onClick={() => updateBookingStatus(b.id, 'confirmed')}>
                          <CheckCircle size={13} /> Confirm
                        </button>
                        <button className="btn btn-sm" style={{ background: 'var(--danger)', color: '#fff', padding: '5px 10px', gap: 4 }}
                          onClick={() => updateBookingStatus(b.id, 'cancelled')}>
                          <XCircle size={13} /> Reject
                        </button>
                      </div>
                    )}
                    {b.status === 'confirmed' && (
                      <button className="btn btn-secondary btn-sm"
                        onClick={() => updateBookingStatus(b.id, 'cancelled')}>
                        Cancel
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '40px 20px', color: 'var(--text-3)' }}>No bookings found</div>
        )}
      </div>
    </div>
  );
}
