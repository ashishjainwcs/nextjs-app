import { configureStore } from '@reduxjs/toolkit';
import userReducer from '../reducers/user.reducer';
import productReducer from '../reducers/product.reducer';
import categoryReducer from '../reducers/category.reducer';
import orderReducer from '../reducers/order.reducer';

export const store = configureStore({
  reducer: {
    products: productReducer,
    user: userReducer,
    categories: categoryReducer,
    orders: orderReducer
  },
});