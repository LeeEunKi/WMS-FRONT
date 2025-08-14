import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  confirm: {
    open: false,
    message: "",
    onConfirm: null,
    onCancel: null,
  },
};

const confirmSlice = createSlice({
  name: "confirm",
  initialState,
  reducers: {
    setConfirm(state, action) {
      if (action.payload.open == null) {
        return false;
      }
      if (action.payload.open) {
        if (!action.payload.message) {
          return false;
        }
        if (!action.payload.onConfirm || typeof action.payload.onConfirm !== "function") {
          return false;
        }
      }
      state.confirm = { ...action.payload };
    },
  },
});

export const { setConfirm } = confirmSlice.actions;
export default confirmSlice.reducer;
