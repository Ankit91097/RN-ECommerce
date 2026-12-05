const { createSlice } = require('@reduxjs/toolkit');

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    cart: [],
    isLoading: null,
    error: null,
  },

  reducers: {
    addItemToCart: (state, action) => {
      state.cart = action.payload;
    },
  },
});

export const { addItemToCart } = cartSlice.actions;

export default cartSlice.reducer;
