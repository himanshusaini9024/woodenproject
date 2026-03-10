// similarProductsModalSlice.ts
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    isOpen: false,
    productId: null,
};

const similarProductsModalSlice = createSlice({
    name: 'similarProductsModal',
    initialState,
    reducers: {
        openModal: (state, action) => {
            state.isOpen = true;
            state.productId = action.payload;
        },
        closeModal: (state) => {
            state.isOpen = false;
            state.productId = null;
        },
    },
});

export const { openModal, closeModal } = similarProductsModalSlice.actions;
export default similarProductsModalSlice.reducer;
