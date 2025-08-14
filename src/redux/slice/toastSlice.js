import { createSlice } from "@reduxjs/toolkit";
import { uuidv4 } from "../../utils/messageUtil";

const TOP_LEFT = 1,
  TOP_RIGHT = 2,
  BOTTOM_LEFT = 3,
  BOTTOM_RIGHT = 4,
  CENTER = 5;

const initialState = {
  toastList: [],
  option: {
    location: TOP_RIGHT,
  },
  LOCATION: {
    TOP_LEFT,
    TOP_RIGHT,
    BOTTOM_LEFT,
    BOTTOM_RIGHT,
    CENTER,
  },
};

export const toastSlice = createSlice({
  name: "toast",
  initialState,
  reducers: {
    addToast: (state, action) => {
      state.toastList.push({ ...action.payload, id: uuidv4() });
    },
    removeToast: (state, action) => {
      for (let i = 0; i < state.toastList.length; i++) {
        if (state.toastList[i].id === action.payload) {
          state.toastList.splice(i, 1);
        }
      }
    },
  },
});

export const { addToast, removeToast } = toastSlice.actions;

export default toastSlice.reducer;
