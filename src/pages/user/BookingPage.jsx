import React, { useState } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { Shield, CreditCard, Check, ChevronRight, BedDouble, Users, Maximize2, Calendar } from 'lucide-react';
import { HOTELS, ROOMS } from '../../data/hotels.js';
import { useApp } from '../../context/AppContext.jsx';
import toast from 'react-hot-toast';
import './BookingPage.css';

const STEPS = ['Details', 'Payment', 'Confirmation'];

export default function BookingPage() {
  const { roomId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { currentUser, addBooking } = useApp();
  const hotelId = parseInt(searchParams.get('hotel'));
  const room = ROOMS.find(r => r.id === parseInt(roomId));
  const hotel = HOTELS.find(h => h.id === hotelId);

  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [booking, setBooking] = useState({
    checkIn: '', checkOut: '', guests: 2,
    firstName: currentUser?.name?.split(' ')[0] || '',
    lastName: currentUser?.name?.split(' ')[1] || '',
    email: currentUser?.email || '',
    phone: currentUser?.phone || '',
    specialRequests: '',
    cardNumber: '', cardExpiry: '', cardCVV: '', cardName: '',
  });

  if (!room || !hotel) return (
    <div className="page" style={{ textAlign: 'center', paddingTop: 120 }}>
      <h3>Room not found</h3>
      <button className="btn btn-primary" onClick={() => navigate('/hotels')}>Back to Hotels</button>
    </div>
  );

  const nights = booking.checkIn && booking.checkOut
    ? Math.max(1, Math.round((new Date(booking.checkOut) - new Date(booking.checkIn)) / 86400000))
    : 1;
  const subtotal = room.price * nights;
  const taxes = Math.round(subtotal * 0.12);
  const fees = 25;
  const total = subtotal + taxes + fees;

  const handleField = (key, val) => setBooking(p => ({ ...p, [key]: val }));

  const validateStep1 = () => {
    if (!booking.checkIn || !booking.checkOut) { toast.error('Please select check-in and check-out dates'); return false; }
    if (new Date(booking.checkOut) <= new Date(booking.checkIn)) { toast.error('Check-out must be after check-in'); return false; }
    if (!booking.firstName || !booking.lastName) { toast.error('Please enter your full name'); return false; }
    if (!booking.email) { toast.error('Please enter your email'); return false; }
    return true;
  };

  const validateStep2 = () => {
    if (!booking.cardNumber || booking.cardNumber.replace(/\s/g, '').length < 16) { toast.error('Please enter a valid card number'); return false; }
    if (!booking.cardExpiry) { toast.error('Please enter card expiry'); return false; }
    if (!booking.cardCVV || booking.cardCVV.length < 3) { toast.error('Please enter CVV'); return false; }
    if (!booking.cardName) { toast.error('Please enter cardholder name'); return false; }
    return true;
  };

  const handleNext = () => {
    if (step === 0 && !validateStep1()) return;
    if (step === 1 && !validateStep2()) return;
    if (step === 1) {
      setLoading(true);
      setTimeout(() => {
        const newBooking = addBooking({
          userId: currentUser.id,
          hotelId: hotel.id,
          roomId: room.id,
          checkIn: booking.checkIn,
          checkOut: booking.checkOut,
          guests: booking.guests,
          totalPrice: total,
          status: 'confirmed',
        });
        setLoading(false);
        setStep(2);
      }, 1800);
      return;
    }
    setStep(s => s + 1);
  };

  const formatCard = (val) => val.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
  const formatExpiry = (val) => {
    const clean = val.replace(/\D/g, '').slice(0, 4);
    return clean.length >= 2 ? clean.slice(0,2) + '/' + clean.slice(2) : clean;
  };

  return (
    <div className="page booking-page">
      <div className="container">
        {/* STEPS */}
        <div className="booking-steps">
          {STEPS.map((s, i) => (
            <React.Fragment key={s}>
              <div className={`step ${i <= step ? 'active' : ''} ${i < step ? 'done' : ''}`}>
                <div className="step-num">
                  {i < step ? <Check size={14} /> : i + 1}
                </div>
                <span>{s}</span>
              </div>
              {i < STEPS.length - 1 && <div className={`step-line ${i < step ? 'done' : ''}`} />}
            </React.Fragment>
          ))}
        </div>

        <div className="booking-layout">
          {/* LEFT */}
          <div className="booking-form">
            {step === 0 && (
              <div className="animate-fade">
                <h2>Your Stay Details</h2>
                <div className="form-grid">
                  <div className="form-group">
                    <label>Check In</label>
                    <input type="date" min={new Date().toISOString().split('T')[0]} value={booking.checkIn}
                      onChange={e => handleField('checkIn', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label>Check Out</label>
                    <input type="date" min={booking.checkIn || new Date().toISOString().split('T')[0]} value={booking.checkOut}
                      onChange={e => handleField('checkOut', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label>Guests</label>
                    <select value={booking.guests} onChange={e => handleField('guests', parseInt(e.target.value))}>
                      {[1,2,3,4].map(n => <option key={n} value={n}>{n} Guest{n > 1 ? 's' : ''}</option>)}
                    </select>
                  </div>
                </div>

                <h3 className="section-divider">Guest Information</h3>
                <div className="form-grid">
                  <div className="form-group">
                    <label>First Name</label>
                    <input value={booking.firstName} onChange={e => handleField('firstName', e.target.value)} placeholder="First name" />
                  </div>
                  <div className="form-group">
                    <label>Last Name</label>
                    <input value={booking.lastName} onChange={e => handleField('lastName', e.target.value)} placeholder="Last name" />
                  </div>
                  <div className="form-group">
                    <label>Email</label>
                    <input type="email" value={booking.email} onChange={e => handleField('email', e.target.value)} placeholder="Email address" />
                  </div>
                  <div className="form-group">
                    <label>Phone</label>
                    <input value={booking.phone} onChange={e => handleField('phone', e.target.value)} placeholder="+91 00000 00000" />
                  </div>
                  <div className="form-group" style={{ gridColumn: '1/-1' }}>
                    <label>Special Requests</label>
                    <textarea rows={3} value={booking.specialRequests} onChange={e => handleField('specialRequests', e.target.value)} placeholder="Any special requirements? (optional)" />
                  </div>
                </div>
              </div>
            )}

            {step === 1 && (
              <div className="animate-fade">
                <h2>Payment Details</h2>
                <div className="secure-badge">
                  <Shield size={15} /> <span>Secured with 256-bit SSL encryption</span>
                </div>
                <div className="card-preview">
                  <div className="card-preview-top">
                    <CreditCard size={24} />
                    <span className="card-chip" />
                  </div>
                  <div className="card-preview-number">
                    {booking.cardNumber || '•••• •••• •••• ••••'}
                  </div>
                  <div className="card-preview-bottom">
                    <div>
                      <p className="card-label">Cardholder</p>
                      <p className="card-value">{booking.cardName || 'YOUR NAME'}</p>
                    </div>
                    <div>
                      <p className="card-label">Expires</p>
                      <p className="card-value">{booking.cardExpiry || 'MM/YY'}</p>
                    </div>
                  </div>
                </div>
                <div className="form-grid">
                  <div className="form-group" style={{ gridColumn: '1/-1' }}>
                    <label>Card Number</label>
                    <input placeholder="1234 5678 9012 3456"
                      value={booking.cardNumber}
                      onChange={e => handleField('cardNumber', formatCard(e.target.value))}
                      maxLength={19} />
                  </div>
                  <div className="form-group" style={{ gridColumn: '1/-1' }}>
                    <label>Cardholder Name</label>
                    <input placeholder="Name on card" value={booking.cardName}
                      onChange={e => handleField('cardName', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label>Expiry Date</label>
                    <input placeholder="MM/YY" maxLength={5} value={booking.cardExpiry}
                      onChange={e => handleField('cardExpiry', formatExpiry(e.target.value))} />
                  </div>
                  <div className="form-group">
                    <label>CVV</label>
                    <input placeholder="•••" maxLength={4} type="password" value={booking.cardCVV}
                      onChange={e => handleField('cardCVV', e.target.value.replace(/\D/g, '').slice(0, 4))} />
                  </div>
                </div>
                <p className="payment-note">This is a demo. No real charge will be made.</p>
              </div>
            )}

            {step === 2 && (
              <div className="confirmation animate-fade">
                <div className="confirm-icon">✓</div>
                <h2>Booking Confirmed!</h2>
                <p>Your reservation has been successfully placed. A confirmation has been sent to <strong>{booking.email}</strong></p>
                <div className="confirm-details">
                  <div className="confirm-row"><span>Hotel</span><strong>{hotel.name}</strong></div>
                  <div className="confirm-row"><span>Room</span><strong>{room.type}</strong></div>
                  <div className="confirm-row"><span>Check In</span><strong>{booking.checkIn}</strong></div>
                  <div className="confirm-row"><span>Check Out</span><strong>{booking.checkOut}</strong></div>
                  <div className="confirm-row"><span>Guests</span><strong>{booking.guests}</strong></div>
                  <div className="confirm-row total"><span>Total Paid</span><strong>${total.toLocaleString()}</strong></div>
                </div>
                <div className="confirm-actions">
                  <button className="btn btn-primary" onClick={() => navigate('/my-bookings')}>View My Bookings</button>
                  <button className="btn btn-secondary" onClick={() => navigate('/hotels')}>Book Another</button>
                </div>
              </div>
            )}

            {step < 2 && (
              <div className="booking-nav">
                {step > 0 && <button className="btn btn-secondary" onClick={() => setStep(s => s - 1)}>Back</button>}
                <button className="btn btn-primary btn-lg" onClick={handleNext} disabled={loading} style={{ marginLeft: 'auto' }}>
                  {loading ? <span className="spinner" /> : step === 1 ? 'Confirm & Pay' : <>Continue <ChevronRight size={16} /></>}
                </button>
              </div>
            )}
          </div>

          {/* RIGHT - Summary */}
          {step < 2 && (
            <div className="booking-summary">
              <div className="summary-card">
                <img src={room.image} alt={room.type} className="summary-img" />
                <div className="summary-body">
                  <h3>{hotel.name}</h3>
                  <p className="summary-room">{room.type}</p>
                  <div className="summary-specs">
                    <span><BedDouble size={13} /> {room.bedType}</span>
                    <span><Users size={13} /> Up to {room.capacity}</span>
                    <span><Maximize2 size={13} /> {room.area} m²</span>
                  </div>
                  <div className="summary-dates">
                    <Calendar size={13} />
                    {booking.checkIn ? `${booking.checkIn} → ${booking.checkOut || '?'}` : 'Select dates'}
                    {booking.checkIn && booking.checkOut && ` · ${nights} night${nights > 1 ? 's' : ''}`}
                  </div>
                </div>
              </div>
              <div className="price-breakdown">
                <h4>Price Breakdown</h4>
                <div className="price-row"><span>${room.price} × {nights} night{nights > 1 ? 's' : ''}</span><span>${subtotal.toLocaleString()}</span></div>
                <div className="price-row"><span>Taxes & fees (12%)</span><span>${taxes}</span></div>
                <div className="price-row"><span>Service fee</span><span>${fees}</span></div>
                <div className="price-row total"><span>Total</span><strong>${total.toLocaleString()}</strong></div>
              </div>
              <div className="summary-shield">
                <Shield size={15} /> <span>Free cancellation · Best price guaranteed</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
