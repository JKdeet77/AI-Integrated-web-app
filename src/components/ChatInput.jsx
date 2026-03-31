

const ChatInput = () => {
  return (
    <div className="bg-slate-400 flex items-center justify-between p-4 text-4">
        {/* USER INPUT + BUTTONS */}
        <button
          className="bg-red-100 p-4 rounded-lg cursor-pointer"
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
          className="bg-red-100 p-4 rounded-lg cursor-pointer"
          //onClick={input}
        >
          Submit
        </button>
      </div>
  )
}

export default ChatInput