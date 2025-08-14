import { createSlice, createAction } from "@reduxjs/toolkit";

const setDimmerIsShow = (state, isShown) => {
  if (isShown != null) {
    state.isShown = isShown;
  }
};

const setConfirm = createAction("confirm/setConfirm");
const setDialog = createAction("dialog/setDialog");

const dimmerSlice = createSlice({
  name: "dimmer",
  initialState: { isShown: false },
  reducers: {
    setDimmer(state, action) {
      state.isShown = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(setConfirm, (state, action) => {
        console.log(action.payload);
        if (action.payload.open == null) {
          state.isShown = false;
          return;
        }
        if (!action.payload.message) {
          state.isShown = false;
          return;
        }
        if (!action.payload.onConfirm || typeof action.payload.onConfirm !== "function") {
          state.isShown = false;
          return;
        }
        setDimmerIsShow(state, action.payload.open);
      })
      .addCase(setDialog, (state, action) => {
        if (action.payload.open != null) {
          setDimmerIsShow(state, action.payload.open);
        } else if (action.payload.dialog.open != null) {
          setDimmerIsShow(state, action.payload.dialog.open);
        }
      });
  },
});

export const { setDimmer } = dimmerSlice.actions;
export default dimmerSlice.reducer;
