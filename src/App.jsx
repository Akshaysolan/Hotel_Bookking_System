import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AppProvider, useApp } from './context/AppContext.jsx'

// Shared
import Navbar from './components/shared/Navbar.jsx'

// User Pages
import HomePage from './pages/user/HomePage.jsx'
import HotelsPage from './pages/user/HotelsPage.jsx'
import HotelDetailPage from './pages/user/HotelDetailPage.jsx'
import BookingPage from './pages/user/BookingPage.jsx'
import MyBookingsPage from './pages/user/MyBookingsPage.jsx'
import WishlistPage from './pages/user/WishlistPage.jsx'
import ProfilePage from './pages/user/ProfilePage.jsx'
import LoginPage from './pages/user/LoginPage.jsx'

// Admin Pages
import AdminLayout from './components/admin/AdminLayout.jsx'
import AdminDashboard from './pages/admin/AdminDashboard.jsx'
import AdminHotels from './pages/admin/AdminHotels.jsx'
import AdminBookings from './pages/admin/AdminBookings.jsx'
import AdminUsers from './pages/admin/AdminUsers.jsx'
import AdminSettings from './pages/admin/AdminSettings.jsx'

function ProtectedRoute({ children, adminOnly = false }) {
  const { currentUser } = useApp()
  if (!currentUser) return <Navigate to="/login" replace />
  if (adminOnly && currentUser.role !== 'admin') return <Navigate to="/" replace />
  return children
}

function AppRoutes() {
  const { currentUser } = useApp()
  return (
    <>
      <Routes>
        {/* Admin Routes */}
        <Route path="/admin/*" element={
          <ProtectedRoute adminOnly>
            <AdminLayout />
          </ProtectedRoute>
        }>
          <Route index element={<AdminDashboard />} />
          <Route path="hotels" element={<AdminHotels />} />
          <Route path="bookings" element={<AdminBookings />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="settings" element={<AdminSettings />} />
        </Route>

        {/* User Routes */}
        <Route path="/*" element={
          <>
            <Navbar />
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/hotels" element={<HotelsPage />} />
              <Route path="/hotels/:id" element={<HotelDetailPage />} />
              <Route path="/login" element={currentUser ? <Navigate to="/" /> : <LoginPage />} />
              <Route path="/book/:roomId" element={<ProtectedRoute><BookingPage /></ProtectedRoute>} />
              <Route path="/my-bookings" element={<ProtectedRoute><MyBookingsPage /></ProtectedRoute>} />
              <Route path="/wishlist" element={<ProtectedRoute><WishlistPage /></ProtectedRoute>} />
              <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
            </Routes>
          </>
        } />
      </Routes>
      <Toaster position="top-right" toastOptions={{ className: 'toast-custom', duration: 3000 }} />
    </>
  )
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AppProvider>
  )
}
