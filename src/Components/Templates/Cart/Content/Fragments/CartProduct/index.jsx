import { useContext, useState } from 'react';
import CartContext from '../../../../../../context/CartContext';
import Entity from './Elements/Entity';
import Title from './Elements/Title';
import Variants from './Elements/Variants';
import {formatPrice} from '../../../../../../lib/helpers/price';

const CartProduct = ({ sellerId, productId, image, name, slug, quantity, price, stock }) => {
  const { updateItem } = useContext(CartContext);
  const [isUpdating, setIsUpdating] = useState(false);

  console.log('sellerId', sellerId);
  console.log('productId', productId);
  console.log('image', image);
  console.log('name', name);
  console.log('slug', slug);
  console.log('quantity', quantity);
  console.log('price', price);
  console.log('stock', stock);

  const handleQuantituChange = async (newQuantity) => {
    if (newQuantity < 0) return;

    setIsUpdating(true);

    try {
      await updateItem(productId, sellerId, newQuantity);
    } catch {
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <article className="w-full rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5 transition-all duration-300 hover:border-purple-500/30 sm:p-6">
      {/* Product Details */}
      <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="flex flex-col justify-between gap-5">
          <div className="space-y-3">
            <Title text={name} />
          </div>

          <Variants sellerName={sellerId} stock={stock} />
        </div>

        {/* Product Image */}
        <div className="relative flex-center min-h-40 overflow-hidden rounded-xl bg-zinc-800/50 p-4">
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
        <Entity isUpdating={isUpdating} count={quantity} onCountChange={handleQuantituChange} />

        {/* Product Price */}
        <div className="space-y-1 text-left">
          <div className="flex items-center gap-2 text-purple-400">
            <span className="text-xs text-zinc-400">قیمت کل</span>

            <strong className="text-lg font-bold tabular-nums sm:text-xl">
              {formatPrice(price * quantity)}
            </strong>

            <span className="text-xs text-zinc-400">تومان</span>
          </div>

          <p className="text-[11px] text-zinc-500">قیمت برای {quantity} عدد</p>
        </div>
      </div>
    </article>
  );
};

export default CartProduct;
