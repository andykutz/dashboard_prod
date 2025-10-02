import React, { useEffect, useState } from 'react'
import { Link, Outlet, useNavigate } from 'react-router-dom'
import axios from 'axios'
import Breadcrumbs from './Breadcrumbs'
import Logout from '../Logout'
import ProfileDropdown from './ProfileDropdown'

const DashboardLayout = () => {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem('token')
        if (!token) {
          navigate('/login')
          return
        }
        const response = await axios.get('http://localhost:3000/auth/home', {
          headers: { Authorization: `Bearer ${token}` },
        })
        if (response.data && response.data.user) {
          setUser(response.data.user)
        } else {
          navigate('/login')
        }
      } catch (err) {
        console.error('Error fetching user:', err)
        navigate('/login')
      } finally {
        setLoading(false)
      }
    }
    fetchUser()
  }, [navigate])

  if (loading) return <p>Loading...</p>
  if (!user) return <p>No user found</p>

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-800 via-gray-800 to-blue-600 px-4">
      <div className="flex min-h-[90vh] w-full max-w-7xl rounded-2xl shadow-2xl overflow-hidden backdrop-blur-xl bg-white/10 border border-white/20">

        {/* Sidebar */}
        <aside className="w-64 p-6 text-white border-r border-white/20 bg-white/10 backdrop-blur-md">
          <div className="text-2xl font-bold mb-6">SICED Dashboard</div>
          <nav className="space-y-3">
            <Link to="/" className="block px-3 py-2 rounded-lg hover:bg-white/20">Home</Link>
            <Link to="/analytics" className="block px-3 py-2 rounded-lg hover:bg-white/20">Analytics</Link>
            <Link to="/settings" className="block px-3 py-2 rounded-lg hover:bg-white/20">Settings</Link>
          </nav>
          <div className="mt-8">
            <Logout />
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1 flex flex-col">
          {/* Top Bar */}
          <header className="flex justify-between items-center px-6 py-4 border-b border-white/20 bg-white/10 backdrop-blur-md text-white">
            <h1 className="text-xl font-bold">Dashboard</h1>
            <div className="flex items-center space-x-4">
              <span>Welcome, {user.username}!</span>
                <img
                  src={user.profile_pic 
                        ? `http://localhost:3000${user.profile_pic}` 
                        : '/src/images/profile/default.png'}
                  alt="avatar"
                  className="w-10 h-10 rounded-full border-2 border-white/50"
                />

              <ProfileDropdown username={user.username}  />
              {/* <Link to="/profile"><span>Edit profile</span></Link> */}
            </div>
          </header>

          {/* Outlet for page content */}
          <main className="p-6">
            <Breadcrumbs />
            <Outlet /> {/* <-- This is where child pages (Home, Profile) will render */}
          </main>
        </div>

      </div>
    </div>
  )
}

export default DashboardLayout
