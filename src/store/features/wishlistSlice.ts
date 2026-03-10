import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';

// Define the type for a wishlist item
interface WishlistItem {
  id: string;
  name: string;
  // Add other properties as needed
}

// Define the state type
interface WishlistState {
  items: WishlistItem[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

// Initial state
const initialState: WishlistState = {
  items: [],
  status: 'idle',
  error: null,
};

// API base URL
const API_BASE_URL = 'https://api.example.com/wishlist';

// Async thunk for adding an item to the wishlist
export const addToWishlist = createAsyncThunk(
  'addToWishlist',
  async (item: Omit<WishlistItem, 'id'>, { rejectWithValue }) => {
    try {
      const response = await axios.post(API_BASE_URL, item);
      return response.data;
    } catch (error) {
      return rejectWithValue('Failed to add item to wishlist');
    }
  }
);

// Async thunk for removing an item from the wishlist
export const removeFromWishlist = createAsyncThunk(
  'removeFromWishlist',
  async (itemId: string, { rejectWithValue }) => {
    try {
      await axios.delete(`${API_BASE_URL}/${itemId}`);
      return itemId;
    } catch (error) {
      return rejectWithValue('Failed to remove item from wishlist');
    }
  }
);

// Create the wishlist slice
const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Add to wishlist
      .addCase(addToWishlist.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(
        addToWishlist.fulfilled,
        (state, action: PayloadAction<WishlistItem>) => {
          state.status = 'succeeded';
          state.items.push(action.payload);
        }
      )
      .addCase(addToWishlist.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload as string;
      })
      // Remove from wishlist
      .addCase(removeFromWishlist.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(
        removeFromWishlist.fulfilled,
        (state, action: PayloadAction<string>) => {
          state.status = 'succeeded';
          state.items = state.items.filter(
            (item) => item.id !== action.payload
          );
        }
      )
      .addCase(removeFromWishlist.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload as string;
      });
  },
});

export default wishlistSlice.reducer;
