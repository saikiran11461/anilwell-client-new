import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  currentTab: 'Home',
  drawerOpen: false,
};

const navigationSlice = createSlice({
  name: 'navigation',
  initialState,
  reducers: {
    setCurrentTab: (state, action) => {
      state.currentTab = action.payload;
    },
    toggleDrawer: (state) => {
      state.drawerOpen = !state.drawerOpen;
    },
    openDrawer: (state) => {
      state.drawerOpen = true;
    },
    closeDrawer: (state) => {
      state.drawerOpen = false;
    },
  },
});

export const { setCurrentTab, toggleDrawer, openDrawer, closeDrawer } = navigationSlice.actions;
export default navigationSlice.reducer;
