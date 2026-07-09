import React, { useEffect, useState } from 'react'
import api from '../api/axios'

export default function Profile() {
  const [profile, setProfile] = useState(null)
  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('')
  const [saving, setSaving] = useState(false)

  const fetchProfile = async () => {
    const res = await api.get('/users/me')
    setProfile(res.data)
    setFullName(res.data.fullName)
    setPhone(res.data.phone || '')
  }

  useEffect(() => {
    fetchProfile()
  }, [])

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    setMessage('')
    try {
      await api.put('/users/me', { fullName, phone })
      setMessage('Profile updated successfully.')
      fetchProfile()
    } catch (err) {
      setMessage(err.response?.data?.error || 'Update failed')
    } finally {
      setSaving(false)
    }
  }

  if (!profile) return <p className="text-center mt-10">Loading profile...</p>

  return (
    <div className="max-w-md mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">My Profile</h1>

      <form onSubmit={handleSave} className="bg-white shadow-sm rounded-xl p-6">
        {message && <p className="bg-primary-50 text-primary-700 text-sm p-2 rounded mb-4">{message}</p>}

        <label className="block text-sm font-medium mb-1">Email</label>
        <input
          disabled
          value={profile.email}
          className="w-full border rounded-md px-3 py-2 mb-4 bg-gray-100 text-gray-500"
        />

        <label className="block text-sm font-medium mb-1">Full Name</label>
        <input
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          className="w-full border rounded-md px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-primary-500"
        />

        <label className="block text-sm font-medium mb-1">Phone</label>
        <input
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="w-full border rounded-md px-3 py-2 mb-6 focus:outline-none focus:ring-2 focus:ring-primary-500"
        />

        <button
          type="submit"
          disabled={saving}
          className="w-full bg-primary-600 hover:bg-primary-700 text-white font-semibold py-2 rounded-md transition"
        >
          {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </form>
    </div>
  )
}
