//import { useState } from 'react'

function App()
{

  return (
    <div>
      <div>
        {/* TITLE */}
        <h1>AI-Integrated Web App</h1>
        <button></button>
      </div>

      <div>
        {/* CHATS CONTAINER */}
        
      </div>

      <div>
        {/* USER INPUT + BUTTONS */}
        <button
          className="bg-red-100 p-4"
          //onClick={input}
        >
          Submit
        </button>
        <input 
          type="text"
          placeholder="Enter a prompt..."
        />
        <button
          className="bg-red-100 p-4"
          //onClick={input}
        >
          Submit
        </button>
      </div>

    </div>


  )
}

export default App
