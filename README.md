# ParkAstraX - Smart Parking Management System

A modern, full-stack parking management application built with FastAPI, React, and MongoDB.

## 🚀 Features

- **JWT Authentication** - Secure user signup and login
- **Real-time Slot Availability** - View all 8 parking slots in real-time
- **Smart Booking System** - Select slots, enter duration, and calculate costs automatically
- **Razorpay Payment Integration** - Secure payment processing (setup required)
- **Booking History** - View and manage all your bookings
- **Responsive Design** - Beautiful UI that works on all devices

## 📁 Project Structure

### Backend (`/app/backend/`)
- **Properly structured with multiple files:**
  - `models/` - User, Booking, Slot, Payment models
  - `routes/` - Auth, Booking, Slot, Payment endpoints
  - `services/` - Business logic separation
  - `utils/` - Database connection, JWT security

### Frontend (`/app/frontend/src/`)
- **Clean component architecture:**
  - `pages/` - Home, Login, Signup, Dashboard, History
  - `components/` - Navbar, SlotCard, BookingForm, PaymentModal
  - `services/` - API integration layer
  - `context/` - Authentication state management

## 🔧 Setup Instructions

### 1. Razorpay Integration (Optional but recommended)

Get API keys from [Razorpay Dashboard](https://dashboard.razorpay.com/):

**Backend (.env):**
```env
RAZORPAY_KEY_ID=your_key_id_here
RAZORPAY_KEY_SECRET=your_secret_here
```

**Frontend (.env):**
```env
REACT_APP_RAZORPAY_KEY_ID=your_key_id_here
```

### 2. Test the Application

**Test Credentials:**
- Create any user via signup
- Test payment with Razorpay test card: 4111 1111 1111 1111

## 💰 Pricing

- **Rate:** ₹50 per hour
- **Slots:** 8 available parking slots
- **Duration:** 0.5 to 24 hours

## 📋 API Endpoints

- `POST /api/auth/signup` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/slots` - Get all slots
- `POST /api/bookings` - Create booking
- `GET /api/bookings` - Get user bookings
- `DELETE /api/bookings/{id}` - Cancel booking
- `POST /api/payments/create-order` - Create payment
- `POST /api/payments/verify` - Verify payment

## 🎨 Design

- Modern dark theme with cyan accents
- Space Grotesk font for headings
- Smooth animations and hover effects
- Fully responsive design

## 📝 Notes

- Code is properly split into multiple files as requested
- JWT authentication implemented
- Razorpay integration ready (add keys to enable)
- Vehicle misalignment notification can be added via API endpoint
- All 8 slots initialized automatically
