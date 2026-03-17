import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X, Grid, List } from 'lucide-react';
import { HOTELS } from '../../data/hotels.js';
import { useApp } from '../../context/AppContext.jsx';
import HotelCard from '../../components/shared/HotelCard.jsx';
import './HotelsPage.css';

const CATEGORIES = ['All', 'Luxury', 'Overwater Villas', 'Mountain Retreat', 'Traditional Ryokan', 'Boutique', 'Urban Luxury'];
const SORT_OPTIONS = [
  { value: 'rating', label: 'Top Rated' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'reviews', label: 'Most Reviewed' },
];

export default function HotelsPage() {
  const [searchParams] = useSearchParams();
  const { wishlist, toggleWishlist } = useApp();
  const [search, setSearch] = useState(searchParams.get('location') || '');
  const [category, setCategory] = useState('All');
  const [sortBy, setSortBy] = useState('rating');
  const [maxPrice, setMaxPrice] = useState(2500);
  const [minRating, setMinRating] = useState(0);
  const [filterOpen, setFilterOpen] = useState(false);
  const [viewMode, setViewMode] = useState('grid');

  const filtered = useMemo(() => {
    let list = [...HOTELS];
    if (search) list = list.filter(h =>
      h.name.toLowerCase().includes(search.toLowerCase()) ||
      h.location.toLowerCase().includes(search.toLowerCase()) ||
      h.country.toLowerCase().includes(search.toLowerCase())
    );
    if (category !== 'All') list = list.filter(h => h.category === category);
    list = list.filter(h => h.pricePerNight <= maxPrice && h.rating >= minRating);
    list.sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'price-asc') return a.pricePerNight - b.pricePerNight;
      if (sortBy === 'price-desc') return b.pricePerNight - a.pricePerNight;
      if (sortBy === 'reviews') return b.reviews - a.reviews;
      return 0;
    });
    return list;
  }, [search, category, sortBy, maxPrice, minRating]);

  return (
    <div className="page hotels-page">
      <div className="container">
        {/* Header */}
        <div className="hotels-header">
          <div>
            <h1>Find Your <em>Dream Hotel</em></h1>
            <p>{filtered.length} properties available</p>
          </div>
          <div className="hotels-header-actions">
            <div className="search-input-wrap">
              <Search size={16} />
              <input
                placeholder="Search destinations, hotels..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
              {search && <button onClick={() => setSearch('')}><X size={14} /></button>}
            </div>
            <select className="sort-select" value={sortBy} onChange={e => setSortBy(e.target.value)}>
              {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
            <button className="btn btn-secondary btn-sm" onClick={() => setFilterOpen(!filterOpen)}>
              <SlidersHorizontal size={15} /> Filters
            </button>
            <div className="view-toggle">
              <button className={viewMode === 'grid' ? 'active' : ''} onClick={() => setViewMode('grid')}><Grid size={16} /></button>
              <button className={viewMode === 'list' ? 'active' : ''} onClick={() => setViewMode('list')}><List size={16} /></button>
            </div>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="category-tabs">
          {CATEGORIES.map(cat => (
            <button key={cat} className={`category-tab ${category === cat ? 'active' : ''}`} onClick={() => setCategory(cat)}>
              {cat}
            </button>
          ))}
        </div>

        {/* Filter Panel */}
        {filterOpen && (
          <div className="filter-panel animate-scale">
            <div className="filter-group">
              <label>Max Price: <strong>${maxPrice}/night</strong></label>
              <input type="range" min={100} max={2500} step={50} value={maxPrice}
                onChange={e => setMaxPrice(Number(e.target.value))} className="range-input" />
              <div className="range-labels"><span>$100</span><span>$2500</span></div>
            </div>
            <div className="filter-group">
              <label>Min Rating: <strong>{minRating === 0 ? 'Any' : `${minRating}+`}</strong></label>
              <div className="rating-chips">
                {[0, 4, 4.5, 4.7, 4.9].map(r => (
                  <button key={r} className={`rating-chip ${minRating === r ? 'active' : ''}`}
                    onClick={() => setMinRating(r)}>
                    {r === 0 ? 'Any' : `${r}+`}
                  </button>
                ))}
              </div>
            </div>
            <button className="btn btn-ghost btn-sm" onClick={() => { setMaxPrice(2500); setMinRating(0); setCategory('All'); setSearch(''); }}>
              <X size={14} /> Clear All
            </button>
          </div>
        )}

        {/* Results */}
        {filtered.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🏨</div>
            <h3>No hotels found</h3>
            <p>Try adjusting your filters or search term</p>
            <button className="btn btn-primary" onClick={() => { setSearch(''); setCategory('All'); setMaxPrice(2500); setMinRating(0); }}>
              Clear Filters
            </button>
          </div>
        ) : (
          <div className={`hotels-results ${viewMode}`}>
            {filtered.map((hotel, i) => (
              <HotelCard key={hotel.id} hotel={hotel}
                isWishlisted={wishlist.includes(hotel.id)}
                onWishlist={() => toggleWishlist(hotel.id)}
                style={{ animationDelay: `${i * 0.06}s` }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
