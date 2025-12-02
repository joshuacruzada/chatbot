const TypingIndicator = () => {
  return (
    <div className="flex items-center gap-2">
      <div className="px-3 py-2 bg-white border border-gray-200 rounded-2xl shadow-sm">
        <div className="flex items-center gap-1">
          <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
          <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-150"></span>
          <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-300"></span>
        </div>
      </div>
      <div className="text-gray-500 text-xs italic">AI is typing…</div>
    </div>
  );
};

export default TypingIndicator;
