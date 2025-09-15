import { createSlice } from '@reduxjs/toolkit';

const productSlice = createSlice({
  name: 'product',
  initialState: [],
  reducers: {
    addProduct(state, action) {
      state.push(
        action.payload
      );
    },
    updateProduct(state, action) {
      const updatedProduct = action.payload;

      console.log("UPDATE PRODUCT REDUCER REQUEST ::", action.payload);

      const index = state.findIndex(prd => prd._id === updatedProduct._id);

      if (index !== -1) {
        state[index] = updatedProduct;
      }
    },
    removeProduct(state, action) {
      const productId = action.payload._id;
      const index = state.findIndex(product => product._id === productId);
      if (index !== -1) {
        state.splice(index, 1);
      }
    },
    refreshProduct(state, action) {
      console.log("REDUCER REFRESH PRODUCTS :: ", action.payload);
      return action.payload;
    }
  },
});

export const { addProduct,updateProduct, removeProduct, refreshProduct } = productSlice.actions;
export default productSlice.reducer;