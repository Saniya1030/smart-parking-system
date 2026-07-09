import React, { useEffect } from 'react'

// Simple auto-dismissing toast used for WebSocket notifications
export default function Toast({ message, onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 4000)
    return () => clearTimeout(timer)
  }, [onClose])

  return (
    <div className="fixed bottom-5 right-5 bg-gray-900 text-white px-4 py-3 rounded-lg shadow-lg text-sm animate-fade-in z-50">
      {message}
    </div>
  )
}
