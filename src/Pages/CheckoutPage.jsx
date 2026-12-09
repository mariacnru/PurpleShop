import { useContext, useState } from 'react';
import { FaArrowLeft, FaMapMarkerAlt, FaTruck, FaReceipt } from 'react-icons/fa';
import { useNavigate } from 'react-router';
import CartContext from '../context/CartContext';
import LocationPicker from '../Components/Templates/Cart/Checkout/components/LocationMarker';
import { positive } from 'zod';

const TAX_RATE = 0.09;

const formatPrice = (price) => new Intl.NumberFormat('fa-IR').format(price);

const CheckoutPage = ({ onSubmit }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [location, setLocation] = useState(null);
  const { items, itemsCount } = useContext(CartContext);

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    address: '',
    postalCode: '',
    cityId: '',
  });

  // Calculate prices
  const subTotal = items.reduce(
    (sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 0),
    0,
  );

  const tax = Math.round(subTotal * TAX_RATE);
  const totalPrice = subTotal + tax;

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Submit checkout
  const handleCheckout = async (e) => {};

  const inputClass =
    'w-full rounded-xl border border-zinc-800 bg-zinc-950/70 px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/10';

  const labelClass = 'mb-2 block text-sm font-medium text-zinc-300';

  return (
    <div className="min-h-screen bg-zinc-950 px-4 py-10 text-white sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold sm:text-3xl">تکمیل سفارش</h1>
            <p className="mt-2 text-sm text-zinc-500">اطلاعات ارسال سفارش خود را وارد کنید.</p>
          </div>

          <button
            type="button"
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 rounded-xl border border-zinc-800 px-4 py-2.5 text-sm text-zinc-400 transition hover:border-purple-500 hover:text-purple-400"
          >
            بازگشت
            <FaArrowLeft />
          </button>
        </div>

        <form onSubmit={handleCheckout}>
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
            {/* Shipping Address */}
            <div className="space-y-6 lg:col-span-2">
              <section className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5 sm:p-7">
                <div className="mb-7 flex items-center gap-3">
                  <div className="flex size-11 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400">
                    <FaMapMarkerAlt size={19} />
                  </div>

                  <div>
                    <h2 className="font-semibold">آدرس تحویل سفارش</h2>
                    <p className="mt-1 text-xs text-zinc-500">
                      مشخصات محل دریافت سفارش را وارد کنید.
                    </p>
                  </div>
                </div>

                <div className="space-y-5">
                  {/* Address */}
                  <div>
                    <label className={labelClass}>
                      آدرس کامل <span className="text-red-400">*</span>
                    </label>

                    <textarea
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      required
                      rows={4}
                      placeholder="استان، شهر، خیابان، کوچه، پلاک و واحد..."
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  {/* Postal Code & City ID */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label className={labelClass}>
                        کد پستی <span className="text-red-400">*</span>
                      </label>

                      <input
                        type="text"
                        name="postalCode"
                        value={formData.postalCode}
                        onChange={handleChange}
                        required
                        maxLength={10}
                        minLength={10}
                        pattern="[0-9]{10}"
                        inputMode="numeric"
                        placeholder="کد پستی ۱۰ رقمی"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>
                        شناسه شهر (City ID)
                        <span className="text-red-400"> *</span>
                      </label>

                      <input
                        type="number"
                        name="cityId"
                        value={formData.cityId}
                        onChange={handleChange}
                        required
                        min="1"
                        placeholder="شناسه شهر"
                        className={inputClass}
                      />
                    </div>
                  </div>
                </div>
              </section>

              {/* Coordinates */}
              <section className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5 sm:p-7">
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex size-11 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400">
                    <FaMapMarkerAlt size={19} />
                  </div>

                  <div>
                    <h2 className="font-semibold">موقعیت جغرافیایی</h2>
                    <p className="mt-1 text-xs text-zinc-500">مختصات محل تحویل سفارش</p>
                  </div>
                </div>

                <LocationPicker position={location} setPosition={setLocation} />

                <p className="mt-4 text-xs leading-6 text-zinc-500">
                  در صورت نداشتن مختصات، مقدار صفر ارسال خواهد شد.
                </p>
              </section>
            </div>

            {/* Order Summary */}
            <aside className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5 sm:p-6 lg:sticky lg:top-6">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex size-11 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400">
                  <FaReceipt size={19} />
                </div>

                <div>
                  <h2 className="font-semibold">خلاصه سفارش</h2>
                  <p className="mt-1 text-xs text-zinc-500">{formatPrice(itemsCount)} محصول</p>
                </div>
              </div>

              {/* Products */}
              <div className="mb-5 max-h-64 space-y-4 overflow-y-auto">
                {items.map((item) => (
                  <div
                    key={`${item.productId}-${item.sellerId}`}
                    className="flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm text-zinc-300">{item.name}</p>
                      <p className="mt-1 text-xs text-zinc-500">
                        تعداد: {formatPrice(item.quantity)}
                      </p>
                    </div>

                    <span className="shrink-0 text-sm font-medium">
                      {formatPrice(item.price * item.quantity)}
                      <span className="mr-1 text-xs text-zinc-500">تومان</span>
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t border-zinc-800 pt-5">
                <div className="mb-4 flex justify-between text-sm">
                  <span className="text-zinc-400">مجموع محصولات</span>
                  <span>{formatPrice(subTotal)} تومان</span>
                </div>

                <div className="mb-4 flex justify-between text-sm">
                  <span className="text-zinc-400">مالیات (۹٪)</span>
                  <span>{formatPrice(tax)} تومان</span>
                </div>

                <div className="mb-5 flex justify-between text-sm">
                  <span className="text-zinc-400">هزینه ارسال</span>
                  <span className="text-emerald-400">رایگان</span>
                </div>

                <div className="flex items-center justify-between border-t border-zinc-800 pt-5">
                  <span className="font-semibold">مبلغ قابل پرداخت</span>

                  <div className="text-left">
                    <p className="text-lg font-bold text-purple-400">{formatPrice(totalPrice)}</p>
                    <span className="text-xs text-zinc-500">تومان</span>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={!items.length || isLoading}
                className="mt-7 flex w-full items-center justify-center gap-3 rounded-xl bg-purple-600 py-4 text-sm font-semibold transition hover:bg-purple-500 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <FaTruck />
                {isLoading ? 'در حال ثبت سفارش...' : 'تکمیل سفارش'}
              </button>

              <p className="mt-4 text-center text-xs leading-6 text-zinc-500">
                با ثبت سفارش، اطلاعات ارسال شما برای پردازش سفارش ارسال می‌شود.
              </p>
            </aside>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CheckoutPage;
