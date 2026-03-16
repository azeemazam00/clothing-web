import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  products: [
    { id: 1, name: 'T-shirt', price: 20, description: 'A stylish T-shirt', image: '/path/to/tshirt.jpg' },
    { id: 2, name: 'Jeans', price: 50, description: 'A pair of cool jeans', image: '/path/to/jeans.jpg' },
    { id: 3, name: 'Jacket', price: 100, description: 'A warm jacket', image: '/path/to/jacket.jpg' },
  ],
  cart: [],
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const product = state.products.find(p => p.id === action.payload);
      if (product) {
        state.cart.push(product);
      }
    },
    removeFromCart: (state, action) => {
      state.cart = state.cart.filter(item => item.id !== action.payload);
    },
  },
});

export const { addToCart, removeFromCart } = cartSlice.actions;
export default cartSlice.reducer;
