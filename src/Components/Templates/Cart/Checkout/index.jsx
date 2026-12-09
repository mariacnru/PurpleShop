import React, { useContext } from 'react';
import { FaArrowLeft } from 'react-icons/fa6';
import CartContext from './../../../../context/CartContext';
import authContext from './../../../../context/authContext';
import { useLocation, useNavigate } from 'react-router';
import { formatPrice } from '../../../../lib/helpers/price';
import { toast } from 'sonner';

const TAX_RATE = 0.09;

const Checkout = () => {
  const { items = [] } = useContext(CartContext);
  const { user } = useContext(authContext);

  const navigate = useNavigate();
  const location = useLocation();

  // Calculate prices
  const subTotal = items.reduce(
    (sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 0),
    0,
  );

  const tax = Math.round(subTotal * TAX_RATE);
  const totalPrice = subTotal + tax;

  // Checkout logic
  const handleCheckout = () => {
    if (!user) {
      toast.error('برای تکمیل سفارش ابتدا وارد حساب کاربری خود شوید', {
        action: {
          label: 'ورود به حساب',
          onClick: () => {
            navigate(`/auth?redirect=${encodeURIComponent(location.pathname)}`);
          },
        },
      });
    }

    navigate('/checkout');
  };

  return (
    <div className="sticky top-4 max-h-max space-y-4">
      <h2 className="text-lg font-bold text-zinc-100">صورتحساب</h2>

      <div className="space-y-5 rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5">
        {/* Products Price */}
        <div className="flex-between gap-3">
          <p className="text-sm font-medium text-zinc-400">قیمت محصولات</p>

          <p className="flex-ic gap-1 text-sm font-bold text-zinc-200">
            {formatPrice(subTotal)}
            <span className="text-xs font-normal text-zinc-500">تومان</span>
          </p>
        </div>

        {/* Tax */}
        <div className="flex-between gap-3">
          <p className="text-sm font-medium text-purple-400">مالیات بر ارزش افزوده (۹٪)</p>

          <p className="flex-ic gap-1 text-sm font-bold text-purple-400">
            {formatPrice(tax)}
            <span className="text-xs font-normal">تومان</span>
          </p>
        </div>

        <div className="h-px w-full bg-zinc-800" />

        {/* Total Price */}
        <div className="space-y-2">
          <p className="text-sm font-medium text-zinc-400">مبلغ قابل پرداخت</p>

          <div className="flex-between gap-2">
            <p className="flex-ic gap-1 text-xl font-black text-white">
              {formatPrice(totalPrice)}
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
          onClick={handleCheckout}
          disabled={!items.length}
          className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-purple-600 text-sm font-bold text-white transition-all duration-200 hover:bg-purple-500 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-purple-500/30 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
        >
          تکمیل سفارش
          <FaArrowLeft className="text-xs" />
        </button>

        <p className="text-center text-xs leading-6 text-zinc-500">
          با ثبت سفارش، قوانین و مقررات فروشگاه را می‌پذیرید.
        </p>
      </div>
    </div>
  );
};

export default Checkout;
