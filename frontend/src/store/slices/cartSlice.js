import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axios';

const emptyCart = { items: [], itemsPrice: 0, discountAmount: 0, shippingPrice: 0, taxPrice: 0, totalPrice: 0, couponCode: null };

const initialState = {
  cart: emptyCart,
  status: 'idle',
  error: null
};

export const fetchCart = createAsyncThunk('cart/fetch', async (_, { rejectWithValue }) => {
  try {
    const { data } = await api.get('/cart');
    return data.cart;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message);
  }
});

export const addToCart = createAsyncThunk('cart/add', async ({ productId, quantity = 1, variant = {} }, { rejectWithValue }) => {
  try {
    const { data } = await api.post('/cart/items', { productId, quantity, variant });
    return data.cart;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Could not add to cart');
  }
});

export const updateCartItem = createAsyncThunk('cart/updateItem', async ({ itemId, quantity }, { rejectWithValue }) => {
  try {
    const { data } = await api.put(`/cart/items/${itemId}`, { quantity });
    return data.cart;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message);
  }
});

export const removeCartItem = createAsyncThunk('cart/removeItem', async (itemId, { rejectWithValue }) => {
  try {
    const { data } = await api.delete(`/cart/items/${itemId}`);
    return data.cart;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message);
  }
});

export const applyCoupon = createAsyncThunk('cart/applyCoupon', async (code, { rejectWithValue }) => {
  try {
    const { data } = await api.post('/cart/coupon', { code });
    return data.cart;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Invalid coupon');
  }
});

export const removeCoupon = createAsyncThunk('cart/removeCoupon', async (_, { rejectWithValue }) => {
  try {
    const { data } = await api.delete('/cart/coupon');
    return data.cart;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message);
  }
});

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    clearCartState: (state) => {
      state.cart = emptyCart;
    }
  },
  extraReducers: (builder) => {
    const setCart = (state, action) => {
      state.status = 'succeeded';
      state.cart = action.payload;
    };
    const setError = (state, action) => {
      state.status = 'failed';
      state.error = action.payload;
    };
    builder
      .addCase(fetchCart.pending, (state) => { state.status = 'loading'; })
      .addCase(fetchCart.fulfilled, setCart)
      .addCase(fetchCart.rejected, setError)
      .addCase(addToCart.fulfilled, setCart)
      .addCase(addToCart.rejected, setError)
      .addCase(updateCartItem.fulfilled, setCart)
      .addCase(removeCartItem.fulfilled, setCart)
      .addCase(applyCoupon.fulfilled, setCart)
      .addCase(applyCoupon.rejected, setError)
      .addCase(removeCoupon.fulfilled, setCart);
  }
});

export const { clearCartState } = cartSlice.actions;
export default cartSlice.reducer;
