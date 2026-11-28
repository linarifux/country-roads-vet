import { configureStore } from '@reduxjs/toolkit';
import settingsReducer from '../features/settings/settingsSlice';
import requestsReducer from '../features/requests/requestsSlice';
import waitlistReducer from '../features/waitlist/waitlistSlice';
import authReducer from '../features/auth/authSlice';
import cartReducer from '../features/cart/cartSlice';

export const store = configureStore({
  reducer: {
    settings: settingsReducer,
    requests: requestsReducer,
    waitlist: waitlistReducer,
    auth: authReducer,
    cart: cartReducer,
  },
});