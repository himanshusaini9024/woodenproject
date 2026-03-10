import { createSlice, PayloadAction } from '@reduxjs/toolkit';
interface StoreVisitModalState {
  isOpen: boolean;
  leadsourceId?: number | null;
  notes?: string | null;
  isProduct?: boolean;
  productImage: string | null;
}
const initialState: StoreVisitModalState = {
  isOpen: false,
  leadsourceId: null,
  notes: null,
  isProduct: false,
  productImage: null,
};
const whyStoreVisitModalSlice = createSlice({
  name: 'whyStoreVisitModal',
  initialState,
  reducers: {
    openStoreVisitModal: (
      state,
      action: PayloadAction<
        | {
            leadsourceId?: number | null;
            notes?: string | null;
            isProduct?: boolean;
            productImage?: string | null;
          }
        | undefined
      >
    ) => {
      state.isOpen = true;
      state.leadsourceId = action.payload?.leadsourceId ?? null;
      state.notes = action.payload?.notes ?? null;
      state.isProduct = action?.payload?.isProduct ?? false;
      state.productImage = action.payload?.productImage ?? '';
    },
    closeStoreVisitModal: (state) => {
      state.isOpen = false;
    },
    setLeadsourceId: (state, action: PayloadAction<number | null>) => {
      state.leadsourceId = action.payload;
    },
    setNotes: (state, action: PayloadAction<string | null>) => {
      state.notes = action.payload;
    },
  },
});
export const {
  openStoreVisitModal,
  closeStoreVisitModal,
  setLeadsourceId,
  setNotes,
} = whyStoreVisitModalSlice.actions;
export default whyStoreVisitModalSlice.reducer;
