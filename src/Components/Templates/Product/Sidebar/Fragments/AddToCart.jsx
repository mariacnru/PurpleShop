import { useContext, useState } from 'react';
import { toast } from 'sonner';
import CartContext from '../../../../../context/CartContext';
import { TbShoppingCart } from 'react-icons/tb';

const AddToCart = ({ productId, sellerId, name, slug, image, price, stock }) => {
  const { addItem } = useContext(CartContext);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const addToCartHandler = async () => {
    if (!sellerId) {
      toast.error('این محصول در حال حاضر فروشنده‌ای ندارد');
      return;
    }

    if (stock <= 0) {
      toast.error('این محصول موجود نیست');
      return;
    }

    setIsSubmitting(true);

    try {
      await addItem({
        productId,
        sellerId,
        quantity: 1,
        name,
        slug,
        image,
        price,
      });

      toast.success('محصول به سبد شما اضافه شد');
    } catch (err) {
      console.log(err);

      toast.error('مشکلی در اضافه کردن محصول وجود دارد');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <button
      onClick={addToCartHandler}
      disabled={isSubmitting}
      className="flex w-full items-center justify-center gap-2 rounded-lg bg-purple-600 py-3 text-xs font-semibold text-white transition hover:bg-purple-500 active:scale-[0.98] disabled:bg-purple-400"
    >
      <TbShoppingCart className="size-4" />
      {isSubmitting ? 'در حال افزودن به سبد خرید...' : 'افزودن به سبد خرید'}
    </button>
  );
};

export default AddToCart;
