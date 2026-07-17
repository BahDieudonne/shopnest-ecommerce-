import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axios';

const initialState = {
  wishlist: { products: [] },
  status: 'idle',
  error: null
};

export const fetchWishlist = createAsyncThunk('wishlist/fetch', async (_, { rejectWithValue }) => {
  try {
    const { data } = await api.get('/wishlist');
    return data.wishlist;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message);
  }
});

export const addToWishlist = createAsyncThunk('wishlist/add', async (productId, { rejectWithValue }) => {
  try {
    const { data } = await api.post(`/wishlist/${productId}`);
    return data.wishlist;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message);
  }
});

export const removeFromWishlist = createAsyncThunk('wishlist/remove', async (productId, { rejectWithValue }) => {
  try {
    const { data } = await api.delete(`/wishlist/${productId}`);
    return data.wishlist;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message);
  }
});

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {
    clearWishlistState: (state) => {
      state.wishlist = { products: [] };
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWishlist.fulfilled, (state, action) => { state.wishlist = action.payload; })
      .addCase(addToWishlist.fulfilled, (state, action) => { state.wishlist = action.payload; })
      .addCase(removeFromWishlist.fulfilled, (state, action) => { state.wishlist = action.payload; });
  }
});

export const { clearWishlistState } = wishlistSlice.actions;
export default wishlistSlice.reducer;
