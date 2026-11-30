import { FaEye, FaEyeSlash } from 'react-icons/fa6';

const FullReadContainer = ({ children, isOpen, onToggle }) => {
  const dynamicStyles = isOpen ? 'max-h-none' : 'max-h-40 overflow-hidden';

  return (
    <div
      id="product-description"
      className={`relative transition-all duration-300 ${dynamicStyles}`}
    >
      {children}

      {isOpen ? (
        <div className="mt-5 flex justify-end">
          <button
            onClick={onToggle}
            className="flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-xs text-zinc-300 transition hover:border-purple-500/50 hover:bg-purple-500/10 hover:text-purple-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
          >
            <FaEyeSlash />
            <span>خلاصه‌سازی</span>
          </button>
        </div>
      ) : (
        <div className="absolute bottom-0 right-0 flex size-full items-end justify-center bg-linear-to-t from-zinc-950 via-zinc-950/90 to-transparent pb-4">
          <button
            onClick={onToggle}
            className="flex items-center gap-2 rounded-lg border border-purple-500/30 bg-zinc-900 px-4 py-2 text-xs font-medium text-purple-400 shadow-lg shadow-purple-950/20 transition hover:border-purple-500 hover:bg-purple-600 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
          >
            <FaEye />
            <span>خواندن کامل</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default FullReadContainer;
