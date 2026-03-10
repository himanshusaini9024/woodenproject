import { apiService } from '@/services/ApiService';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

// Define the shape of the cart state
interface OrderState {}

// Define the initial state
const initialState: OrderState = {};

export const addProductReview = createAsyncThunk(
  'addProductReview',
  async (params: any) => {
    const response = await apiService.post(`addProductReview`, params, true);
    return response;
  }
);
export const updateReview = createAsyncThunk(
  'updateReview',
  async (params: any) => {
    const response = await apiService.post(`reviewUpdate`, params, true);
    return response;
  }
);

const orderSlice = createSlice({
  name: 'order',
  initialState,
  reducers: {},
  extraReducers: () => {},
});

export default orderSlice.reducer;
