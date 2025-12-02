import { IconArrowRight } from "@tabler/icons-react";


const QuickOptions = ({ options = [], onSelect }) => {
  return (
    <div className="flex flex-col gap-3">
      {options.map((item, idx) => (
        <button
          key={idx}
          onClick={() => onSelect(item)}
          className="w-full flex items-center justify-between gap-3 px-3 py-2 rounded-full text-sm bg-white border border-gray-200 shadow-sm hover:bg-[#0068FF] hover:text-white transition"
        >
          <span className="text-left">{item.q}</span>
          <IconArrowRight size={16} />
        </button>
      ))}
    </div>
  );
};

export default QuickOptions;
