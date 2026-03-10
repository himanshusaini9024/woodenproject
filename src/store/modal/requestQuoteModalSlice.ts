import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface RequestQuoteModalState {
    isOpen: boolean;
    title?: string;
    subtitle?: string;
    cta?: string;
}

const initialState: RequestQuoteModalState = {
    isOpen: false,
    title: '',
    subtitle: '',
    cta: '',
};

const requestQuoteModalSlice = createSlice({
    name: 'requestQuoteModal',
    initialState,
    reducers: {
        openRequestQuoteModal: (
            state,
            action: PayloadAction<{ title?: string; subtitle?: string; cta?: string } | undefined>
        ) => {
            state.isOpen = true;
            state.title = action?.payload?.title || 'Redefine Hotel Interior';
            state.subtitle = action?.payload?.subtitle || 'Luxury That Lasts';
            state.cta = action?.payload?.cta || 'Get Free Consultation';
        },
        closeRequestQuoteModal: (state) => {
            state.isOpen = false;
            state.title = '';
            state.subtitle = '';
            state.cta = '';
        },
    },
});

export const { openRequestQuoteModal, closeRequestQuoteModal } = requestQuoteModalSlice.actions;
export default requestQuoteModalSlice.reducer;