import { createSlice } from '@reduxjs/toolkit';
import { getLocalProduct } from '../../data/localCatalog';

const STORAGE_KEY = 'madcart_local_wishlist';

const loadStored = () => {
  try {
    const ids = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return ids.map((id) => getLocalProduct(id)).filter(Boolean);
  } catch {
    return [];
  }
};

const saveIds = (items) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items.map((p) => p._id)));
};

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState: { items: loadStored(), loading: false },
  reducers: {
    loadWishlistFromStorage: (state) => {
      state.items = loadStored();
    },
    toggleWishlistLocal: (state, action) => {
      const productId = action.payload;
      const exists = state.items.some((p) => p._id === productId);
      if (exists) {
        state.items = state.items.filter((p) => p._id !== productId);
      } else {
        const product = getLocalProduct(productId);
        if (product) state.items.push(product);
      }
      saveIds(state.items);
    },
  },
});

export const { loadWishlistFromStorage, toggleWishlistLocal } = wishlistSlice.actions;

export const toggleWishlist = (productId) => (dispatch) => {
  dispatch(toggleWishlistLocal(productId));
};

export const fetchWishlist = () => (dispatch) => {
  dispatch(loadWishlistFromStorage());
};

export default wishlistSlice.reducer;
