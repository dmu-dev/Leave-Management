import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

export type Notification = {
  id: number;
  message: string;
  read: boolean;
  time: string;
};

const initialState: { list: Notification[] } = {
  list: [
    {
      id: 1,
      message: "Your leave from Feb 10–12 was approved",
      read: false,
      time: "2 mins ago",
    },
    {
      id: 2,
      message: "New leave request from Rahul",
      read: false,
      time: "10 mins ago",
    },
  ],
};

const notificationSlice = createSlice({
  name: "notifications",
  initialState,
  reducers: {
    markAsRead(state, action: PayloadAction<number>) {
      const n = state.list.find((n) => n.id === action.payload);
      if (n) n.read = true;
    },
    addNotification(state, action: PayloadAction<Notification>) {
      state.list.unshift(action.payload);
    },
    clearAll(state) {
      state.list = [];
    },
  },
});

export const { markAsRead, addNotification, clearAll } =
  notificationSlice.actions;

export default notificationSlice.reducer;
