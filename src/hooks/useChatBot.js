import axios from "axios";
import { useState, useEffect } from "react"

const useChatBot = () =>
{
  const [messages, setMessages] = useState(() =>
  {
    const saved = localStorage.getItem("chatMessages");
    return saved ? JSON.parse(saved) : [];
  });
  

  // set loading state when waiting for API response
  const [typing, setTyping] = useState(false);

  // To save conversation history in local storage
  useEffect(() =>
  {
    localStorage.setItem("chatMessages", JSON.stringify(messages));
  }, [messages]);

  // for error handling
  const [error, setError] = useState();

  const sendMessage = async (message) =>
  {
    setTyping(true);
    const newMessages = [...messages,
    {
      text: message,
      sender: "user"
    }];
    setMessages(newMessages);

    try
    {
      const response = await axios.post(
        "https://api.openai.com/v1/chat/completions",
        {
          model: "gpt-5.4-nano",
          messages: [{
            role: "user",
            content: message,
          },
          ],
        },
        {
          headers: {
            Authorization: `Bearer ${import.meta.env.VITE_OPENAI_API_KEY}`,
            "Content-Type": "application/json",
          },
        }
      );
      const chatBotMessage = response.data.choices[0].message.content;
      setMessages([...newMessages,
      {
        text: chatBotMessage,
        sender: "bot"
      }])
    } catch (e)
    {
      setError(e.message);
    } finally
    {
      setTyping(false);
    }
  };

  const clearMessages = () =>
  {
    setMessages([]);
    localStorage.removeItem("chatMessages");
  }

  return { messages, sendMessage, clearMessages, typing, error };
};

export default useChatBot;