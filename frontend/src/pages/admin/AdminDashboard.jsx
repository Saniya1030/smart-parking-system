import React, { useEffect, useState } from 'react'
import api from '../../api/axios'

function StatCard({ label, value, accent }) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <p className="text-sm text-gray-500">{label}</p>
      <p className={`text-3xl font-bold mt-1 ${accent}`}>{value}</p>
    </div>
  )
}

export default function AdminDashboard() {
  const [stats, setStats] = useState(null)

  useEffect(() => {
    api.get('/admin/dashboard').then((res) => setStats(res.data))
  }, [])

  if (!stats) return <p className="text-center mt-10">Loading dashboard...</p>

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <StatCard label="Total Slots" value={stats.totalSlots} accent="text-gray-900" />
        <StatCard label="Available" value={stats.availableSlots} accent="text-green-600" />
        <StatCard label="Occupied" value={stats.occupiedSlots} accent="text-red-600" />
        <StatCard label="Maintenance" value={stats.maintenanceSlots} accent="text-yellow-600" />
        <StatCard label="Today's Bookings" value={stats.todaysBookings} accent="text-primary-600" />
        <StatCard label="Total Users" value={stats.totalUsers} accent="text-gray-900" />
      </div>
    </div>
  )
}
