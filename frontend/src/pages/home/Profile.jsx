import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Profile = () => {
  const [user, setUser] = useState(null)
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [profilePic, setProfilePic] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const fetchProfile = async () => {

      try {
        const token = localStorage.getItem('token')
        const response = await axios.get('http://localhost:3000/profile', {
          headers: { Authorization: `Bearer ${token}` },
        })
        
          if (response.data && response.data.user) {
            setUser(response.data.user)
            setUsername(response.data.user.username || '')
            setEmail(response.data.user.email || '')
          } else {
            console.error("No user data returned")
            navigate('/login')
          }
      } catch (err) {
        console.error('Error fetching profile:', err)
        navigate('/login')
      }
    }
    fetchProfile()
  }, [navigate])

  const handleUpdate = async (e) => {
    e.preventDefault()
    try {
      const token = localStorage.getItem('token')
      const formData = new FormData()
      formData.append('username', username)
      formData.append('email', email)
      if (profilePic) {
        formData.append('profile_pic', profilePic)
      }

      await axios.put('http://localhost:3000/profile', formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data',
        },
      })
      console.log(user.profile_pic)
      alert('Profile updated successfully!')
    } catch (err) {
      console.error('Error updating profile:', err)
    }
  }

  if (!user) return <p>Loading...</p>

  return (
<div className="flex flex-col items-center auto bg-gradient-to-br from-gray-800 via-gray-800 to-blue-600 px-4 py-10">
  <h2 className="text-2xl font-bold text-white mb-6">Edit Profile</h2>

{/*   <img
    src={user.profile_pic ? `http://localhost:3000${user.profile_pic}` : '/src/images/profile/default.png'}
    alt="avatar"
    className="w-36 h-36 rounded-full border-4 border-white/50 mb-6 object-cover shadow-lg"
  /> */}
<img
  src={
    profilePic
      ? URL.createObjectURL(profilePic)   // show selected file
      : user.profile_pic
      ? `http://localhost:3000${user.profile_pic}` // show uploaded image
      : '/src/images/profile/default.png'         // fallback
  }
  alt="avatar"
  className="w-36 h-36 rounded-full border-4 border-white/50 mb-6 object-cover shadow-lg"
/>

  <form 
    onSubmit={handleUpdate} 
    className="w-full max-w-md bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 space-y-4 shadow-lg"
  >
    <div className="flex flex-col">
      <label className="text-white mb-1 font-semibold">Username:</label>
      
      <input 
        type="text" 
        value={username} 
        onChange={(e) => setUsername(e.target.value)}
        className="px-4 py-2 rounded-md border border-white/20 bg-white/10 text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
    </div>

    <div className="flex flex-col">
      <label className="text-white mb-1 font-semibold">Email:</label>
      <input 
        type="email" 
        value={email} 
        onChange={(e) => setEmail(e.target.value)}
        className="px-4 py-2 rounded-md border border-white/20 bg-white/10 text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
    </div>

    <div className="flex flex-col">
      <label className="text-white mb-1 font-semibold">Profile Picture:</label>
      <input 
        type="file" 
        onChange={(e) => setProfilePic(e.target.files[0])}
        className="text-white"
      />
    </div>

    <button 
      type="submit" 
      className="w-full py-2 mt-4 bg-blue-500 hover:bg-blue-600 text-white font-bold rounded-md transition"
    >
      Update Profile
    </button>
  </form>
</div>
  )
}

export default Profile
