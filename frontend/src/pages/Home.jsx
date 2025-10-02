import React from 'react'

const Home = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <div className="p-6 rounded-xl bg-white/10 border border-white/20 border-indigo-500 backdrop-blur-md shadow-lg text-white transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-105 hover:bg-sky-500">
        <h3 className="text-sm">Asset Registry</h3>
        <p className="text-2xl font-bold">1,245</p>
      </div>
      {/* Add other content boxes here */}
    </div>
  )
}

export default Home
