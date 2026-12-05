import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../reducers/authSlice';
import productsReducer from '../reducers/productSlice';
import cartReducer from '../reducers/CartSlice';

const store = configureStore({
  reducer: {
    auth: authReducer,
    products: productsReducer,
    cart: cartReducer,
  },
});

export default store;
