import { createSlice } from "@reduxjs/toolkit";

interface userDetails {
  id: number;
  name: string;
}

interface AuthentificationState {
  user: null | userDetails;
  isLoggedIn: boolean;
}

const initialState: AuthentificationState = {
  user: null,
  isLoggedIn: false,
};

const authentificationSide = createSlice({
  name: "detail",
  initialState,
  reducers: {
    logIn: (state, action: { payload: userDetails }) => {
      state.user = action.payload;
      state.isLoggedIn = true;
    },
    logOut: (state) => {
      state.user = null;
      state.isLoggedIn = false;
    },
  },
});

export const { logIn, logOut } = authentificationSide.actions;
export default authentificationSide.reducer;
