import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

export type User = {
  id: number;
  name: string;
  email: string;
  role: "EMPLOYEE" | "MANAGER" | "ADMIN";
  active: boolean;
};

const initialState: { users: User[] } = {
  users: [
    {
      id: 1,
      name: "Divya",
      email: "divya@hr.com",
      role: "ADMIN",
      active: true,
    },
    {
      id: 2,
      name: "Rahul",
      email: "rahul@corp.com",
      role: "EMPLOYEE",
      active: true,
    },
  ],
};

const userSlice = createSlice({
  name: "adminUsers",
  initialState,
  reducers: {
    addUser(state, action: PayloadAction<User>) {
      state.users.push(action.payload);
    },
    updateUser(state, action: PayloadAction<User>) {
      const index = state.users.findIndex(
        (u) => u.id === action.payload.id
      );
      state.users[index] = action.payload;
    },
    toggleStatus(state, action: PayloadAction<number>) {
      const user = state.users.find((u) => u.id === action.payload);
      if (user) user.active = !user.active;
    },
  },
});

export const { addUser, updateUser, toggleStatus } = userSlice.actions;
export default userSlice.reducer;
