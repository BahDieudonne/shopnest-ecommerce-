import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  darkMode: localStorage.getItem('shopnest_theme') === 'dark',
  isMobileMenuOpen: false,
  isSearchOpen: false
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleDarkMode: (state) => {
      state.darkMode = !state.darkMode;
      localStorage.setItem('shopnest_theme', state.darkMode ? 'dark' : 'light');
    },
    toggleMobileMenu: (state) => {
      state.isMobileMenuOpen = !state.isMobileMenuOpen;
    },
    closeMobileMenu: (state) => {
      state.isMobileMenuOpen = false;
    },
    toggleSearch: (state) => {
      state.isSearchOpen = !state.isSearchOpen;
    }
  }
});

export const { toggleDarkMode, toggleMobileMenu, closeMobileMenu, toggleSearch } = uiSlice.actions;
export default uiSlice.reducer;
