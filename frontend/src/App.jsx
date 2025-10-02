import { BrowserRouter, Routes, Route } from 'react-router-dom'
import DashboardLayout from './pages/layouts/DashboardLayout'
import Home from './pages/Home'
import Profile from './pages/home/Profile'
import Login from './pages/Login'
import Register from './pages/Register'
import Logout from './pages/Logout'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DashboardLayout />}>
          <Route index element={<Home />} />       {/* / */}
              <Route path="profile" element={<Profile />} />  {/* /profile */}
          </Route>
          
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/logout" element={<Logout />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
