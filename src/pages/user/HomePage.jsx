import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Calendar, Users, Star, ArrowRight, ChevronRight, Shield, Award, Clock, HeartHandshake } from 'lucide-react';
import { HOTELS, DESTINATIONS, TESTIMONIALS } from '../../data/hotels.js';
import { useApp } from '../../context/AppContext.jsx';
import HotelCard from '../../components/shared/HotelCard.jsx';
import './HomePage.css';

export default function HomePage() {
  const navigate = useNavigate();
  const { wishlist, toggleWishlist } = useApp();
  const [searchForm, setSearchForm] = useState({ location: '', checkIn: '', checkOut: '', guests: 2 });

  const featured = HOTELS.filter(h => h.featured);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchForm.location) params.set('location', searchForm.location);
    if (searchForm.checkIn) params.set('checkIn', searchForm.checkIn);
    if (searchForm.checkOut) params.set('checkOut', searchForm.checkOut);
    if (searchForm.guests) params.set('guests', searchForm.guests);
    navigate(`/hotels?${params.toString()}`);
  };

  return (
    <div className="home-page">
      {/* HERO */}
      <section className="hero">
        <div className="hero-bg">
          <img src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1800&auto=format&fit=crop" alt="hero" className="hero-img" />
          <div className="hero-overlay" />
        </div>
        <div className="hero-content">
          <div className="hero-tag animate-fade">✦ Premium Hotel Experiences</div>
          <h1 className="hero-title animate-fade" style={{ animationDelay: '0.1s' }}>
            Discover Your<br /><em>Perfect Escape</em>
          </h1>
          <p className="hero-subtitle animate-fade" style={{ animationDelay: '0.2s' }}>
            Curated luxury hotels, overwater villas & ryokans across 60+ destinations
          </p>

          {/* Search Bar */}
          <form className="hero-search animate-fade" onSubmit={handleSearch} style={{ animationDelay: '0.3s' }}>
            <div className="search-field">
              <MapPin size={16} className="search-icon" />
              <input
                placeholder="Where to?"
                value={searchForm.location}
                onChange={e => setSearchForm(p => ({ ...p, location: e.target.value }))}
              />
            </div>
            <div className="search-sep" />
            <div className="search-field">
              <Calendar size={16} className="search-icon" />
              <input type="date" placeholder="Check In" value={searchForm.checkIn}
                onChange={e => setSearchForm(p => ({ ...p, checkIn: e.target.value }))} />
            </div>
            <div className="search-sep" />
            <div className="search-field">
              <Calendar size={16} className="search-icon" />
              <input type="date" placeholder="Check Out" value={searchForm.checkOut}
                onChange={e => setSearchForm(p => ({ ...p, checkOut: e.target.value }))} />
            </div>
            <div className="search-sep" />
            <div className="search-field">
              <Users size={16} className="search-icon" />
              <select value={searchForm.guests} onChange={e => setSearchForm(p => ({ ...p, guests: e.target.value }))}>
                {[1,2,3,4,5,6].map(n => <option key={n}>{n} Guest{n > 1 ? 's' : ''}</option>)}
              </select>
            </div>
            <button type="submit" className="search-btn">
              <Search size={18} /> Search
            </button>
          </form>
        </div>
      </section>

      {/* STATS */}
      <section className="stats-bar">
        <div className="container">
          <div className="stats-grid">
            {[
              { label: 'Curated Hotels', value: '2,400+' },
              { label: 'Destinations', value: '62' },
              { label: 'Happy Guests', value: '180K+' },
              { label: 'Years of Excellence', value: '12' },
            ].map(s => (
              <div key={s.label} className="stat-item">
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED HOTELS */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="section-tag">✦ Handpicked for You</p>
              <h2 className="section-title">Featured Properties</h2>
            </div>
            <button className="btn btn-secondary btn-sm" onClick={() => navigate('/hotels')}>
              View All <ArrowRight size={15} />
            </button>
          </div>
          <div className="hotels-grid">
            {featured.map((hotel, i) => (
              <HotelCard key={hotel.id} hotel={hotel}
                isWishlisted={wishlist.includes(hotel.id)}
                onWishlist={() => toggleWishlist(hotel.id)}
                style={{ animationDelay: `${i * 0.1}s` }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* DESTINATIONS */}
      <section className="section destinations-section">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="section-tag">✦ Explore the World</p>
              <h2 className="section-title">Popular Destinations</h2>
            </div>
          </div>
          <div className="destinations-grid">
            {DESTINATIONS.map((dest, i) => (
              <button key={dest.name} className="destination-card"
                style={{ animationDelay: `${i * 0.08}s` }}
                onClick={() => navigate(`/hotels?location=${dest.name}`)}>
                <img src={dest.image} alt={dest.name} />
                <div className="destination-overlay">
                  <h3>{dest.name}</h3>
                  <span>{dest.hotels} properties</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="section why-section">
        <div className="container">
          <div className="section-header centered">
            <p className="section-tag">✦ The LuxeStay Difference</p>
            <h2 className="section-title">Why Choose Us</h2>
          </div>
          <div className="why-grid">
            {[
              { icon: Shield, title: 'Best Price Guarantee', desc: 'Find a lower rate? We\'ll match it and give you an extra 10% off.' },
              { icon: Award, title: 'Curated Excellence', desc: 'Every hotel is personally vetted by our team of luxury travel experts.' },
              { icon: Clock, title: '24/7 Concierge', desc: 'Round-the-clock support in 12 languages. We\'re always here for you.' },
              { icon: HeartHandshake, title: 'Free Cancellation', desc: 'Plans change. Enjoy flexible cancellations on thousands of hotels.' },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="why-card" style={{ animationDelay: `${i * 0.1}s` }}>
                  <div className="why-icon"><Icon size={24} /></div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section testimonials-section">
        <div className="container">
          <div className="section-header centered">
            <p className="section-tag">✦ Guest Stories</p>
            <h2 className="section-title">What Our Guests Say</h2>
          </div>
          <div className="testimonials-grid">
            {TESTIMONIALS.map(t => (
              <div key={t.id} className="testimonial-card">
                <div className="stars">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className={i < t.rating ? 'star' : 'star star-empty'}>★</span>
                  ))}
                </div>
                <p className="testimonial-text">"{t.text}"</p>
                <div className="testimonial-author">
                  <img src={t.avatar} alt={t.name} className="testimonial-avatar" />
                  <div>
                    <strong>{t.name}</strong>
                    <span>{t.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-card">
            <div className="cta-bg" />
            <div className="cta-content">
              <h2>Ready for Your Next Adventure?</h2>
              <p>Join 180,000+ travelers who trust LuxeStay for unforgettable experiences</p>
              <div className="cta-actions">
                <button className="btn btn-primary btn-lg" onClick={() => navigate('/hotels')}>Explore Hotels <ArrowRight size={18} /></button>
                <button className="btn btn-secondary btn-lg" onClick={() => navigate('/login')}>Create Account</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <div className="navbar-logo" style={{ fontSize: 22 }}><span style={{ color: 'var(--accent)' }}>✦</span> LuxeStay</div>
              <p>Curating the world's finest hotel experiences since 2012.</p>
            </div>
            {[
              { title: 'Explore', links: ['Hotels', 'Destinations', 'Special Offers', 'Last Minute'] },
              { title: 'Support', links: ['Help Center', 'Cancellation', 'Contact Us', 'FAQs'] },
              { title: 'Company', links: ['About', 'Careers', 'Press', 'Privacy'] },
            ].map(col => (
              <div key={col.title} className="footer-col">
                <h4>{col.title}</h4>
                <ul>{col.links.map(l => <li key={l}><button className="footer-link">{l}</button></li>)}</ul>
              </div>
            ))}
          </div>
          <div className="footer-bottom">
            <p>© 2025 LuxeStay. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
