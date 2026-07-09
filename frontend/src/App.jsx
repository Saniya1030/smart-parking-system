import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'
import { useAuth } from './context/AuthContext'

import Login from './pages/Login'
import Register from './pages/Register'
import Slots from './pages/Slots'
import BookingHistory from './pages/BookingHistory'
import Profile from './pages/Profile'

import AdminDashboard from './pages/admin/AdminDashboard'
import ManageFloors from './pages/admin/ManageFloors'
import ManageSlots from './pages/admin/ManageSlots'
import AllBookings from './pages/admin/AllBookings'
import AllUsers from './pages/admin/AllUsers'

function HomeRedirect() {
  const { user, isAdmin } = useAuth()
  console.log(user);
  console.log(isAdmin);
  if (!user) return <Navigate to="/login" replace />
  return <Navigate to={isAdmin ? '/admin' : '/slots'} replace />
}

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomeRedirect />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* User routes */}
        <Route path="/slots" element={<ProtectedRoute><Slots /></ProtectedRoute>} />
        <Route path="/bookings" element={<ProtectedRoute><BookingHistory /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />

        {/* Admin routes */}
        <Route path="/admin" element={<ProtectedRoute adminOnly><AdminDashboard /></ProtectedRoute>} />
        <Route path="/admin/floors" element={<ProtectedRoute adminOnly><ManageFloors /></ProtectedRoute>} />
        <Route path="/admin/slots" element={<ProtectedRoute adminOnly><ManageSlots /></ProtectedRoute>} />
        <Route path="/admin/bookings" element={<ProtectedRoute adminOnly><AllBookings /></ProtectedRoute>} />
        <Route path="/admin/users" element={<ProtectedRoute adminOnly><AllUsers /></ProtectedRoute>} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}
