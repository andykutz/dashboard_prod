import React from 'react';
import { useNavigate } from 'react-router-dom';

const Logout = () => {
  const navigate = useNavigate();

  // logout as a variable (arrow function)
  const logout = () => {
    try {
      localStorage.removeItem('token'); // clear JWT
      alert('You have been logged out.');
      navigate('/login'); // redirect to login page
    } catch (err) {
      console.error('Logout error:', err);
      alert('Error logging out, please try again.');
    }
  };

  return (
    <button onClick={logout} className="w-full bg-red-500/70 hover:bg-red-600 text-white font-semibold px-4 py-2 rounded-lg transition">
      logout
    </button>
  );
};

export default Logout;
