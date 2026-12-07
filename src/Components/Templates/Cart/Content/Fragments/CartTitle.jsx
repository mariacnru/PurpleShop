import React from 'react';
import { TbShoppingCart } from 'react-icons/tb';

const CartTitle = ({ cartLength }) => {
  return (
    <div className="flex items-center gap-3">
      {/* Icon */}
      <div className="flex-center size-10 rounded-xl border border-purple-500/20 bg-purple-500/10 text-xl text-purple-400">
        <TbShoppingCart />
      </div>

      {/* Title */}
      <div className="space-y-1">
        <h2 className="text-sm font-bold text-zinc-100 sm:text-base">سبد خرید شما</h2>

        <div className="flex items-center gap-2">
          <p className="text-xs text-zinc-500">محصولات انتخاب‌شده شما</p>
          <p className="flex-center min-w-7 h-7 rounded-lg border border-purple-500/20 bg-purple-500/10 px-2 text-xs font-bold tabular-nums text-purple-400">
            {' '}
            {Number(cartLength).toLocaleString('fa-IR')}
          </p>
        </div>
      </div>
    </div>
  );
};

export default CartTitle;
