import { IconX, IconRobot } from "@tabler/icons-react";

const ChatHeader = () => {
  return (
    <div className="flex items-center justify-between px-4 py-3 bg-[#0068FF] text-white rounded-t-2xl shadow-md">
      {/* Left: Bot Icon + Text */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow">
          <IconRobot size={22} stroke={2} className="text-[#0068FF]" />
        </div>

        <div className="leading-tight">
          <h2 className="text-lg font-semibold">ChatBot</h2>
        </div>
      </div>

      {/* Close Button */}
      {/* <button className="text-white hover:bg-white/20 rounded-full p-1">
        <IconX size={22} stroke={2} />
      </button> */}
    </div>
  );
};

export default ChatHeader;
