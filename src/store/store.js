import { configureStore } from '@reduxjs/toolkit';
import uiReducer from './slices/uiSlice';
import destinationsReducer from './slices/destinationsSlice';

export const store = configureStore({
  reducer: {
    ui: uiReducer,
    destinations: destinationsReducer,
  },
});

export default store;
