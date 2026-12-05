const { createSlice, createAsyncThunk } = require('@reduxjs/toolkit');
const { getProducts } = require('../../services/productService');

export const getAllProducts = createAsyncThunk(
  'product/',
  async (_, { rejectWithValue }) => {
    try {
      const response = await getProducts();
      return response.data;
    } catch (error) {
      console.log('err', error);
      return rejectWithValue(error.message);
    }
  },
);

const productSlice = createSlice({
  name: 'products',
  initialState: {
    products: [],
    loading: null,
    error: null,
  },

  extraReducers: builder => {
    builder
      .addCase(getAllProducts.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAllProducts.fulfilled, (state, actions) => {
        state.loading = false;
        state.products = actions.payload;
        state.error = null;
      })
      .addCase(getAllProducts.rejected, state => {
        state.loading = false;
        state.error = error;
      });
  },
});

export default productSlice.reducer;
