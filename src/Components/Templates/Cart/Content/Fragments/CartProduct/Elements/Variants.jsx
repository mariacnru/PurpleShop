
import React from "react";
import { FaTruckFast } from "react-icons/fa6";
import { MdShoppingBag, MdVerified } from "react-icons/md";

const Variants = () => {
  const variants = [
    {
      icon: MdVerified,
      text: "36 ماه گارانتی الماس رایان ایرانیان",
    },
    {
      icon: MdShoppingBag,
      text: "فروشگاه اینترنتی شاپینو",
    },
    {
      icon: FaTruckFast,
      text: "ارسال فوری",
    },
  ];

  return (
    <div className="space-y-4 select-none">
      {variants.map(({ icon: Icon, text }, index) => (
        <div
          key={index}
          className="flex items-center gap-3 text-zinc-400"
        >
          <div className="flex-center size-8 shrink-0 rounded-lg bg-purple-500/10 text-lg text-purple-400">
            <Icon />
          </div>

          <p className="text-xs font-medium leading-6 sm:text-sm">
            {text}
          </p>
        </div>
      ))}
    </div>
  );
};

export default Variants;
