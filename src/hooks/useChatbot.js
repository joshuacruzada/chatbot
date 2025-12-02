import { useEffect, useRef, useState } from "react";


export default function useChatbot() {
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hello there! 👋 It's nice to meet you!" },
    {
      sender: "bot",
      text:
        "What brings you here today? Use the quick options below or ask me anything about the portal.",
    },
  ]);

  const [isTyping, setIsTyping] = useState(false);
  const [showQuickOptions, setShowQuickOptions] = useState(true);

  const scrollRef = useRef(null);

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight + 1000;
    }
  }, [messages, isTyping]);

  // Placeholder backend call (replace later)
  const sendToAI = async () => {
    // Replace with your backend fetch/axios
    return "This chatbot is still under development. Please try one of the quick options!";
  };

  // Main send function
  const sendMessage = async (text) => {
    if (!text || !text.trim()) return;

    // Add user message
    setMessages((prev) => [...prev, { sender: "user", text }]);

    // Remove quick-options once user interacts
    setShowQuickOptions(false);

    setIsTyping(true);

    try {
      const reply = await new Promise((resolve) =>
        setTimeout(async () => {
          const backend = await sendToAI(text);
          resolve(backend);
        }, 800)
      );

      setMessages((prev) => [...prev, { sender: "bot", text: reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "Sorry — something went wrong. Try again later." },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  // 🔽 Quick-select handler
  const handleQuickSelect = (item) => {
    setMessages((prev) => [...prev, { sender: "user", text: item.q }]);
    setShowQuickOptions(false);

    setIsTyping(true);

    setTimeout(() => {
      setMessages((prev) => [...prev, { sender: "bot", text: item.a }]);
      setIsTyping(false);
    }, 900);
  };

  return {
    messages,
    isTyping,
    showQuickOptions,
    sendMessage,
    handleQuickSelect,
    scrollRef,
  };
}
