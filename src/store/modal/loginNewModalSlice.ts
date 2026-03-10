import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface UIState {
  showLoginModal: boolean;
  showSocials: boolean;
  leadsourceId: number | null;
  notes: string | null;
}

const initialState: UIState = {
  showLoginModal: false,
  showSocials: false,
  leadsourceId: null,
  notes: null,
};

const loginNewModalSlice = createSlice({
  name: 'loginNew',
  initialState,
  reducers: {
    setLoginModalState(
      state,
      action: PayloadAction<boolean | Partial<UIState>>
    ) {
      if (typeof action.payload === "boolean") {
        state.showLoginModal = action.payload;

        // reset extras if closing
        if (!action.payload) {
          state.showSocials = false;
          state.leadsourceId = null;
          state.notes = null;
        }
      } else {
        state.showLoginModal = true;
        Object.assign(state, action.payload);
      }
    },
    closeLoginModal(state) {
      state.showLoginModal = false;
      state.showSocials = false;
      state.leadsourceId = null;
      state.notes = null;
    },
  },
});

export const { setLoginModalState, closeLoginModal } =
  loginNewModalSlice.actions;
export default loginNewModalSlice.reducer;