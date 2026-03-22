import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  balances: [
    { type: "Annual Leave", used: 12, total: 24 },
    { type: "Sick Leave", used: 3, total: 10 },
    { type: "Casual Leave", used: 5, total: 12 },
  ],
};

const leaveBalanceSlice = createSlice({
  name: "leaveBalance",
  initialState,
  reducers: {},
});

export default leaveBalanceSlice.reducer;
