import { configureStore } from "@reduxjs/toolkit";
import { persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";
import { combineReducers } from "redux";
import commonReducer from "./slice/commonSlice";
import dialogReducer from "./slice/dialogSlice";
import toastReducer from "./slice/toastSlice";
import dimmerReducer from "./slice/dimmerSlice";
import confirmReducer from "./slice/confirmSlice";

const persistConfig = {
  key: "root",
  storage,
  whitelist: ["common"],
};
const reducer = combineReducers({
  common: commonReducer,
  dialog: dialogReducer,
  toast: toastReducer,
  dimmer: dimmerReducer,
  confirm: confirmReducer,
});

const persistedReducer = persistReducer(persistConfig, reducer);
const store = configureStore({
  reducer: persistedReducer,
});

export default store;
