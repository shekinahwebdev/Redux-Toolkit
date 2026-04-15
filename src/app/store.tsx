import { configureStore } from "@reduxjs/toolkit";
import toggleReducer from "../features/toggleSlice";
import cartReducer from "../features/cartSlide";
import authentificationReducer from "../features/authentificationSlide";

export const store = configureStore({
  reducer: {
    theme: toggleReducer,
    cart: cartReducer,
    detail: authentificationReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
