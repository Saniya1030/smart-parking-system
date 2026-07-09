import React, { useEffect, useState } from 'react'
import api from '../../api/axios'

export default function ManageFloors() {
  const [floors, setFloors] = useState([])
  const [name, setName] = useState('')
  const [floorNumber, setFloorNumber] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [error, setError] = useState('')

  const fetchFloors = async () => {
    const res = await api.get('/floors')
    setFloors(res.data)
  }

  useEffect(() => {
    fetchFloors()
  }, [])

  const resetForm = () => {
    setName('')
    setFloorNumber('')
    setEditingId(null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      const payload = { name, floorNumber: floorNumber ? Number(floorNumber) : null }
      if (editingId) {
        await api.put(`/admin/floors/${editingId}`, payload)
      } else {
        await api.post('/admin/floors', payload)
      }
      resetForm()
      fetchFloors()
    } catch (err) {
      setError(err.response?.data?.error || 'Save failed')
    }
  }

  const handleEdit = (floor) => {
    setEditingId(floor.id)
    setName(floor.name)
    setFloorNumber(floor.floorNumber ?? '')
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this floor? Slots on it will also be removed.')) return
    try {
      await api.delete(`/admin/floors/${id}`)
      fetchFloors()
    } catch (err) {
      setError(err.response?.data?.error || 'Delete failed')
    }
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Manage Parking Floors</h1>

      {error && <p className="bg-red-50 text-red-600 text-sm p-2 rounded mb-4">{error}</p>}

      <form onSubmit={handleSubmit} className="bg-white shadow-sm rounded-xl p-6 mb-6 flex gap-4 items-end flex-wrap">
        <div>
          <label className="block text-sm font-medium mb-1">Floor Name</label>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Floor 1"
            className="border rounded-md px-3 py-2"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Floor Number</label>
          <input
            type="number"
            value={floorNumber}
            onChange={(e) => setFloorNumber(e.target.value)}
            placeholder="e.g. 1"
            className="border rounded-md px-3 py-2 w-28"
          />
        </div>
        <button type="submit" className="bg-primary-600 hover:bg-primary-700 text-white font-semibold px-4 py-2 rounded-md">
          {editingId ? 'Update Floor' : 'Add Floor'}
        </button>
        {editingId && (
          <button type="button" onClick={resetForm} className="text-gray-500 px-2">
            Cancel
          </button>
        )}
      </form>

      <div className="bg-white rounded-xl shadow-sm divide-y">
        {floors.map((f) => (
          <div key={f.id} className="flex items-center justify-between px-4 py-3">
            <div>
              <p className="font-medium">{f.name}</p>
              <p className="text-xs text-gray-500">Floor #{f.floorNumber ?? '-'}</p>
            </div>
            <div className="flex gap-3 text-sm font-medium">
              <button onClick={() => handleEdit(f)} className="text-primary-600 hover:underline">Edit</button>
              <button onClick={() => handleDelete(f.id)} className="text-red-600 hover:underline">Delete</button>
            </div>
          </div>
        ))}
        {floors.length === 0 && <p className="text-gray-500 text-center py-8">No floors yet.</p>}
      </div>
    </div>
  )
}
