import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface ProjectData {
  id: string;
  title?: string;
  alt?: string;
  image?: string;
  price: number;
  description?: string;
  cta?: any[];
  leadId?: number;
  url? : string | null;
  buttonText?:  string | null;
}

interface ProjectInfoModalState {
  isOpen: boolean;
  data: ProjectData | null;
}

const initialState: ProjectInfoModalState = {
  isOpen: false,
  data: null,
};

const projectInfoModalSlice = createSlice({
  name: 'projectInfoModal',
  initialState,
  reducers: {
    openProjectInfoModal(state, action: PayloadAction<ProjectData>) {
      state.isOpen = true;
      state.data = action.payload;
    },
    closeProjectInfoModal(state) {
      state.isOpen = false;
      state.data = null;
    },
  },
});

export const { openProjectInfoModal, closeProjectInfoModal } =
  projectInfoModalSlice.actions;
export default projectInfoModalSlice.reducer;
