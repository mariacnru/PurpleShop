import { useContext, useEffect, useState } from 'react';
import { toast } from 'sonner';

import {
  addGuestCartItem,
  getGuestCartItems,
  removeGuestCartItem,
  clearGuestCart,
  updateGuestCartItem,
  saveGuestCartItems,
} from './../lib/helpers/guestCert';

import {
  addToServerCart,
  getServerCart,
  updateServerCartItem,
  removeServerCartItem,
} from '../services/cart.service';

import authContext from './authContext';
import CartContext from './CartContext';

// یکسان‌سازی ساختار محصولات دریافتی از سرور
const normalizeServerItem = (item) => ({
  productId: item.product?._id,
  sellerId: item.seller?._id,
  quantity: item.quantity,
  name: item.product?.name,
  slug: item.product?.slug,
  image: item.product?.images?.[0] || '',
  price: item.discountedPrice ?? item.originalPrice,
});

// Cart Provider
const CartProvider = ({ children }) => {
  const { user, isLoading: authIsLoading } = useContext(authContext);

  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // دریافت سبد خرید از سرور
  const fetchServerCart = async () => {
    try {
      const response = await getServerCart();

      const cartItems = response?.data?.cart?.items || [];

      setItems(cartItems.map(normalizeServerItem));
    } catch (err) {
      if (err?.response?.status === 404) {
        setItems([]);
      } else {
        toast.error('خطا در دریافت سبد خرید');
        setItems([]);
      }
    }
  };

  // انتقال سبد خرید مهمان به حساب کاربری
  const mergeGuestCartIntoServer = async () => {
    const guestCart = getGuestCartItems();

    if (!guestCart.length) return;

    const failedItems = [];

    for (const item of guestCart) {
      try {
        await addToServerCart({
          productId: item.productId,
          sellerId: item.sellerId,
          quantity: item.quantity,
        });
      } catch {
        failedItems.push(item);
      }
    }

    if (failedItems.length === 0) {
      clearGuestCart();
    } else {
      saveGuestCartItems(failedItems);

      toast.error(`${failedItems.length} مورد از سبد قبلی شما اضافه نشد`);
    }
  };

  // همگام‌سازی سبد خرید با وضعیت احراز هویت
  useEffect(() => {
    if (authIsLoading) return;

    const syncCart = async () => {
      setIsLoading(true);

      try {
        if (user) {
          await mergeGuestCartIntoServer();
          await fetchServerCart();
        } else {
          setItems(getGuestCartItems());
        }
      } finally {
        setIsLoading(false);
      }
    };

    syncCart();
  }, [user, authIsLoading]);

  // افزودن محصول به سبد خرید
  const addItem = async (item) => {
    if (user) {
      try {
        const response = await addToServerCart({
          productId: item.productId,
          sellerId: item.sellerId,
          quantity: item.quantity,
        });

        const cartItems = response?.data?.cart?.items || [];

        setItems(cartItems.map(normalizeServerItem));
      } catch (err) {
        toast.error('خطا در افزودن به سبد خرید');
      }
    } else {
      setItems(addGuestCartItem(item));
    }
  };

  // بروزرسانی تعداد محصول
  const updateItem = async (productId, sellerId, quantity) => {
    if (user) {
      try {
        const response = await updateServerCartItem({
          productId,
          sellerId,
          quantity,
        });

        const cartItems = response?.data?.cart?.items || [];

        setItems(cartItems.map(normalizeServerItem));
      } catch (err) {
        toast.error('خطا در بروزرسانی سبد خرید');
      }
    } else {
      setItems(updateGuestCartItem(productId, sellerId, quantity));
    }
  };

  // حذف محصول از سبد خرید
  const removeItem = async (productId, sellerId) => {
    if (user) {
      try {
        const response = await removeServerCartItem({
          productId,
          sellerId,
        });

        const cartItems = response?.data?.cart?.items || [];

        setItems(cartItems.map(normalizeServerItem));
      } catch (err) {
        toast.error('خطا در حذف محصول از سبد خرید');
      }
    } else {
      setItems(removeGuestCartItem(productId, sellerId));
    }
  };

  const clearCart = async () => {
    if (user) {
      try {
        for (const item of items) {
          await removeServerCartItem({ productId: item.productId, sellerId: item.sellerId });
        }

        await fetchServerCart();
      } catch (error) {
        toast.error('خطا در خالی کردن سبد خرید');
      }
    } else {
      setItems(clearGuestCart());
    }
  };

  // تعداد کل محصولات
  const itemsCount = items.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0);

  const value = {
    items,
    itemsCount,
    isLoading,
    addItem,
    updateItem,
    removeItem,
    clearCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export default CartProvider;
