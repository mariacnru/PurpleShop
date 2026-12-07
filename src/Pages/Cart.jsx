import { useContext } from 'react';
import Checkout from '../Components/Templates/Cart/Checkout';
import CartProduct from '../Components/Templates/Cart/Content/Fragments/CartProduct';
import CartTitle from '../Components/Templates/Cart/Content/Fragments/CartTitle';
import ClearBasket from '../Components/Templates/Cart/Content/Fragments/ClearBasket';
import { EmptyBasket } from '../Components/Templates/Cart/EmptyBasket';
import cartContext from '../context/CartContext';

const CartPage = () => {
  const { items, isLoading, itemsCount, clearCart } = useContext(cartContext);
  console.log(items);
  console.log(itemsCount);

  if (isLoading) {
    return <div>درحال بارگذاری سبد خرید...</div>;
  }

  const cartLength = items.length;

  if (!cartLength) {
    return <EmptyBasket />;
  }

  return (
    <main id="cart-page" className="container my-8 grid grid-cols-1 gap-5 lg:grid-cols-9">
      {/* Cart Content */}

      <div
        id="cart-content"
        className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-4 backdrop-blur-sm lg:col-span-6"
      >
        {/* Header */}
        <div className="flex-between border-b border-zinc-800 pb-4">
          <CartTitle cartLength={itemsCount} />
          <ClearBasket clear={clearCart} />
        </div>

        {/* Products */}
        <div id="cart-products-container" className="mt-5 space-y-4">
          {items.map((product) => (
            <CartProduct key={product._id} product={product} />
          ))}
        </div>
      </div>

      {/* Checkout */}
      <div className="lg:col-span-3">
        <Checkout />
      </div>
    </main>
  );
};

export default CartPage;
