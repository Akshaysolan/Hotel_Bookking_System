# 🏨 LuxeStay — Premium Hotel Booking App

Built with **React 18 + Vite** (works with Node 16, 18, 20, 22+)

---

## 🚀 Quick Start

```bash
npm install
npm run dev       # starts at http://localhost:3000
```

### Build for Production
```bash
npm run build     # outputs to /dist
npm run preview   # preview production build
```

---

## 🔐 Demo Credentials

| Role  | Email                  | Password  |
|-------|------------------------|-----------|
| User  | priya@example.com      | user123   |
| Admin | admin@luxestay.com     | admin123  |

---

## ✨ Features

### User Features
- 🏠 **Homepage** — Hero search, featured hotels, popular destinations, testimonials
- 🔍 **Hotel Listings** — Filter by category, price, rating; sort; grid/list view
- 🏨 **Hotel Detail** — Multi-image gallery, lightbox, **360° panorama viewer**
- 📅 **Booking Flow** — 3-step wizard (Details → Payment → Confirmation)
- 💳 **Animated credit card** preview with form validation
- 📋 **My Bookings** — Filter by status, cancel bookings
- ❤️ **Wishlist** — Save & manage favorite hotels
- 👤 **Profile** — View/edit info, booking history, stats
- 🎨 **5 Themes** — Light, Dark, Ocean, Forest, Midnight
- 📱 **Fully Responsive** — Mobile-first design

### Admin Features
- 📊 **Dashboard** — Revenue stats, booking overview, recent activity
- 🏨 **Hotel Management** — Add/edit hotels, toggle featured
- 📋 **Bookings** — Confirm/reject/cancel, search & filter
- 👥 **Users** — View all users, roles, spending history
- ⚙️ **Settings** — Theme, tax rates, notifications, security

---

## 🚀 Deploy to Vercel

### Option 1: Vercel CLI
```bash
npm install -g vercel
vercel
```

### Option 2: GitHub → Vercel Dashboard
1. Push to GitHub
2. Go to vercel.com → **New Project** → Import repo
3. Framework: **Vite** (auto-detected)
4. Click **Deploy** — live in ~60 seconds!

The `vercel.json` handles SPA routing automatically.

---

## 📁 Structure

```
src/
├── main.jsx              ← Entry point (Vite)
├── App.jsx               ← Router
├── index.css             ← Global styles + 5 CSS themes
├── context/AppContext.jsx ← Auth, bookings, wishlist, theme
├── data/hotels.js        ← All mock data
├── components/
│   ├── shared/           Navbar, HotelCard
│   └── admin/            AdminLayout (collapsible sidebar)
└── pages/
    ├── user/             Home, Hotels, HotelDetail, Booking,
    │                     MyBookings, Wishlist, Profile, Login
    └── admin/            Dashboard, Hotels, Bookings, Users, Settings
```

---

## 🛠 Tech Stack
- React 18 + Vite 5
- React Router v6
- Lucide React icons
- React Hot Toast
- CSS Custom Properties (5 themes)
- localStorage for persistence
