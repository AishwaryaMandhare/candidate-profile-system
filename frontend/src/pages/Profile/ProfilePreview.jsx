import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'

const ProfilePreview = () => {
  const { profile } = useSelector((state) => state.profile)
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleDownload = () => {
    toast.info('Redirecting to payment...')
    navigate('/payment')
  }

  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-700 mb-4">No Profile Found</h2>
          <button
            onClick={() => navigate('/profile/create')}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
          >
            Create Profile
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-lg shadow-md">
        <h2 className="text-3xl font-bold text-center mb-6 text-blue-600">Profile Preview</h2>
        
        {/* Personal Information */}
        <div className="mb-6 border-b pb-4">
          <h3 className="text-xl font-semibold mb-3 text-gray-700">Personal Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600">Full Name</p>
              <p className="font-medium text-gray-800">{profile.fullName}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Email</p>
              <p className="font-medium text-gray-800">{profile.email}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Phone</p>
              <p className="font-medium text-gray-800">{profile.phone}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Address</p>
              <p className="font-medium text-gray-800">{profile.address}</p>
            </div>
          </div>
        </div>

        {/* Education */}
        <div className="mb-6 border-b pb-4">
          <h3 className="text-xl font-semibold mb-3 text-gray-700">Education</h3>
          <p className="text-gray-800 whitespace-pre-line">{profile.education}</p>
        </div>

        {/* Experience */}
        <div className="mb-6 border-b pb-4">
          <h3 className="text-xl font-semibold mb-3 text-gray-700">Experience</h3>
          <p className="text-gray-800 whitespace-pre-line">{profile.experience}</p>
        </div>

        {/* Skills */}
        <div className="mb-6">
          <h3 className="text-xl font-semibold mb-3 text-gray-700">Skills</h3>
          <p className="text-gray-800 whitespace-pre-line">{profile.skills}</p>
        </div>

        {/* Download Button */}
        <div className="flex gap-4">
          <button
            onClick={() => navigate('/profile/create')}
            className="flex-1 bg-gray-500 text-white py-3 rounded-lg hover:bg-gray-600 font-medium"
          >
            Edit Profile
          </button>
          <button
            onClick={handleDownload}
            disabled={loading}
            className="flex-1 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 disabled:bg-gray-400 font-medium"
          >
            {loading ? 'Processing...' : 'Download PDF (Pay ₹99)'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProfilePreview
