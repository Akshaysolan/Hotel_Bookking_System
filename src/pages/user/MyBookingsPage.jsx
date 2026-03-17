import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, MapPin, BedDouble, X, Eye, Download } from 'lucide-react';
import { HOTELS, ROOMS } from '../../data/hotels.js';
import { useApp } from '../../context/AppContext.jsx';
import toast from 'react-hot-toast';
import './MyBookingsPage.css';

const STATUS_LABELS = { confirmed: 'Confirmed', pending: 'Pending', cancelled: 'Cancelled' };

export default function MyBookingsPage() {
  const navigate = useNavigate();
  const { currentUser, bookings, cancelBooking } = useApp();
  const [filter, setFilter] = useState('all');
  const [cancelId, setCancelId] = useState(null);

  const myBookings = bookings.filter(b => b.userId === currentUser?.id);
  const filtered = filter === 'all' ? myBookings : myBookings.filter(b => b.status === filter);

  const handleCancel = (id) => {
    cancelBooking(id);
    setCancelId(null);
    toast.success('Booking cancelled');
  };

  return (
    <div className="page my-bookings-page">
      <div className="container">
        <div className="page-header">
          <div>
            <h1>My Bookings</h1>
            <p>{myBookings.length} total booking{myBookings.length !== 1 ? 's' : ''}</p>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="bookings-tabs">
          {['all', 'confirmed', 'pending', 'cancelled'].map(f => (
            <button key={f} className={`tab-btn ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
              {f.charAt(0).toUpperCase() + f.slice(1)}
              <span className="tab-count">
                {f === 'all' ? myBookings.length : myBookings.filter(b => b.status === f).length}
              </span>
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🛎️</div>
            <h3>No bookings found</h3>
            <p>You haven't made any {filter !== 'all' ? filter : ''} bookings yet</p>
            <button className="btn btn-primary" onClick={() => navigate('/hotels')}>Browse Hotels</button>
          </div>
        ) : (
          <div className="bookings-list">
            {filtered.map(booking => {
              const hotel = HOTELS.find(h => h.id === booking.hotelId);
              const room = ROOMS.find(r => r.id === booking.roomId);
              const nights = Math.round((new Date(booking.checkOut) - new Date(booking.checkIn)) / 86400000);
              if (!hotel || !room) return null;
              return (
                <div key={booking.id} className="booking-card">
                  <div className="booking-card-img">
                    <img src={hotel.images[0]} alt={hotel.name} />
                    <span className={`booking-status ${booking.status}`}>{STATUS_LABELS[booking.status]}</span>
                  </div>
                  <div className="booking-card-body">
                    <div className="booking-card-top">
                      <div>
                        <h3>{hotel.name}</h3>
                        <div className="booking-location"><MapPin size={13} />{hotel.location}</div>
                        <div className="booking-room"><BedDouble size={13} />{room.type}</div>
                      </div>
                      <div className="booking-id">#{booking.id}</div>
                    </div>
                    <div className="booking-dates">
                      <div className="booking-date-item">
                        <Calendar size={14} />
                        <div>
                          <span>Check In</span>
                          <strong>{booking.checkIn}</strong>
                        </div>
                      </div>
                      <div className="booking-date-arrow">→</div>
                      <div className="booking-date-item">
                        <Calendar size={14} />
                        <div>
                          <span>Check Out</span>
                          <strong>{booking.checkOut}</strong>
                        </div>
                      </div>
                      <div className="booking-nights">{nights} night{nights !== 1 ? 's' : ''}</div>
                    </div>
                    <div className="booking-card-footer">
                      <div className="booking-total">
                        <span>Total</span>
                        <strong>${booking.totalPrice?.toLocaleString()}</strong>
                      </div>
                      <div className="booking-actions">
                        <button className="btn btn-secondary btn-sm" onClick={() => navigate(`/hotels/${hotel.id}`)}>
                          <Eye size={14} /> View Hotel
                        </button>
                        {booking.status === 'confirmed' || booking.status === 'pending' ? (
                          <button className="btn btn-danger btn-sm" onClick={() => setCancelId(booking.id)}>
                            <X size={14} /> Cancel
                          </button>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Cancel Modal */}
        {cancelId && (
          <div className="modal-overlay" onClick={() => setCancelId(null)}>
            <div className="modal" onClick={e => e.stopPropagation()}>
              <div className="modal-header">
                <h3>Cancel Booking</h3>
                <button className="icon-btn" onClick={() => setCancelId(null)}><X size={18} /></button>
              </div>
              <div className="modal-body">
                <p style={{ color: 'var(--text-2)', marginBottom: 24 }}>Are you sure you want to cancel this booking? This action cannot be undone.</p>
                <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
                  <button className="btn btn-secondary" onClick={() => setCancelId(null)}>Keep Booking</button>
                  <button className="btn btn-danger" onClick={() => handleCancel(cancelId)}>Yes, Cancel</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
