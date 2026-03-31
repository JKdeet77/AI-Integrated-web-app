//import { useState } from 'react'

function App()
{

  return (
    <div className="bg-slate-200">
      <div className="bg-slate-400 flex items-center justify-between text-xl p-6">
        {/* TITLE */}
        <h1 className="font-bold">AI-Integrated Web App</h1>
        <button 
        className=""
        //onClick={theme}
        >
          Theme
        </button>
      </div>

      <div className="flex items-center justify-center p-20">
        {/* CHATS CONTAINER */}
        <p>This is a message bank</p>
      </div>

      <div className="bg-slate-400 flex items-center justify-between p-4 text-4">
        {/* USER INPUT + BUTTONS */}
        <button
          className="bg-red-100 p-4 rounded-lg"
          //onClick={input}
        >
          Clear
        </button>
        <input 
          className="bg-slate-700 p-4 text-white rounded-lg grow mx-4"
          type="text"
          placeholder="Enter a prompt..."
        />
        <button
          className="bg-red-100 p-4 rounded-lg"
          //onClick={input}
        >
          Submit
        </button>
      </div>

    </div>


  )
}

export default App
