import React from 'react'

const statusStyles = {
  AVAILABLE: 'bg-green-100 text-green-700 border-green-300',
  OCCUPIED: 'bg-red-100 text-red-700 border-red-300',
  MAINTENANCE: 'bg-yellow-100 text-yellow-700 border-yellow-300',
}

export default function SlotCard({ slot, onBook, booking = false }) {
  const canBook = slot.status === 'AVAILABLE'

  return (
    <div className={`rounded-xl border-2 p-4 flex flex-col gap-2 ${statusStyles[slot.status]}`}>
      <div className="flex items-center justify-between">
        <span className="text-lg font-bold">{slot.slotNumber}</span>
        <span className="text-xs font-semibold uppercase tracking-wide">{slot.status}</span>
      </div>
      <div className="text-sm opacity-80">
        <p>Vehicle: {slot.vehicleType}</p>
        <p>Floor: {slot.floor?.name}</p>
      </div>
      {onBook && (
        <button
          disabled={!canBook || booking}
          onClick={() => onBook(slot.id)}
          className={`mt-2 w-full py-1.5 rounded-md text-sm font-semibold transition ${
            canBook
              ? 'bg-primary-600 text-white hover:bg-primary-700'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          {booking ? 'Booking...' : canBook ? 'Book Slot' : 'Unavailable'}
        </button>
      )}
    </div>
  )
}
