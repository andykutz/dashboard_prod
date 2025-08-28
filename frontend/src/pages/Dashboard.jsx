import React from "react";
import { Link } from "react-router-dom";

const Dashboard = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-800 via-gray-800 to-blue-600 px-4">
      <div className="flex min-h-[90vh] w-full max-w-7xl rounded-2xl shadow-2xl overflow-hidden backdrop-blur-xl bg-white/10 border border-white/20">
        
        {/* Sidebar */}
        <aside className="w-64 p-6 text-white border-r border-white/20 bg-white/10 backdrop-blur-md">
          <div className="text-2xl font-bold mb-6">SICED Dashboard</div>
          <nav className="space-y-3">
            <Link to="/" className="block px-3 py-2 rounded-lg hover:bg-white/20">
              Home
            </Link>
            <Link to="/analytics" className="block px-3 py-2 rounded-lg hover:bg-white/20">
              Analytics
            </Link>
            <Link to="/settings" className="block px-3 py-2 rounded-lg hover:bg-white/20">
              Settings
            </Link>
          </nav>
          <div className="mt-8">
            <button className="w-full bg-red-500/70 hover:bg-red-600 text-white font-semibold px-4 py-2 rounded-lg transition">
              Logout
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1 flex flex-col">
          {/* Top Bar */}
          <header className="flex justify-between items-center px-6 py-4 border-b border-white/20 bg-white/10 backdrop-blur-md text-white">
            <h1 className="text-xl font-bold">Dashboard</h1>
            <div className="flex items-center space-x-4">
              <span>Welcome, User</span>
              <img
                src="https://via.placeholder.com/40"
                alt="avatar"
                className="w-10 h-10 rounded-full border-2 border-white/50"
              />
            </div>
          </header>

          {/* Content */}
          <main className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl bg-white/10 border border-white/20 border-indigo-500 backdrop-blur-md shadow-lg text-white transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-105 hover:bg-sky-500">
              <h3 className="text-sm">Asset Registry</h3>
              <p className="text-2xl font-bold">1,245</p>
            </div>
{/*             <div className="p-6 rounded-xl bg-white/10 border border-white/20 backdrop-blur-md shadow-lg text-white">
              <h3 className="text-sm">Sales</h3>
              <p className="text-2xl font-bold">$23,400</p>
            </div> */}
{/*             <div className="p-6 rounded-xl bg-white/10 border border-white/20 backdrop-blur-md shadow-lg text-white">
              <h3 className="text-sm">Active Users</h3>
              <p className="text-2xl font-bold">320</p>
            </div> */}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
