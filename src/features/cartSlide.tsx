import { createSlice } from "@reduxjs/toolkit";

interface CartItem {
  id: number;
  name: string;
  price: number;
}

interface CartState {
  items: CartItem[];
}

const initialState: CartState = {
  items: [],
};

const cartSlide = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem: (state, action: { payload: CartItem }) => {
      state.items.push(action.payload);
    },
    removeItem: (state, action: { payload: number }) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const { addItem, removeItem, clearCart } = cartSlide.actions;
export default cartSlide.reducer;
