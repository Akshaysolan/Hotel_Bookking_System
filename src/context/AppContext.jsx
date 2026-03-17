import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { USERS_DB, INITIAL_BOOKINGS } from '../data/hotels.js';

const AppContext = createContext();

export function AppProvider({ children }) {
  // ---- THEME ----
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  // ---- AUTH ----
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('currentUser');
    return saved ? JSON.parse(saved) : null;
  });

  const login = useCallback((email, password) => {
    const user = USERS_DB.find(u => u.email === email && u.password === password);
    if (user) {
      const { password: _, ...safeUser } = user;
      setCurrentUser(safeUser);
      localStorage.setItem('currentUser', JSON.stringify(safeUser));
      return { success: true, user: safeUser };
    }
    return { success: false, error: 'Invalid email or password' };
  }, []);

  const logout = useCallback(() => {
    setCurrentUser(null);
    localStorage.removeItem('currentUser');
  }, []);

  const register = useCallback((name, email, password, phone) => {
    const exists = USERS_DB.find(u => u.email === email);
    if (exists) return { success: false, error: 'Email already registered' };
    const newUser = {
      id: 'user' + Date.now(),
      name, email, password, phone,
      role: 'user',
      avatar: '',
      joined: new Date().toISOString().split('T')[0],
    };
    USERS_DB.push(newUser);
    const { password: _, ...safeUser } = newUser;
    setCurrentUser(safeUser);
    localStorage.setItem('currentUser', JSON.stringify(safeUser));
    return { success: true, user: safeUser };
  }, []);

  // ---- BOOKINGS ----
  const [bookings, setBookings] = useState(() => {
    const saved = localStorage.getItem('bookings');
    return saved ? JSON.parse(saved) : INITIAL_BOOKINGS;
  });
  useEffect(() => { localStorage.setItem('bookings', JSON.stringify(bookings)); }, [bookings]);

  const addBooking = useCallback((booking) => {
    const newBooking = { ...booking, id: 'BK' + Date.now(), createdAt: new Date().toISOString().split('T')[0] };
    setBookings(prev => [...prev, newBooking]);
    return newBooking;
  }, []);

  const cancelBooking = useCallback((bookingId) => {
    setBookings(prev => prev.map(b => b.id === bookingId ? { ...b, status: 'cancelled' } : b));
  }, []);

  const updateBookingStatus = useCallback((bookingId, status) => {
    setBookings(prev => prev.map(b => b.id === bookingId ? { ...b, status } : b));
  }, []);

  // ---- WISHLIST ----
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem('wishlist');
    return saved ? JSON.parse(saved) : [];
  });
  useEffect(() => { localStorage.setItem('wishlist', JSON.stringify(wishlist)); }, [wishlist]);

  const toggleWishlist = useCallback((hotelId) => {
    setWishlist(prev => prev.includes(hotelId) ? prev.filter(id => id !== hotelId) : [...prev, hotelId]);
  }, []);

  // ---- REVIEWS ----
  const [reviews, setReviews] = useState(() => {
    const saved = localStorage.getItem('reviews');
    return saved ? JSON.parse(saved) : [];
  });
  useEffect(() => { localStorage.setItem('reviews', JSON.stringify(reviews)); }, [reviews]);

  const addReview = useCallback((review) => {
    const newReview = { ...review, id: 'RV' + Date.now(), createdAt: new Date().toISOString().split('T')[0] };
    setReviews(prev => [...prev, newReview]);
    return newReview;
  }, []);

  return (
    <AppContext.Provider value={{
      theme, setTheme,
      currentUser, login, logout, register,
      bookings, addBooking, cancelBooking, updateBookingStatus,
      wishlist, toggleWishlist,
      reviews, addReview,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() { return useContext(AppContext); }
