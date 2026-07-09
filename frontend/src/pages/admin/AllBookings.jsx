import React, { useEffect, useState } from 'react'
import api from '../../api/axios'

const statusStyles = {
  ACTIVE: 'bg-green-100 text-green-700',
  CANCELLED: 'bg-gray-200 text-gray-600',
  COMPLETED: 'bg-blue-100 text-blue-700',
}

export default function AllBookings() {
  const [bookings, setBookings] = useState([])

  useEffect(() => {
    api.get('/admin/bookings').then((res) => setBookings(res.data))
  }, [])

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">All Bookings</h1>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
            <tr>
              <th className="px-4 py-3">User</th>
              <th className="px-4 py-3">Slot</th>
              <th className="px-4 py-3">Floor</th>
              <th className="px-4 py-3">Booked At</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((b) => (
              <tr key={b.id} className="border-t">
                <td className="px-4 py-3">{b.user?.fullName}</td>
                <td className="px-4 py-3 font-medium">{b.slot?.slotNumber}</td>
                <td className="px-4 py-3">{b.slot?.floor?.name}</td>
                <td className="px-4 py-3">{new Date(b.bookedAt).toLocaleString()}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${statusStyles[b.status]}`}>
                    {b.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {bookings.length === 0 && <p className="text-gray-500 text-center py-8">No bookings yet.</p>}
      </div>
    </div>
  )
}
