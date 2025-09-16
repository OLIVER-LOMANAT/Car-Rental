import React from 'react'

function App() {
  return (
    <div className="p-8">
      <h1 className='text-4xl font-bold text-blue-500 bg-blue-100 p-4 rounded-lg'>
        Hello World
      </h1>
      <p className="text-gray-700 mt-4">If Tailwind is working, this text will be gray.</p>
      <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-4">
        Test Button
      </button>
    </div>
  )
}

export default App