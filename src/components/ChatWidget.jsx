import ChatHeader from "./ChatHeader";
import MessageBubble from "./MessageBubble";
import ChatInput from "./ChatInput";
import QuickOptions from "./QuickOptions";
import TypingIndicator from "./TypingIndicator";
import useChatbot from "../hooks/useChatbot";

const ChatWidget = () => {
  const {
    messages,
    isTyping,
    showQuickOptions,
    sendMessage,
    handleQuickSelect,
    scrollRef,
  } = useChatbot();

  // quick options list (portal-related)
  const quickList = [
    {
      q: "How do I navigate the portal?",
      a:
        "You can navigate the Beacon ODE Portal using the left sidebar. Sections include Route Management, Announcements, FAQs and Audit Logs — click the module you want.",
    },
    {
      q: "What is the purpose of this portal?",
      a:
        "The Beacon ODE Portal centralizes route configuration, announcements, FAQs, and audit logs so teams can manage operational data in one place.",
    },
    {
      q: "Where can I view my routes?",
      a:
        "You can view and manage routes under the Route Management page, accessible from the sidebar. There you can create, edit, and test routes.",
    },
  ];

  return (
    <div className="w-[380px] h-[600px] bg-white rounded-2xl shadow-xl flex flex-col overflow-hidden">
      <ChatHeader />

      <div
        ref={scrollRef}
        className="flex-1 px-4 py-3 overflow-y-auto bg-gray-50 space-y-3"
      >
        {messages.map((m, idx) => (
          <MessageBubble key={idx} sender={m.sender} text={m.text} />
        ))}

        {isTyping && <TypingIndicator />}

        {showQuickOptions && (
          <div className="mt-2">
            <QuickOptions options={quickList} onSelect={handleQuickSelect} />
          </div>
        )}
      </div>

      <ChatInput onSend={sendMessage} />
    </div>
  );
};

export default ChatWidget;
