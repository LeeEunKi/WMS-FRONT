import { createBrowserRouter } from "react-router-dom";
import Home from "./pages/layout/Home";
import MainPage from "./pages/main/MainPage";
import InputPage from "./pages/input/InputPage";
import ErrorPage from "./pages/Error";
import OutputPage from "./pages/output/OutputPage";
import StockListPage from "./pages/stockList/StockListPage";
import HistoryPage from "./pages/history/HistoryPage";
import StockMangementPage from "./pages/stockMangement/StockMangementPage";
import ScannerPage from "./pages/scanner/ScannerPage";

const router = createBrowserRouter([
  {
    path: "/plakorwms",
    element: <Home />,
    errorElement: <ErrorPage />,
    children: [
      // 메인
      {
        path: "main",
        element: <MainPage />,
        errorElement: <ErrorPage />,
      },
      // 입고
      {
        path: "input",
        element: <InputPage />,
        errorElement: <ErrorPage />,
      },
      // 바코드 스캐너
      {
        path: "scanner",
        element: <ScannerPage />,
        errorElement: <ErrorPage />,
      },
      // 출고
      {
        path: "output",
        element: <OutputPage />,
        errorElement: <ErrorPage />,
      },
      // 재고리스트
      {
        path: "stock-list",
        element: <StockListPage />,
        errorElement: <ErrorPage />,
      },
      // 입출고 이력
      {
        path: "stock-history",
        element: <HistoryPage />,
        errorElement: <ErrorPage />,
      },
      // 품목 관리
      {
        path: "stock-management",
        element: <StockMangementPage />,
        errorElement: <ErrorPage />,
      },
    ],
  },
]);

export { router };
