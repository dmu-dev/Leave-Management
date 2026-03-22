import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  leaves: [
    {
      id: 1,
      name: "Divya",
      from: "2025-02-10",
      to: "2025-02-12",
      status: "APPROVED",
    },
    {
      id: 2,
      name: "Rahul",
      from: "2025-02-15",
      to: "2025-02-15",
      status: "PENDING",
    },
  ],
};

const calendarSlice = createSlice({
  name: "calendar",
  initialState,
  reducers: {},
});

export default calendarSlice.reducer;
