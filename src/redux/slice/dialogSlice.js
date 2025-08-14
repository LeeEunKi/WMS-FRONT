import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  dialog: {
    id: null,
    open: false,
    data: null,
  },
};

export const dialogSlice = createSlice({
  name: "dialog",
  initialState,
  reducers: {
    setDialog: (state, action) => {
      let isKey = false;
      for (const key in state) {
        if (Object.keys(action.payload).findIndex((actionKey) => actionKey === key) !== -1) {
          isKey = true;
          break;
        }
      }
      if (isKey) {
        state.dialog = { ...state.dialog, ...action.payload?.dialog };
        state.option = { ...state.option, ...action.payload?.option };
      } else {
        //옵션없이 그냥 넣을때?
        state.dialog = { ...state.dialog, ...action.payload };
      }
    },
  },
});

export const { setDialog } = dialogSlice.actions;

export default dialogSlice.reducer;
