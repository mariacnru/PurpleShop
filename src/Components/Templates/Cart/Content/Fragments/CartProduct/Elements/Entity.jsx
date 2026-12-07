
import React from "react";
import { FaMinus, FaPlus } from "react-icons/fa6";

const Entity = ({ count = 1, onCountChange }) => {
  const buttonCSS =
    "flex-center size-8 rounded-lg border border-zinc-700 bg-zinc-800 text-zinc-300 transition-all duration-200 hover:border-purple-500 hover:bg-purple-500/10 hover:text-purple-400 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <div className="flex items-center gap-4">
      <button
        type="button"
        disabled={count <= 1}
        onClick={() => onCountChange?.(Math.max(1, count - 1))}
        className={buttonCSS}
        aria-label="کاهش تعداد"
      >
        <FaMinus className="text-xs" />
      </button>

      <p className="min-w-16 text-center text-sm font-medium text-zinc-300">
        <span className="font-bold text-white">
          {Number(count).toLocaleString("fa-IR")}
        </span>{" "}
        عدد
      </p>

      <button
        type="button"
        onClick={() => onCountChange?.(count + 1)}
        className={buttonCSS}
        aria-label="افزایش تعداد"
      >
        <FaPlus className="text-xs" />
      </button>
    </div>
  );
};

export default Entity;
