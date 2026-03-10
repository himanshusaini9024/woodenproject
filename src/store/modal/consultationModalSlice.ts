import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface ConsultationState {
  isOpen: boolean;         // renamed from showConsultationModal
  sourceId: number | null;
  notes: string | null;
  title?: string | null;
}

const initialState: ConsultationState = {
  isOpen: false,
  sourceId: null,
  notes: null,
};

const consultationModalSlice = createSlice({
  name: 'consultationModal',
  initialState,
  reducers: {
    setConsultationModalState(
      state,
      action: PayloadAction<boolean | Partial<ConsultationState>>
    ) {
      if (typeof action.payload === 'boolean') {
        state.isOpen = action.payload;

        // Reset extras if closing
        if (!action.payload) {
          state.sourceId = null;
          state.notes = null;
          state.title = null
        }
      } else {
        state.isOpen = true;
        if (action.payload.sourceId !== undefined)
          state.sourceId = action.payload.sourceId;
        if (action.payload.notes !== undefined)
          state.notes = action.payload.notes;
        if (action.payload.title !== undefined)
          state.title = action.payload.title;
      }
    },
    closeConsultationModal(state) {
      state.isOpen = false;
      state.sourceId = null;
      state.notes = null;
      state.title = null
    },
  },
});

export const { setConsultationModalState, closeConsultationModal } =
  consultationModalSlice.actions;

export default consultationModalSlice.reducer;
