import { useState } from "react";
import { IconSend } from "@tabler/icons-react";

const ChatInput = ({ onSend }) => {
  const [text, setText] = useState("");

  const submit = () => {
    if (!text.trim()) return;
    onSend(text.trim());
    setText("");
  };

  return (
    <div className="p-3 bg-white border-t border-gray-100 flex items-center gap-3">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && submit()}
        placeholder="Type your message here..."
        className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-[#0068FF] outline-none"
      />
      <button
        onClick={submit}
        className="p-2 bg-[#0068FF] hover:bg-[#005ce6] rounded-lg text-white transition"
        aria-label="Send"
      >
        <IconSend size={18} />
      </button>
    </div>
  );
};

export default ChatInput;
