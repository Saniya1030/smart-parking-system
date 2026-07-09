import React, { useEffect, useState } from 'react'
import api from '../api/axios'
import SlotCard from '../components/SlotCard'
import Toast from '../components/Toast'
import { connectSocket } from '../utils/socket'

export default function Slots() {
  const [slots, setSlots] = useState([])
  const [floors, setFloors] = useState([])
  const [floorId, setFloorId] = useState('')
  const [vehicleType, setVehicleType] = useState('')
  const [bookingId, setBookingId] = useState(null)
  const [toast, setToast] = useState(null)
  const [error, setError] = useState('')

  // ---------------- Fetch Floors ----------------
  const fetchFloors = async () => {
    try {
      const res = await api.get('/floors')
      setFloors(res.data)
    } catch (err) {
      console.error('Failed to load floors', err)
    }
  }

  // ---------------- Fetch Slots ----------------
  const fetchSlots = async () => {
    try {
      const params = {}

      if (floorId) params.floorId = floorId
      if (vehicleType) params.vehicleType = vehicleType

      const res = await api.get('/slots', { params })
      setSlots(res.data)
    } catch (err) {
      console.error('Failed to load slots', err)
      setError('Failed to load slots')
    }
  }

  useEffect(() => {
    fetchFloors()
  }, [])

  useEffect(() => {
    fetchSlots()
  }, [floorId, vehicleType])

  // ---------------- WebSocket ----------------
  useEffect(() => {
    try {
      connectSocket((stomp) => {
        if (!stomp) return

        stomp.subscribe('/topic/slots', (message) => {
          const updatedSlot = JSON.parse(message.body)

          setSlots((prev) => {
            const exists = prev.some((slot) => slot.id === updatedSlot.id)

            if (exists) {
              return prev.map((slot) =>
                slot.id === updatedSlot.id ? updatedSlot : slot
              )
            }

            return [...prev, updatedSlot]
          })
        })

        stomp.subscribe('/topic/notifications', (message) => {
          const data = JSON.parse(message.body)
          setToast(data.message)
        })
      })
    } catch (err) {
      console.log('WebSocket not connected')
    }

    return () => {
      // keep socket alive
    }
  }, [])

  // ---------------- Book Slot ----------------
  const handleBook = async (slotId) => {
    setBookingId(slotId)
    setError('')

    try {
      await api.post(`/bookings/${slotId}`)
      fetchSlots()
    } catch (err) {
      setError(err.response?.data?.error || 'Booking failed')
    } finally {
      setBookingId(null)
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">

      <h1 className="text-2xl font-bold mb-6">
        Available Parking Slots
      </h1>

      <div className="flex gap-4 mb-6">

        <select
          value={floorId}
          onChange={(e) => setFloorId(e.target.value)}
          className="border rounded-md px-3 py-2"
        >
          <option value="">All Floors</option>

          {floors.map((floor) => (
            <option key={floor.id} value={floor.id}>
              {floor.name}
            </option>
          ))}
        </select>

        <select
          value={vehicleType}
          onChange={(e) => setVehicleType(e.target.value)}
          className="border rounded-md px-3 py-2"
        >
          <option value="">All Vehicle Types</option>
          <option value="CAR">Car</option>
          <option value="BIKE">Bike</option>
          <option value="TRUCK">Truck</option>
          <option value="EV">EV</option>
        </select>

      </div>

      {error && (
        <div className="bg-red-100 text-red-600 p-3 rounded mb-4">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">

        {slots.length > 0 ? (
          slots.map((slot) => (
            <SlotCard
              key={slot.id}
              slot={slot}
              onBook={handleBook}
              booking={bookingId === slot.id}
            />
          ))
        ) : (
          <p className="text-gray-500 col-span-full text-center">
            No slots available.
          </p>
        )}

      </div>

      {toast && (
        <Toast
          message={toast}
          onClose={() => setToast(null)}
        />
      )}

    </div>
  )
}