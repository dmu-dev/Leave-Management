import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

type Settings = {
  emailAlerts: boolean;
  leaveAlerts: boolean;
};

type Profile = {
  name: string;
  email: string;
  avatar?: string;
  settings: Settings;
};

const initialState: Profile = {
  name: "Divya",
  email: "divya@hr.com",
  settings: {
    emailAlerts: true,
    leaveAlerts: true,
  },
};

const profileSlice = createSlice({
  name: "profile",
  initialState,
  reducers: {
    updateProfile(state, action: PayloadAction<Partial<Profile>>) {
      return { ...state, ...action.payload };
    },
    updateSettings(state, action: PayloadAction<Settings>) {
      state.settings = action.payload;
    },
  },
});

export const { updateProfile, updateSettings } = profileSlice.actions;
export default profileSlice.reducer;
