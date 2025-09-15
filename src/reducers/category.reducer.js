import { createSlice } from '@reduxjs/toolkit';

const categorySlice = createSlice({
    name: 'category',
    initialState: [],
    reducers: {
        addCategory(state, action) {
            state.push(
                action.payload
            );
        },
        updateCategory(state, action) {
            const { _id, categoryId, categoryName } = action.payload;

            console.log("UPDATE CATEGORY REDUCER REQUEST ::", action.payload);

            const existingCategory = state.find(ctg => ctg._id === _id);
            console.log("UPDATE CATEGORY REDUCER existing category  ::", existingCategory);

            if (existingCategory) {
                if (categoryId !== undefined) existingCategory.categoryId = categoryId;
                if (categoryName !== undefined) existingCategory.categoryName = categoryName;
            }
        },
        removeCategory(state, action) {
            const ctgId = action.payload._id;
            const index = state.findIndex(category => category._id === ctgId);
            if (index !== -1) {
                state.splice(index, 1);  
            }
        },
        refreshCategories(state, action) {
            console.log("REDUCER REFRESH CATEGORIES :: " , action.payload);
            return action.payload;
        }
    },
});

export const { addCategory,updateCategory,deleteCategory,refreshCategories, removeCategory } = categorySlice.actions;
export default categorySlice.reducer;