import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  option: {
    theme: "LIGHT",
  },

  collapseSideMenu: {
    project: false,
    dataFile: false,
    info: false,
    member: false,
    statistics: false,
    setting: false,
    management: false,
  },
  rowCount: "20",
  dashboard: { pageNumber: 0, searchValue: "", isMine: false, status: "RUNNING" },
  projectManage: { pageNumber: 0, searchValue: "", searchType: "projectName", projectId: -1 },
  path: "/",
};

export const commonSlice = createSlice({
  name: "common",
  initialState,
  reducers: {
    setTheme: (state, action) => {
      state.option.theme = action.payload;
    },

    setRowCount: (state, action) => {
      state.rowCount = action.payload;
    },
    setDashboard: (state, action) => {
      state.dashboard = action.payload;
    },
    setProjectManage: (state, action) => {
      state.projectManage = action.payload;
    },

    setCollapseSideMenu: (state, action) => {
      state.collapseSideMenu[action.payload] = !state.collapseSideMenu[action.payload];
    },
  },
});

export const { setTheme, setRowCount, setDashboard, setProjectManage, setCollapseSideMenu } = commonSlice.actions;

export default commonSlice.reducer;
