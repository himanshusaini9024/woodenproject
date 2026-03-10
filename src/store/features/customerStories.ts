import { apiService } from '@/services/ApiService';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

// Define the shape of the cart state
interface StorieState {
  customerStories: any;
}

export const getCustomerStories = createAsyncThunk(
  'customerStories',
  async (post: any) => {
    const payload = {
      order: 'DESC',
      category: post.category ?? '',
      city: post.city ?? '',
    };
    const response = await apiService.post(
      `customerStories${post.url}`,
      payload
    );
    return response;
  }
);

// Define the initial state
const initialState: StorieState = {
  customerStories: {},
};

const storiesSlice = createSlice({
  name: 'stories',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getCustomerStories.fulfilled, (state, action: any) => {
      state.customerStories = action.payload?.data;
    });
  },
});

export default storiesSlice.reducer;
