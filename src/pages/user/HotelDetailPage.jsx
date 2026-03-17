import React, { useState, useRef, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MapPin, Star, Heart, ChevronLeft, ChevronRight, RotateCcw, Users, Maximize2, BedDouble, Wifi, Car, Coffee, Waves, Dumbbell, Utensils, Shield, X, ZoomIn } from 'lucide-react';
import { HOTELS, ROOMS } from '../../data/hotels.js';
import { useApp } from '../../context/AppContext.jsx';
import toast from 'react-hot-toast';
import './HotelDetailPage.css';

const AMENITY_ICONS = { 'Infinity Pool': Waves, 'Spa & Wellness': Shield, 'Fine Dining': Utensils, 'Gym': Dumbbell, 'WiFi': Wifi, 'Parking': Car, 'Breakfast': Coffee };

// 360 panorama viewer using CSS transform on a wide image
function Panorama360({ src, onClose }) {
  const [rotation, setRotation] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [autoRotate, setAutoRotate] = useState(true);
  const intervalRef = useRef();

  useEffect(() => {
    if (autoRotate) {
      intervalRef.current = setInterval(() => setRotation(r => (r + 0.3) % 360), 16);
    }
    return () => clearInterval(intervalRef.current);
  }, [autoRotate]);

  const handleMouseDown = (e) => { setIsDragging(true); setStartX(e.clientX); setAutoRotate(false); };
  const handleMouseMove = (e) => {
    if (!isDragging) return;
    const delta = (e.clientX - startX) * 0.4;
    setRotation(r => (r + delta) % 360);
    setStartX(e.clientX);
  };
  const handleMouseUp = () => setIsDragging(false);

  const handleTouchStart = (e) => { setStartX(e.touches[0].clientX); setAutoRotate(false); };
  const handleTouchMove = (e) => {
    const delta = (e.touches[0].clientX - startX) * 0.4;
    setRotation(r => (r + delta) % 360);
    setStartX(e.touches[0].clientX);
  };

  return (
    <div className="panorama-overlay">
      <div className="panorama-header">
        <div className="panorama-title">
          <RotateCcw size={16} />
          <span>360° Panorama View</span>
          <span className="panorama-hint">Drag to explore</span>
        </div>
        <div className="panorama-controls">
          <button className={`btn btn-secondary btn-sm ${autoRotate ? 'active' : ''}`}
            onClick={() => setAutoRotate(!autoRotate)}>
            {autoRotate ? 'Stop Rotation' : 'Auto Rotate'}
          </button>
          <button className="icon-btn" onClick={onClose}><X size={20} /></button>
        </div>
      </div>
      <div className="panorama-viewport"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
      >
        <div className="panorama-track" style={{ transform: `translateX(${-rotation * 5.6}px)` }}>
          {/* Repeat image 3x for seamless loop */}
          <img src={src} alt="360 view" draggable={false} />
          <img src={src} alt="360 view" draggable={false} />
          <img src={src} alt="360 view" draggable={false} />
        </div>
        <div className="panorama-vignette" />
      </div>
    </div>
  );
}

export default function HotelDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { wishlist, toggleWishlist, currentUser, reviews, addReview } = useApp();
  const hotel = HOTELS.find(h => h.id === parseInt(id));
  const rooms = ROOMS.filter(r => r.hotelId === parseInt(id));
  const hotelReviews = reviews.filter(r => r.hotelId === parseInt(id));

  const [activeImg, setActiveImg] = useState(0);
  const [show360, setShow360] = useState(false);
  const [showLightbox, setShowLightbox] = useState(false);
  const [lightboxImg, setLightboxImg] = useState(0);
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' });

  if (!hotel) return (
    <div className="page" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="empty-state"><div className="empty-icon">🏨</div><h3>Hotel not found</h3><button className="btn btn-primary" onClick={() => navigate('/hotels')}>Back to Hotels</button></div>
    </div>
  );

  const isWishlisted = wishlist.includes(hotel.id);

  const handleReviewSubmit = () => {
    if (!currentUser) { toast.error('Please sign in to leave a review'); return; }
    if (!reviewForm.comment.trim()) { toast.error('Please write a comment'); return; }
    addReview({ hotelId: hotel.id, userId: currentUser.id, userName: currentUser.name, ...reviewForm });
    setReviewForm({ rating: 5, comment: '' });
    toast.success('Review submitted!');
  };

  return (
    <div className="page hotel-detail-page">
      {show360 && <Panorama360 src={hotel.panorama360} onClose={() => setShow360(false)} />}

      {/* Lightbox */}
      {showLightbox && (
        <div className="lightbox-overlay" onClick={() => setShowLightbox(false)}>
          <button className="lightbox-close"><X size={24} /></button>
          <button className="lightbox-nav prev" onClick={e => { e.stopPropagation(); setLightboxImg((lightboxImg - 1 + hotel.images.length) % hotel.images.length); }}>
            <ChevronLeft size={28} />
          </button>
          <img src={hotel.images[lightboxImg]} alt="" onClick={e => e.stopPropagation()} />
          <button className="lightbox-nav next" onClick={e => { e.stopPropagation(); setLightboxImg((lightboxImg + 1) % hotel.images.length); }}>
            <ChevronRight size={28} />
          </button>
          <div className="lightbox-counter">{lightboxImg + 1} / {hotel.images.length}</div>
        </div>
      )}

      <div className="container">
        {/* Breadcrumb */}
        <div className="breadcrumb">
          <button onClick={() => navigate('/hotels')}>Hotels</button>
          <span>/</span>
          <span>{hotel.name}</span>
        </div>

        {/* IMAGE GALLERY */}
        <div className="gallery-grid">
          <div className="gallery-main">
            <img src={hotel.images[activeImg]} alt={hotel.name}
              onClick={() => { setLightboxImg(activeImg); setShowLightbox(true); }} />
            <button className="gallery-360-btn" onClick={() => setShow360(true)}>
              <RotateCcw size={16} /> 360° View
            </button>
            <button className="gallery-zoom-btn" onClick={() => { setLightboxImg(activeImg); setShowLightbox(true); }}>
              <ZoomIn size={16} />
            </button>
            <button className="gallery-nav prev" onClick={() => setActiveImg((activeImg - 1 + hotel.images.length) % hotel.images.length)}>
              <ChevronLeft size={20} />
            </button>
            <button className="gallery-nav next" onClick={() => setActiveImg((activeImg + 1) % hotel.images.length)}>
              <ChevronRight size={20} />
            </button>
          </div>
          <div className="gallery-thumbs">
            {hotel.images.map((img, i) => (
              <button key={i} className={`gallery-thumb ${activeImg === i ? 'active' : ''}`} onClick={() => setActiveImg(i)}>
                <img src={img} alt="" />
              </button>
            ))}
          </div>
        </div>

        <div className="detail-layout">
          {/* LEFT - Main Info */}
          <div className="detail-main">
            {/* Hotel Header */}
            <div className="detail-header">
              <div className="detail-header-left">
                <span className="hotel-category">{hotel.category}</span>
                <h1>{hotel.name}</h1>
                <div className="detail-meta">
                  <MapPin size={14} /> {hotel.location}
                  <span className="meta-sep">·</span>
                  <Star size={14} fill="currentColor" style={{ color: 'var(--warning)' }} />
                  <strong>{hotel.rating}</strong>
                  <span>({hotel.reviews.toLocaleString()} reviews)</span>
                </div>
              </div>
              <button className={`wishlist-btn-lg ${isWishlisted ? 'active' : ''}`}
                onClick={() => toggleWishlist(hotel.id)}>
                <Heart size={20} fill={isWishlisted ? 'currentColor' : 'none'} />
                {isWishlisted ? 'Saved' : 'Save'}
              </button>
            </div>

            {/* Description */}
            <div className="detail-section">
              <h2>About This Property</h2>
              <p>{hotel.description}</p>
            </div>

            {/* Amenities */}
            <div className="detail-section">
              <h2>Amenities</h2>
              <div className="amenities-grid">
                {hotel.amenities.map(am => {
                  const Icon = AMENITY_ICONS[am] || Shield;
                  return (
                    <div key={am} className="amenity-item">
                      <Icon size={16} />
                      {am}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* ROOMS */}
            <div className="detail-section">
              <h2>Available Rooms</h2>
              <div className="rooms-list">
                {rooms.map(room => (
                  <div key={room.id} className={`room-card ${!room.available ? 'unavailable' : ''}`}>
                    <div className="room-img-wrap">
                      <img src={room.image} alt={room.type} />
                      {!room.available && <div className="room-unavail-badge">Booked</div>}
                    </div>
                    <div className="room-info">
                      <div className="room-top">
                        <div>
                          <h3>{room.type}</h3>
                          <p>{room.description}</p>
                        </div>
                        <div className="room-price">
                          <strong>${room.price}</strong>
                          <span>/night</span>
                        </div>
                      </div>
                      <div className="room-specs">
                        <span><BedDouble size={14} /> {room.bedType}</span>
                        <span><Users size={14} /> Up to {room.capacity}</span>
                        <span><Maximize2 size={14} /> {room.area} m²</span>
                        <span>Floor {room.floor}</span>
                      </div>
                      <div className="room-amenities">
                        {room.amenities.map(a => <span key={a} className="room-amenity-tag">{a}</span>)}
                      </div>
                      {room.available ? (
                        <button className="btn btn-primary" onClick={() => {
                          if (!currentUser) { toast.error('Please sign in to book'); navigate('/login'); return; }
                          navigate(`/book/${room.id}?hotel=${hotel.id}`);
                        }}>
                          Book This Room
                        </button>
                      ) : (
                        <button className="btn btn-secondary" disabled>Not Available</button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* REVIEWS */}
            <div className="detail-section">
              <h2>Guest Reviews</h2>
              {currentUser && (
                <div className="review-form">
                  <h4>Write a Review</h4>
                  <div className="review-stars-input">
                    {[1,2,3,4,5].map(s => (
                      <button key={s} className={`star-btn ${s <= reviewForm.rating ? 'active' : ''}`}
                        onClick={() => setReviewForm(p => ({ ...p, rating: s }))}>★</button>
                    ))}
                  </div>
                  <textarea
                    placeholder="Share your experience..."
                    rows={3}
                    value={reviewForm.comment}
                    onChange={e => setReviewForm(p => ({ ...p, comment: e.target.value }))}
                  />
                  <button className="btn btn-primary btn-sm" onClick={handleReviewSubmit}>Submit Review</button>
                </div>
              )}
              {hotelReviews.length === 0 ? (
                <p className="no-reviews">No reviews yet. Be the first to review!</p>
              ) : (
                <div className="reviews-list">
                  {hotelReviews.map(r => (
                    <div key={r.id} className="review-item">
                      <div className="review-header">
                        <div className="review-avatar">{r.userName[0]}</div>
                        <div>
                          <strong>{r.userName}</strong>
                          <div className="stars">
                            {[1,2,3,4,5].map(s => <span key={s} className={s <= r.rating ? 'star' : 'star star-empty'}>★</span>)}
                          </div>
                        </div>
                        <span className="review-date">{r.createdAt}</span>
                      </div>
                      <p>{r.comment}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* RIGHT - Sticky Booking */}
          <div className="detail-sidebar">
            <div className="booking-widget">
              <div className="booking-price">
                <span>from</span>
                <strong>${hotel.pricePerNight}</strong>
                <span>/night</span>
              </div>
              <div className="booking-rating">
                <Star size={14} fill="currentColor" style={{ color: 'var(--warning)' }} />
                <strong>{hotel.rating}</strong>
                <span>{hotel.reviews.toLocaleString()} reviews</span>
              </div>
              <div className="booking-fields">
                <div className="booking-field-row">
                  <div className="form-group" style={{ flex: 1 }}>
                    <label>Check In</label>
                    <input type="date" min={new Date().toISOString().split('T')[0]} />
                  </div>
                  <div className="form-group" style={{ flex: 1 }}>
                    <label>Check Out</label>
                    <input type="date" min={new Date().toISOString().split('T')[0]} />
                  </div>
                </div>
                <div className="form-group">
                  <label>Guests</label>
                  <select><option>2 Guests</option><option>1 Guest</option><option>3 Guests</option><option>4 Guests</option></select>
                </div>
              </div>
              <button className="btn btn-primary btn-lg" style={{ width: '100%' }}
                onClick={() => {
                  if (!currentUser) { toast.error('Please sign in to book'); navigate('/login'); return; }
                  const firstAvailable = rooms.find(r => r.available);
                  if (firstAvailable) navigate(`/book/${firstAvailable.id}?hotel=${hotel.id}`);
                  else toast.error('No rooms available');
                }}>
                Check Availability
              </button>
              <div className="booking-note">
                <Shield size={14} /> Free cancellation on most rooms
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
