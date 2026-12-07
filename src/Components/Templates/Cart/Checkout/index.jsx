import React from 'react';
import { FaArrowLeft } from 'react-icons/fa6';

const Checkout = () => {
  return (
    <div className="sticky top-4 max-h-max space-y-4">
      {/* Title */}
      <h2 className="text-lg font-bold text-zinc-100">صورتحساب</h2>

      {/* Checkout Card */}
      <div className="space-y-5 rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5">
        {/* Products Price */}
        <div className="flex-between gap-3">
          <p className="text-sm font-medium text-zinc-400">قیمت محصولات</p>

          <p className="flex-ic gap-1 text-sm font-bold text-zinc-200">
            {Number(15_000_000).toLocaleString('fa-IR')}
            <span className="text-xs font-normal text-zinc-500">تومان</span>
          </p>
        </div>

        {/* Tax */}
        <div className="flex-between gap-3">
          <p className="text-sm font-medium text-purple-400">مالیات بر ارزش افزوده (۹٪)</p>

          <p className="flex-ic gap-1 text-sm font-bold text-purple-400">
            {Number(297_500).toLocaleString('fa-IR')}
            <span className="text-xs font-normal">تومان</span>
          </p>
        </div>

        {/* Divider */}
        <div className="h-px w-full bg-zinc-800" />

        {/* Total Price */}
        <div className="space-y-2">
          <p className="text-sm font-medium text-zinc-400">مبلغ قابل پرداخت</p>

          <div className="flex-between gap-2">
            <p className="flex-ic gap-1 text-xl font-black text-white">
              {Number(15_297_500).toLocaleString('fa-IR')}
              <span className="text-xs font-medium text-zinc-500">تومان</span>
            </p>

            <span className="rounded-lg bg-purple-500/10 px-2 py-1 text-xs font-bold text-purple-400">
              شامل مالیات
            </span>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="button"
          className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-purple-600 text-sm font-bold text-white transition-all duration-200 hover:bg-purple-500 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-purple-500/30 active:scale-[0.98]"
        >
          تکمیل سفارش
          <FaArrowLeft className="text-xs" />
        </button>

        {/* Footer Note */}
        <p className="text-center text-xs leading-6 text-zinc-500">
          با ثبت سفارش، قوانین و مقررات فروشگاه را می‌پذیرید.
        </p>
      </div>
    </div>
  );
};

export default Checkout;
