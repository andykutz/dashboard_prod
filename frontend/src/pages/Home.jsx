/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect } from 'react'
import axios from 'axios'
import {Link, useNavigate} from 'react-router-dom'

const Home = () => {
  
  const navigate = useNavigate()

  const fetchUser = async ()  => {
        try { 

            const token = localStorage.getItem('token')
            if (!token) {
            navigate('/login')
            return
            }

          const response = await axios.get('http://localhost:3000/auth/home', {
          headers: {
            Authorization : `Bearer ${token}`
            }
          })

          if(response.status !== 200){
            navigate('/login')
            console.log('Invalid response from server')
          }
        }catch(err) { 
            navigate('/login')
            console.error('Error fetching user:', err)
            console.log(err) 
          }
  }

 useEffect(() => {
    fetchUser()
  }, [])
  
  return (
    <div className='text-3xl text-blue-500'>Home</div>
  )
}

export default Home
