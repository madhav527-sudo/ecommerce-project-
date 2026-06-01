import { createSlice } from '@reduxjs/toolkit';

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    darkMode: localStorage.getItem('madcart_theme') === 'dark',
    headerVisible: true,
    searchQuery: '',
    notifications: [],
  },
  reducers: {
    toggleDarkMode: (state) => {
      state.darkMode = !state.darkMode;
      localStorage.setItem('madcart_theme', state.darkMode ? 'dark' : 'light');
      document.documentElement.setAttribute('data-theme', state.darkMode ? 'dark' : 'light');
    },
    setHeaderVisible: (state, action) => {
      state.headerVisible = action.payload;
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    addNotification: (state, action) => {
      state.notifications.unshift(action.payload);
    },
  },
});

export const { toggleDarkMode, setHeaderVisible, setSearchQuery, addNotification } = uiSlice.actions;
export default uiSlice.reducer;
