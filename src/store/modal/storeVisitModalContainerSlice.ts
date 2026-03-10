import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface StoreVisitModalState {
  isOpen: boolean;
  leadsourceId?: number | null;
  notes?: string | null;
}

const initialState: StoreVisitModalState = {
  isOpen: false,
  leadsourceId: null,
  notes: null,
};

const storeVisitModalSlice = createSlice({
  name: 'storeVisitModal',
  initialState,
  reducers: {
    openStoreVisitModal: (
      state,
      action: PayloadAction<{ leadsourceId?: number | null; notes?: string | null } | undefined>
    ) => {
      state.isOpen = true;
      state.leadsourceId = action.payload?.leadsourceId ?? null;
      state.notes = action.payload?.notes ?? null;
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

export const { openStoreVisitModal, closeStoreVisitModal, setLeadsourceId, setNotes } =
  storeVisitModalSlice.actions;

export default storeVisitModalSlice.reducer;