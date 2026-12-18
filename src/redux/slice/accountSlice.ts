import { IUser } from "@/types/backend";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { accountApi } from "../api/accountApi";

interface IState {
  isAuthenticated: boolean;
  isRefreshToken: boolean;
  user: IUser;
}

const INIT_USER = {
  id: "",
  email: "",
  firstName: "",
  lastName: "",
  image: "",
  gender: "",
  role: "",
};

const initialState: IState = {
  isAuthenticated: false,
  isRefreshToken: false,
  user: { ...INIT_USER },
};

export const accountSlice = createSlice({
  name: "account",
  initialState,
  reducers: {
    setLoginAction: (state) => {
      state.isAuthenticated = true;
    },
    setLogoutAction: (state) => {
      state.isAuthenticated = false;
      state.user = { ...INIT_USER };
    },
    setRefreshTokenAction: (state, action: PayloadAction<boolean>) => {
      state.isRefreshToken = action.payload ?? false;
      state.isAuthenticated = false;
    },
  },
  extraReducers: (builder) => {
    builder.addMatcher(
      accountApi.endpoints.fetchAccount.matchFulfilled,
      (state, { payload }) => {
        state.isAuthenticated = true;
        const user = payload.result;
        if (user) state.user = user;
        else state.isAuthenticated = false;
      }
    );
    builder.addMatcher(
      accountApi.endpoints.fetchAccount.matchRejected,
      (state) => {
        state.isAuthenticated = false;
      }
    );
  },
});

export const { setLoginAction, setLogoutAction, setRefreshTokenAction } =
  accountSlice.actions;

export default accountSlice.reducer;
