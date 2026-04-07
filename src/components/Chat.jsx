import { useState } from "react";
import useChatBot from "../hooks/useChatBot";
import useChatScroll from "../hooks/useChatScroll";
import Markdown from "react-markdown";

const Chat = () =>
{
  const [input, setInput] = useState("");
  const { messages, sendMessage, clearMessages, typing, error } = useChatBot();
  const { chatScrollRef } = useChatScroll(messages);


  const handleSend = () =>
  {
    if (input.trim())
    {
      sendMessage(input);
      setInput("");
    }
  };

  return (
    <div>

      <div ref={chatScrollRef} className="bg-yellow-50 flex-1 overflow-y-auto p-4 space-y-2">
        {messages.map((msg, index) => (
          <div
            key={index} 
            className={`p-3 rounded-lg max-w-xs ${
              msg.sender === "user"
              ? "bg-pink-500 text-white ml-auto"
              : "bg-pink-200 text-gray-800"
              }`}
          >
            <Markdown>
              {msg.text}
            </Markdown>
          </div>
        ))}

        {typing ? (
        <div className="text-md text-gray-800 p-2">
          AI is typing...
          </div>
      ) : null}

      {error ? (
        <div className="text-md text-red-500 font-semibold p-2">
          Something went wrong! Please refresh the page and try again.
        </div>
      ) : null}
      </div>
      

      <div className="bg-fuchsia-800 flex items-center justify-between p-4 text-4">
        {/* USER INPUT + BUTTONS */}
        <button
          className="bg-cyan-300 hover:bg-cyan-500 p-4 rounded-lg cursor-pointer"
        onClick={clearMessages}
        >
          Clear
        </button>
        <input
          className="bg-pink-100 p-4 text-slate-900 rounded-lg grow mx-4"
          type="text"
          placeholder="Enter a prompt..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          className="bg-green-400 hover:bg-green-600 p-4 rounded-lg cursor-pointer"
          onClick={handleSend}
        >
          Submit
        </button>
      </div>
    </div>
  )
}

export default Chat;