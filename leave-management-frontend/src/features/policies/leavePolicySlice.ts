import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

export type LeavePolicy = {
  id: number;
  name: string;
  max: number;
  carryForward: boolean;
  paid: boolean;
  active: boolean;
};

const initialState: { policies: LeavePolicy[] } = {
  policies: [
    { id: 1, name: "Annual", max: 24, carryForward: true, paid: true, active: true },
    { id: 2, name: "Sick", max: 10, carryForward: false, paid: true, active: true },
    { id: 3, name: "Casual", max: 12, carryForward: false, paid: true, active: true },
    { id: 4, name: "LOP", max: 999, carryForward: false, paid: false, active: true },
  ],
};

const leavePolicySlice = createSlice({
  name: "leavePolicy",
  initialState,
  reducers: {
    updatePolicy(state, action: PayloadAction<LeavePolicy>) {
      const index = state.policies.findIndex(p => p.id === action.payload.id);
      state.policies[index] = action.payload;
    },
    togglePolicy(state, action: PayloadAction<number>) {
      const p = state.policies.find(p => p.id === action.payload);
      if (p) p.active = !p.active;
    },
    addPolicy(state, action: PayloadAction<LeavePolicy>) {
      state.policies.push(action.payload);
    },
  },
});

export const { updatePolicy, togglePolicy, addPolicy } = leavePolicySlice.actions;
export default leavePolicySlice.reducer;
