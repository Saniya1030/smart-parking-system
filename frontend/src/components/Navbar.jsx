import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { user, logout, isAdmin } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <nav className="bg-primary-700 text-white px-6 py-4 flex items-center justify-between shadow-md">
      <Link to="/" className="text-xl font-bold tracking-tight">
        🅿️ ParkEasy
      </Link>

      <div className="flex items-center gap-5 text-sm font-medium">
        {user && !isAdmin && (
          <>
            <Link to="/slots" className="hover:text-primary-100">Slots</Link>
            <Link to="/bookings" className="hover:text-primary-100">My Bookings</Link>
            <Link to="/profile" className="hover:text-primary-100">Profile</Link>
          </>
        )}

        {user && isAdmin && (
          <>
            <Link to="/admin" className="hover:text-primary-100">Dashboard</Link>
            <Link to="/admin/floors" className="hover:text-primary-100">Floors</Link>
            <Link to="/admin/slots" className="hover:text-primary-100">Slots</Link>
            <Link to="/admin/bookings" className="hover:text-primary-100">Bookings</Link>
            <Link to="/admin/users" className="hover:text-primary-100">Users</Link>
          </>
        )}

        {user ? (
          <div className="flex items-center gap-3">
            <span className="text-primary-100">{user.fullName}</span>
            <button
              onClick={handleLogout}
              className="bg-primary-600 hover:bg-primary-500 px-3 py-1.5 rounded-md transition"
            >
              Logout
            </button>
          </div>
        ) : (
          <div className="flex gap-3">
            <Link to="/login" className="hover:text-primary-100">Login</Link>
            <Link to="/register" className="bg-primary-600 hover:bg-primary-500 px-3 py-1.5 rounded-md transition">
              Register
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}
