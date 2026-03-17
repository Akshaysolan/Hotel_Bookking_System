import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { HOTELS } from '../../data/hotels.js';
import { useApp } from '../../context/AppContext.jsx';
import HotelCard from '../../components/shared/HotelCard.jsx';

export default function WishlistPage() {
  const navigate = useNavigate();
  const { wishlist, toggleWishlist } = useApp();
  const wishlisted = HOTELS.filter(h => wishlist.includes(h.id));

  return (
    <div className="page" style={{ paddingTop: 100, paddingBottom: 60 }}>
      <div className="container">
        <div style={{ marginBottom: 32 }}>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 36, fontWeight: 400, color: 'var(--text)' }}>
            <Heart size={28} style={{ color: 'var(--accent)', marginRight: 10, verticalAlign: 'middle' }} />
            My Wishlist
          </h1>
          <p style={{ color: 'var(--text-3)', marginTop: 6, fontSize: 14 }}>{wishlisted.length} saved hotel{wishlisted.length !== 1 ? 's' : ''}</p>
        </div>
        {wishlisted.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">💝</div>
            <h3>Your wishlist is empty</h3>
            <p>Save hotels you love by clicking the heart icon</p>
            <button className="btn btn-primary" onClick={() => navigate('/hotels')}>Explore Hotels</button>
          </div>
        ) : (
          <div className="hotels-grid">
            {wishlisted.map((hotel, i) => (
              <HotelCard key={hotel.id} hotel={hotel}
                isWishlisted={true}
                onWishlist={() => toggleWishlist(hotel.id)}
                style={{ animationDelay: `${i * 0.08}s` }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
