import React, { useState } from 'react';
import { Plus, Edit3, Eye, Star, MapPin, X } from 'lucide-react';
import { HOTELS } from '../../data/hotels.js';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

export default function AdminHotels() {
  const navigate = useNavigate();
  const [hotels, setHotels] = useState(HOTELS);
  const [showModal, setShowModal] = useState(false);
  const [editHotel, setEditHotel] = useState(null);
  const [form, setForm] = useState({ name: '', location: '', category: '', pricePerNight: '', rating: '', description: '' });

  const openAdd = () => { setForm({ name: '', location: '', category: '', pricePerNight: '', rating: '', description: '' }); setEditHotel(null); setShowModal(true); };
  const openEdit = (hotel) => {
    setForm({ name: hotel.name, location: hotel.location, category: hotel.category, pricePerNight: hotel.pricePerNight, rating: hotel.rating, description: hotel.description });
    setEditHotel(hotel);
    setShowModal(true);
  };

  const handleSave = () => {
    if (!form.name || !form.location) { toast.error('Name and location required'); return; }
    if (editHotel) {
      setHotels(prev => prev.map(h => h.id === editHotel.id ? { ...h, ...form, pricePerNight: Number(form.pricePerNight), rating: Number(form.rating) } : h));
      toast.success('Hotel updated');
    } else {
      const newHotel = {
        id: Date.now(), ...form,
        pricePerNight: Number(form.pricePerNight),
        rating: Number(form.rating),
        reviews: 0, featured: false, tags: [], amenities: [],
        images: ['https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&auto=format&fit=crop'],
        panorama360: '',
      };
      setHotels(prev => [...prev, newHotel]);
      toast.success('Hotel added');
    }
    setShowModal(false);
  };

  const handleToggleFeatured = (id) => {
    setHotels(prev => prev.map(h => h.id === id ? { ...h, featured: !h.featured } : h));
    toast.success('Updated');
  };

  return (
    <div>
      <div className="admin-page-header">
        <div><h1>Hotels</h1><p>{hotels.length} properties</p></div>
        <button className="btn btn-primary" onClick={openAdd}><Plus size={16} /> Add Hotel</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
        {hotels.map(hotel => (
          <div key={hotel.id} style={{ background: 'var(--bg-card)', border: '1.5px solid var(--border)', borderRadius: 'var(--radius)', overflow: 'hidden' }}>
            <div style={{ position: 'relative', height: 160 }}>
              <img src={hotel.images[0]} alt={hotel.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              {hotel.featured && (
                <span style={{ position: 'absolute', top: 10, left: 10, background: 'var(--accent)', color: '#fff', fontSize: 10, padding: '3px 8px', borderRadius: 4, fontWeight: 600, letterSpacing: '0.05em' }}>FEATURED</span>
              )}
            </div>
            <div style={{ padding: 16 }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 16, color: 'var(--text)', marginBottom: 4 }}>{hotel.name}</h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: 'var(--text-3)', marginBottom: 8 }}>
                <MapPin size={11} /> {hotel.location}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 13, color: 'var(--warning)' }}>
                  <Star size={13} fill="currentColor" /> <strong style={{ color: 'var(--text)' }}>{hotel.rating}</strong>
                </div>
                <strong style={{ fontFamily: 'var(--font-display)', fontSize: 17, color: 'var(--text)' }}>${hotel.pricePerNight}/night</strong>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button className="btn btn-secondary btn-sm" style={{ flex: 1 }} onClick={() => openEdit(hotel)}>
                  <Edit3 size={13} /> Edit
                </button>
                <button className="btn btn-secondary btn-sm" style={{ flex: 1 }} onClick={() => navigate(`/hotels/${hotel.id}`)}>
                  <Eye size={13} /> View
                </button>
                <button className={`btn btn-sm ${hotel.featured ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => handleToggleFeatured(hotel.id)} title="Toggle featured">
                  <Star size={13} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()} style={{ maxWidth: 520 }}>
            <div className="modal-header">
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 20 }}>{editHotel ? 'Edit Hotel' : 'Add New Hotel'}</h3>
              <button className="icon-btn" onClick={() => setShowModal(false)}><X size={18} /></button>
            </div>
            <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {[
                { label: 'Hotel Name *', key: 'name', placeholder: 'e.g. The Grand Meridian' },
                { label: 'Location *', key: 'location', placeholder: 'e.g. Santorini, Greece' },
                { label: 'Category', key: 'category', placeholder: 'e.g. Luxury, Boutique' },
                { label: 'Price Per Night ($)', key: 'pricePerNight', placeholder: '580', type: 'number' },
                { label: 'Rating (0-5)', key: 'rating', placeholder: '4.8', type: 'number' },
              ].map(({ label, key, placeholder, type }) => (
                <div key={key} className="form-group">
                  <label>{label}</label>
                  <input type={type || 'text'} placeholder={placeholder} value={form[key]}
                    onChange={e => setForm(p => ({ ...p, [key]: e.target.value }))} />
                </div>
              ))}
              <div className="form-group">
                <label>Description</label>
                <textarea rows={3} placeholder="Hotel description..." value={form.description}
                  onChange={e => setForm(p => ({ ...p, description: e.target.value }))}
                  style={{ background: 'var(--bg-2)', border: '1.5px solid var(--border)', borderRadius: 6, padding: '10px 12px', color: 'var(--text)', fontSize: 14, resize: 'vertical', outline: 'none' }} />
              </div>
              <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 4 }}>
                <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button className="btn btn-primary" onClick={handleSave}>{editHotel ? 'Save Changes' : 'Add Hotel'}</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
