const MessageBubble = ({ sender, text }) => {
  const isUser = sender === "user";

  return (
    <div className={`flex my-2 ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`px-4 py-3 max-w-[80%] rounded-xl shadow-sm 
        ${isUser 
            ? "bg-blue-600 text-white rounded-br-none" 
            : "bg-white border border-gray-200 text-gray-800 rounded-bl-none"
        }`}
      >
        {text}
      </div>
    </div>
  );
};

export default MessageBubble;
