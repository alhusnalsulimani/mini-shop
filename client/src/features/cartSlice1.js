import { createSlice,createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// fetch cart from DB on login / page load
export const fetchCart = createAsyncThunk(
    "cart/fetchCart", async(userId, {rejectWithValue}) =>{
        try {
            const response = await axios.get(`${import.meta.env.VITE_SERVER_URL}/api/cart/getCart/${userId}`);
            return response.data;
        } catch(error){
            return rejectWithValue(error.response.data.message);
        }
    }
)

// add item to cart (POST)
export const addToCart = createAsyncThunk(
    "cart/addToCart", async({userId,product}, {rejectWithValue}) =>{
        try {
            const response = await axios.post('${import.meta.env.VITE_SERVER_URL}/api/cart/addToCart', {
              userId,
              productId:product.product_id,
              name:product.name,
              price:product.price,
              quantity: 1
            });
            return response.data;
        } catch(error){
            return rejectWithValue(error.response.data.message);
        }
    }
)


const cartSlice = createSlice({
  name:"cart",//we use it upp
  initialState: {
    items: [], // cart items from DB
    isLoading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // addToCart lifecycle
      .addCase(addToCart.pending, (state,action) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(addToCart.fulfilled, (state, action) => {
        state.error = null
        state.isLoading = false;
        // Check if item already exists in local state to update quantity, 
        // or push the new item returned from the backend
        const index = state.items.findIndex(item => item.productId === action.payload.productId);
        if (index !== -1) {
          state.items[index] = action.payload;
        } else {
          state.items.push(action.payload);
        }
      })
      .addCase(addToCart.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      
      // fetchCart lifecycle
      .addCase(fetchCart.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload;
      })
      .addCase(fetchCart.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export default cartSlice.reducer;