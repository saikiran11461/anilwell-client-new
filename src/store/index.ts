import { configureStore } from '@reduxjs/toolkit';
import authSlice from './slices/authSlice';
import navigationSlice from './slices/navigationSlice';

export const store = configureStore({
  reducer: {
    auth: authSlice,
    navigation: navigationSlice,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
