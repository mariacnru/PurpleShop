import { useContext, useEffect, useState } from 'react';
import { toast } from 'sonner';

import {
  addGuestCartItem,
  getGuestCartItems,
  removeGuestCartItem,
  clearGuestCart,
  updateGuestCartItem,
} from './../lib/helpers/guestCert';

import {
  addToServerCart,
  getServerCart,
  updateServerCartItem,
  removeServerCartItem,
} from '../services/cart.service';

import authContext from './authContext';
import CartContext from './CartContext';

const CartProvider = ({ children }) => {
  const { user, isLoading: authIsLoading } = useContext(authContext);

  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // دریافت سبد خرید از سرور
  const fetchServerCart = async () => {
    try {
      const response = await getServerCart();
      const cart = response?.data?.cart?.items;

      setItems(cart?.items || []);
    } catch (err) {
      if (err?.response?.status === 404) {
        setItems([]);
      } else {
        toast.error('خطا در دریافت سبد خرید');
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
      localStorage.setItem('guestCart', JSON.stringify(failedItems));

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

        setItems(response?.data?.cart?.items || []);
        console.log(items);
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

        setItems(response?.data?.cart?.items || []);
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

        setItems(response?.data?.cart?.items || []);
      } catch (err) {
        toast.error('خطا در حذف محصول از سبد خرید');
      }
    } else {
      setItems(removeGuestCartItem(productId, sellerId));
    }
  };

  // تعداد کل محصولات
  const itemsCount = items.reduce((sum, item) => sum + (item.quantity || 0), 0);

  const value = {
    items,
    itemsCount,
    isLoading,
    addItem,
    updateItem,
    removeItem,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export default CartProvider;
