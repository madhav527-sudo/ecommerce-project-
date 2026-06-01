import { createSlice } from '@reduxjs/toolkit';
import { getLocalProduct } from '../../data/localCatalog';

const STORAGE_KEY = 'madcart_local_cart';

const loadStored = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch {
    return [];
  }
};

const saveStored = (items) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
};

const calcTotals = (items) => {
  const active = items.filter((i) => !i.savedForLater);
  const itemsPrice = active.reduce((s, i) => s + (i.product?.price || 0) * i.qty, 0);
  const taxPrice = Math.round(itemsPrice * 0.18);
  const shippingPrice = itemsPrice >= 499 ? 0 : 49;
  const totalPrice = itemsPrice + taxPrice + shippingPrice;
  return { itemsPrice, taxPrice, shippingPrice, totalPrice, discountPrice: 0 };
};

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: loadStored(), totals: calcTotals(loadStored()), loading: false },
  reducers: {
    loadCartFromStorage: (state) => {
      state.items = loadStored();
      state.totals = calcTotals(state.items);
    },
    addToCartLocal: (state, action) => {
      const { productId, qty = 1, product: passedProduct } = action.payload;
      const product = passedProduct || getLocalProduct(productId);
      if (!product) return;

      const idx = state.items.findIndex((i) => i.product?._id === productId && !i.savedForLater);
      if (idx >= 0) state.items[idx].qty += qty;
      else state.items.push({ product, qty, savedForLater: false });

      saveStored(state.items);
      state.totals = calcTotals(state.items);
    },
    removeFromCartLocal: (state, action) => {
      state.items = state.items.filter((i) => i.product?._id !== action.payload);
      saveStored(state.items);
      state.totals = calcTotals(state.items);
    },
    updateQtyLocal: (state, action) => {
      const { productId, qty } = action.payload;
      const item = state.items.find((i) => i.product?._id === productId);
      if (item) item.qty = Math.max(1, qty);
      saveStored(state.items);
      state.totals = calcTotals(state.items);
    },
    clearCartLocal: (state) => {
      state.items = [];
      saveStored([]);
      state.totals = calcTotals([]);
    },
  },
});

export const { loadCartFromStorage, addToCartLocal, removeFromCartLocal, updateQtyLocal, clearCartLocal } =
  cartSlice.actions;

/** Thunk-style helper for components */
export const addToCart = (payload) => (dispatch) => {
  dispatch(addToCartLocal(payload));
};

export default cartSlice.reducer;
