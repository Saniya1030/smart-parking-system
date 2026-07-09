import React, { useEffect, useState } from 'react'
import api from '../api/axios'

const statusStyles = {
  ACTIVE: 'bg-green-100 text-green-700',
  CANCELLED: 'bg-gray-200 text-gray-600',
  COMPLETED: 'bg-blue-100 text-blue-700',
}

export default function BookingHistory() {
  const [bookings, setBookings] = useState([])
  const [error, setError] = useState('')
  const [cancellingId, setCancellingId] = useState(null)

  const fetchBookings = async () => {
    const res = await api.get('/bookings/my')
    setBookings(res.data)
  }

  useEffect(() => {
    fetchBookings()
  }, [])

  const handleCancel = async (bookingId) => {
    setCancellingId(bookingId)
    setError('')
    try {
      await api.put(`/bookings/${bookingId}/cancel`)
      await fetchBookings()
    } catch (err) {
      setError(err.response?.data?.error || 'Cancel failed')
    } finally {
      setCancellingId(null)
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">My Booking History</h1>

      {error && <p className="bg-red-50 text-red-600 text-sm p-2 rounded mb-4">{error}</p>}

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
            <tr>
              <th className="px-4 py-3">Slot</th>
              <th className="px-4 py-3">Floor</th>
              <th className="px-4 py-3">Booked At</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((b) => (
              <tr key={b.id} className="border-t">
                <td className="px-4 py-3 font-medium">{b.slot?.slotNumber}</td>
                <td className="px-4 py-3">{b.slot?.floor?.name}</td>
                <td className="px-4 py-3">{new Date(b.bookedAt).toLocaleString()}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${statusStyles[b.status]}`}>
                    {b.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  {b.status === 'ACTIVE' && (
                    <button
                      onClick={() => handleCancel(b.id)}
                      disabled={cancellingId === b.id}
                      className="text-red-600 hover:underline text-sm font-medium"
                    >
                      {cancellingId === b.id ? 'Cancelling...' : 'Cancel'}
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {bookings.length === 0 && (
          <p className="text-gray-500 text-center py-8">You haven't made any bookings yet.</p>
        )}
      </div>
    </div>
  )
}
