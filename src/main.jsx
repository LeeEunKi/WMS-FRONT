import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import DwDimmer from "./components/common/DwDimmer.jsx";
import DwToast from "./components/common/DwToast.jsx";
import DwConfirm from "./components/common/DwConfirm.jsx";
import { RouterProvider } from "react-router-dom";
import { router } from "./router.jsx";
import { Provider } from "react-redux";
import store from "./redux/store";

const rootEl = document.getElementById("root");

ReactDOM.createRoot(rootEl).render(
  <Provider store={store}>
    <DwDimmer>
      <DwToast>
        <DwConfirm>
          <RouterProvider router={router} />
        </DwConfirm>
      </DwToast>
    </DwDimmer>
  </Provider>
);
