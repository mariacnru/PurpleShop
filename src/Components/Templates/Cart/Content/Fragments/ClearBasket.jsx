import { useState } from 'react';
import { HiTrash } from 'react-icons/hi2';

const ClearBasket = ({ clear }) => {
  const [isClearing, setIsClearing] = useState(false);

  const handleClear = async () => {
    setIsClearing(true);

    try {
      await clear();
    } catch (error) {
    } finally {
      setIsClearing(false);
    }
  };

  return (
    <button
      onClick={handleClear}
      disabled={isClearing}
      type="button"
      className="group flex-center gap-2 rounded-xl border border-red-500/20 bg-red-500/5 px-3 py-2 text-red-400 transition-all duration-200 hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-300 active:scale-95 disabled:bg-red-400/20"
    >
      <HiTrash className="text-base transition-transform duration-200 group-hover:scale-110" />

      <span className="text-xs font-semibold sm:text-sm">
        {isClearing ? 'در حال پاکسازی سبد خرید' : 'پاکسازی سبد خرید'}
      </span>
    </button>
  );
};

export default ClearBasket;
