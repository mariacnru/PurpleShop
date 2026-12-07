const GUEST_CART_KEY = 'guest_cart';

// دریافت سبد خرید مهمان
export const getGuestCartItems = () => {
  try {
    const raw = localStorage.getItem(GUEST_CART_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

// ذخیره سبد خرید مهمان
export const saveGuestCartItems = (items) => {
  localStorage.setItem(GUEST_CART_KEY, JSON.stringify(items));
  return items;
};

// بررسی یکسان بودن محصول و فروشنده
export const isSameCartItem = (item, productId, sellerId) =>
  item.productId === productId && item.sellerId === sellerId;

// افزودن محصول به سبد خرید
export const addGuestCartItem = ({
  productId,
  sellerId,
  quantity = 1,
  name,
  slug,
  image = '',
  price,
}) => {
  const items = getGuestCartItems();

  const existing = items.find((item) => isSameCartItem(item, productId, sellerId));

  let updatedItems;

  if (existing) {
    updatedItems = items.map((item) =>
      isSameCartItem(item, productId, sellerId)
        ? { ...item, quantity: item.quantity + quantity, price }
        : item,
    );
  } else {
    updatedItems = [
      ...items,
      {
        productId,
        sellerId,
        quantity,
        name,
        slug,
        image,
        price,
      },
    ];
  }

  return saveGuestCartItems(updatedItems);
};

// بروزرسانی تعداد محصول
export const updateGuestCartItem = (productId, sellerId, quantity) => {
  const items = getGuestCartItems();

  const updatedItems =
    quantity <= 0
      ? items.filter((item) => !isSameCartItem(item, productId, sellerId))
      : items.map((item) =>
          isSameCartItem(item, productId, sellerId) ? { ...item, quantity } : item,
        );

  return saveGuestCartItems(updatedItems);
};

// حذف محصول
export const removeGuestCartItem = (productId, sellerId) => {
  const items = getGuestCartItems();

  const updatedItems = items.filter((item) => !isSameCartItem(item, productId, sellerId));

  return saveGuestCartItems(updatedItems);
};

// پاک کردن کل سبد خرید
export const clearGuestCart = () => saveGuestCartItems([]);
