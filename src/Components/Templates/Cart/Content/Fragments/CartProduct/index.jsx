import React from 'react';
import Title from './Elements/Title';
import Variants from './Elements/Variants';
import Entity from './Elements/Entity';

const CartProduct = ({ product, onQuantityChange }) => {
  console.log(product);

  if (!product) return null;

  const handleQuantityChange = async (newQuantity) => {
    if (newQuantity <= 0) return;

    // if(product)
  };

  // Product Information
  const { name, description, image, price, originalPrice, discount, sellerName, stock } = product;

  // Cart Information
  const quantity = Number(product.quantity) || 1;

  const currentPrice = Number(price) || 0;
  const initialPrice = Number(originalPrice ?? price) || 0;
  const discountPercent = Number(discount) || 0;

  // Total Price
  const totalPrice = currentPrice * quantity;
  const totalOriginalPrice = initialPrice * quantity;

  // Format Price
  const formatPrice = (value) => Number(value).toLocaleString('fa-IR');

  return (
    <article className="w-full rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5 transition-all duration-300 hover:border-purple-500/30 sm:p-6">
      {/* Product Details */}
      <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="flex flex-col justify-between gap-5">
          <div className="space-y-3">
            <Title text={name} />

            {description && (
              <p className="line-clamp-2 text-xs leading-6 text-zinc-500">{description}</p>
            )}
          </div>

          <Variants sellerName={sellerName} stock={stock} />
        </div>

        {/* Product Image */}
        <div className="relative flex-center min-h-40 overflow-hidden rounded-xl bg-zinc-800/50 p-4">
          {discountPercent > 0 && (
            <span className="absolute right-3 top-3 rounded-lg bg-red-500/10 px-2.5 py-1 text-xs font-bold text-red-400">
              {formatPrice(discountPercent)}٪ تخفیف
            </span>
          )}

          {image && (
            <img
              src={
                image.startsWith('http')
                  ? image
                  : `https://shopino.pachim.run/images/products/${image}`
              }
              alt={name || 'محصول'}
              className="max-h-42 max-w-full object-contain transition-transform duration-300 hover:scale-105"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = '/assets/static/product1.png';
              }}
            />
          )}
        </div>
      </div>

      {/* Product Footer */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-zinc-800 bg-zinc-950/70 px-4 py-4 sm:px-6">
        {/* Quantity */}
        <Entity count={quantity} onCountChange={onQuantityChange} />

        {/* Product Price */}
        <div className="space-y-1 text-left">
          {initialPrice > currentPrice && (
            <p className="text-xs text-zinc-500 line-through">
              {formatPrice(totalOriginalPrice)} تومان
            </p>
          )}

          <div className="flex items-center gap-2 text-purple-400">
            <strong className="text-lg font-bold tabular-nums sm:text-xl">
              {formatPrice(totalPrice)}
            </strong>

            <span className="text-xs text-zinc-400">تومان</span>
          </div>

          <p className="text-[11px] text-zinc-500">قیمت برای {formatPrice(quantity)} عدد</p>
        </div>
      </div>
    </article>
  );
};

export default CartProduct;
