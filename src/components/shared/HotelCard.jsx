import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, Star, MapPin, ArrowRight } from 'lucide-react';
import './HotelCard.css';

export default function HotelCard({ hotel, isWishlisted, onWishlist, style }) {
  const navigate = useNavigate();
  return (
    <div className="hotel-card animate-fade" style={style}>
      <div className="hotel-card-img-wrap">
        <img src={hotel.images[0]} alt={hotel.name} className="hotel-card-img" loading="lazy" />
        <button
          className={`wishlist-btn ${isWishlisted ? 'active' : ''}`}
          onClick={e => { e.stopPropagation(); onWishlist?.(); }}
          aria-label="Toggle wishlist"
        >
          <Heart size={16} fill={isWishlisted ? 'currentColor' : 'none'} />
        </button>
        <span className="hotel-category">{hotel.category}</span>
      </div>
      <div className="hotel-card-body">
        <div className="hotel-card-top">
          <div>
            <h3 className="hotel-card-name">{hotel.name}</h3>
            <div className="hotel-card-location">
              <MapPin size={12} /> {hotel.location}
            </div>
          </div>
          <div className="hotel-card-rating">
            <Star size={13} fill="currentColor" />
            <strong>{hotel.rating}</strong>
            <span>({hotel.reviews.toLocaleString()})</span>
          </div>
        </div>
        <div className="hotel-card-tags">
          {hotel.tags.slice(0, 3).map(tag => (
            <span key={tag} className="hotel-tag">{tag}</span>
          ))}
        </div>
        <div className="hotel-card-footer">
          <div className="hotel-price">
            <span>from</span>
            <strong>${hotel.pricePerNight}</strong>
            <span>/ night</span>
          </div>
          <button className="btn btn-primary btn-sm" onClick={() => navigate(`/hotels/${hotel.id}`)}>
            View <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
