import React, { useState } from 'react'
import {Link, useNavigate} from 'react-router-dom'
import axios from 'axios'

const Register = () => {

  const [values, setValues] = useState({
    username: '',
    email: '',
    password: ''
  })

  const navigate = useNavigate()

  const handleChanges = (e) => {
      setValues({...values, [e.target.name]:e.target.value})
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
          const response = await axios.post('http://localhost:3000/auth/register', values)
          if(response.status === 201) {
            navigate('/login');
            console.log('should re-route to login');
          }
    } catch(err){ 
      console.log(err)
    }
  }
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-800 via-gray-800 to-blue-600 px-4">
      <div>
          <form onSubmit={handleSubmit} className="backdrop-blur-xl bg-white/10 p-6 sm:p-20 rounded-2xl shadow-2xl w-full max-w-md border border-white/20">
            <h2 className="text-xl sm:text-2xl font-bold text-white text-center mb-6">Registration</h2>
            <div className="mb-4">
              <label htmlFor="username" className="block text-gray-200 font-medium mb-2">Username:</label>
              <input
                type="text"
                id="username"
                name="username"
                placeholder="Enter your username"
                required
                onChange={handleChanges}
                className="w-full px-4 py-2 rounded-lg bg-white/20 border border-white/30 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            <div className="mb-6">
              <label htmlFor="email" className="block text-gray-200 font-medium mb-2">Email Address:</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email address"
                required
                onChange={handleChanges}
                className="w-full px-4 py-2 rounded-lg bg-white/20 border border-white/30 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            <div className="mb-6">
              <label htmlFor="password" className="block text-gray-200 font-medium mb-2">Password:</label>
              <input
                type="password"
                id="password"
                name="password"
                placeholder="Enter your Password"
                required
                onChange={handleChanges}
                className="w-full px-4 py-2 rounded-lg bg-white/20 border border-white/30 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            <button type="submit"
            className="w-full bg-blue-500/70 hover:bg-green-600/80 text-white font-semibold py-2 px-4 rounded-lg shadow-lg transition duration-300"
            >Submit</button>
          </form>
          <div className="text-center text-white font-bold">
            <p>Already have an account</p><Link  className="text-blue-500" to='/login'>Login</Link>
          </div>
      </div>
    </div>
  )
}

export default Register
