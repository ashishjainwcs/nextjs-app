import { createSlice } from '@reduxjs/toolkit';

const orderSlice = createSlice({
  name: 'order',
  initialState: { },
  reducers: {
    updatePendingCart(state, action) {
      state.cart = action.payload;
    }
  },
});

export const { updatePendingCart } = orderSlice.actions;
export default orderSlice.reducer;