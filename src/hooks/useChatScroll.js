import { useEffect, useRef } from "react";

const useChatScroll = () => {
  const chatScrollRef = useRef(null);

  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, []);

  return { chatScrollRef };
};

export default useChatScroll;