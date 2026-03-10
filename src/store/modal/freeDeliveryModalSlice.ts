// store/freeDeliveryModalSlice.ts
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isOpen: false,
  payload: null, // optional: if you want to pass product ID or other data
};

const freeDeliveryModalSlice = createSlice({
  name: 'freeDeliveryModal',
  initialState,
  reducers: {
    openFreeDeliveryModal(state, action) {
      state.isOpen = true;
      state.payload = action.payload;
    },
    closeFreeDeliveryModal(state) {
      state.isOpen = false;
      state.payload = null;
    },
  },
});

export const { openFreeDeliveryModal, closeFreeDeliveryModal } = freeDeliveryModalSlice.actions;
export default freeDeliveryModalSlice.reducer;