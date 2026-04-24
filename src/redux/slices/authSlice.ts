import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";

type AuthPayload = { user: any; token: string };

const persistConfig = {
  key: "auth",
  version: 1,
  storage,
  whitelist: ["user", "role", "isLoggedIn", "token"],
};

const initialState = {
  isLoggedIn: false,
  user: null as any,
  role_id: null as string | null,
  token: null as string | null,
};

const slice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loggedIn: (state: any, action: PayloadAction<AuthPayload>) => {
      state.isLoggedIn = true;
      state.user = action.payload.user;
      state.role_id = action.payload?.user?.role_id ?? null;
      state.token = action.payload.token;
    },
    userLogout: (state) => {
      state.isLoggedIn = false;
      state.user = null;
      state.role_id = null;
      state.token = null;
    },
    updateUserProfile: (
      state,
      action: PayloadAction<Partial<NonNullable<User>>>,
    ) => {
      state.user = { ...(state.user || {}), ...action.payload } as User;
    },
  },
});

export const { loggedIn, userLogout, updateUserProfile } = slice.actions;
export default persistReducer(persistConfig, slice.reducer);
