import React, { useEffect, useState } from 'react'
import api from '../../api/axios'

export default function ManageSlots() {
  const [slots, setSlots] = useState([])
  const [floors, setFloors] = useState([])
  const [slotNumber, setSlotNumber] = useState('')
  const [vehicleType, setVehicleType] = useState('CAR')
  const [floorId, setFloorId] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [error, setError] = useState('')

  const fetchAll = async () => {
    const [slotsRes, floorsRes] = await Promise.all([
      api.get('/admin/slots'),
      api.get('/floors'),
    ])
    setSlots(slotsRes.data)
    setFloors(floorsRes.data)
    if (!floorId && floorsRes.data.length > 0) setFloorId(floorsRes.data[0].id)
  }

  useEffect(() => {
    fetchAll()
  }, [])

  const resetForm = () => {
    setSlotNumber('')
    setVehicleType('CAR')
    setEditingId(null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      const payload = { slotNumber, vehicleType, floorId: Number(floorId) }
      if (editingId) {
        await api.put(`/admin/slots/${editingId}`, payload)
      } else {
        await api.post('/admin/slots', payload)
      }
      resetForm()
      fetchAll()
    } catch (err) {
      setError(err.response?.data?.error || 'Save failed')
    }
  }

  const handleEdit = (slot) => {
    setEditingId(slot.id)
    setSlotNumber(slot.slotNumber)
    setVehicleType(slot.vehicleType)
    setFloorId(slot.floor?.id ?? '')
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this slot?')) return
    try {
      await api.delete(`/admin/slots/${id}`)
      fetchAll()
    } catch (err) {
      setError(err.response?.data?.error || 'Delete failed')
    }
  }

  const handleStatusChange = async (id, status) => {
    try {
      await api.patch(`/admin/slots/${id}/status`, null, { params: { status } })
      fetchAll()
    } catch (err) {
      setError(err.response?.data?.error || 'Status update failed')
    }
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Manage Parking Slots</h1>

      {error && <p className="bg-red-50 text-red-600 text-sm p-2 rounded mb-4">{error}</p>}

      <form onSubmit={handleSubmit} className="bg-white shadow-sm rounded-xl p-6 mb-6 flex gap-4 items-end flex-wrap">
        <div>
          <label className="block text-sm font-medium mb-1">Slot Number</label>
          <input
            required
            value={slotNumber}
            onChange={(e) => setSlotNumber(e.target.value)}
            placeholder="e.g. A1"
            className="border rounded-md px-3 py-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Vehicle Type</label>
          <select value={vehicleType} onChange={(e) => setVehicleType(e.target.value)} className="border rounded-md px-3 py-2">
            <option value="CAR">Car</option>
            <option value="BIKE">Bike</option>
            <option value="TRUCK">Truck</option>
            <option value="EV">EV</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Floor</label>
          <select value={floorId} onChange={(e) => setFloorId(e.target.value)} className="border rounded-md px-3 py-2">
            {floors.map((f) => (
              <option key={f.id} value={f.id}>{f.name}</option>
            ))}
          </select>
        </div>

        <button type="submit" className="bg-primary-600 hover:bg-primary-700 text-white font-semibold px-4 py-2 rounded-md">
          {editingId ? 'Update Slot' : 'Add Slot'}
        </button>
        {editingId && (
          <button type="button" onClick={resetForm} className="text-gray-500 px-2">
            Cancel
          </button>
        )}
      </form>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
            <tr>
              <th className="px-4 py-3">Slot</th>
              <th className="px-4 py-3">Vehicle</th>
              <th className="px-4 py-3">Floor</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {slots.map((s) => (
              <tr key={s.id} className="border-t">
                <td className="px-4 py-3 font-medium">{s.slotNumber}</td>
                <td className="px-4 py-3">{s.vehicleType}</td>
                <td className="px-4 py-3">{s.floor?.name}</td>
                <td className="px-4 py-3">
                  <select
                    value={s.status}
                    onChange={(e) => handleStatusChange(s.id, e.target.value)}
                    className="border rounded-md px-2 py-1 text-xs"
                  >
                    <option value="AVAILABLE">Available</option>
                    <option value="OCCUPIED">Occupied</option>
                    <option value="MAINTENANCE">Maintenance</option>
                  </select>
                </td>
                <td className="px-4 py-3 flex gap-3">
                  <button onClick={() => handleEdit(s)} className="text-primary-600 hover:underline">Edit</button>
                  <button onClick={() => handleDelete(s.id)} className="text-red-600 hover:underline">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {slots.length === 0 && <p className="text-gray-500 text-center py-8">No slots yet.</p>}
      </div>
    </div>
  )
}
