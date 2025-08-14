import { Outlet } from "react-router-dom";
import { useNavigate, useLocation } from "react-router";
import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";

// import Dialog from "../../components/common/Dialog";

import "../../style/main.css";
import "../../style/loading.css";
import styled from "@emotion/styled";

import { setDialog } from "../../redux/slice/dialogSlice";
import { addToast } from "../../redux/slice/toastSlice";
import TopMenu from "../../components/main/TopMenu";
import Footer from "../../components/main/Footer";

function Home() {
  const navigate = useNavigate();
  const loc = useLocation();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState();
  const user = new URLSearchParams(window.location.search).get("user");

  // useEffect(() => {
  //   //세션확인 후 로그인 유저가 아닌 경우 login 으로 이동
  //   ajax.aget("/dw-api/common/getSession.api").then((response) => {
  //     if (response.status !== 200 || response.data.result !== "OK") {
  //       navigate("/login", { replace: true });
  //     } else {
  //       setLoading(false);
  //       ajax.aget("/dw-api/login/last_login_info.api").then((res) => {
  //         const date = new Date(res.data.data.loginTime).format("yyyy-MM-dd HH:mm:ss");
  //         // successToast({ message: text("common.lastLogin", [date]) });
  //       });
  //     }
  //   });

  //   // 메인으로 접속한 유저인 경우 대시보드로 이동
  //   if (location.pathname === "/") {
  //     navigate("/dashboard", { replace: true });
  //   }
  // }, [loc]);

  useEffect(() => {
    //페이지 이동마다 다이얼로그 끄기
    dispatch(setDialog({ dialog: { open: false } }));
    setPage(loc.pathname.replace("/", ""));
  }, [loc]);

  useEffect(() => {
    //client page이동
    if (window.doctorworksAdminApi) {
      window.doctorworksAdminApi.setPage(navigate);
    }
  }, []);

  useEffect(() => {
    if (user) {
      sessionStorage.setItem("user", user);
    }

    navigate("/plakorwms/main");
  }, []);

  if (loading) {
    return (
      <div className="loading">
        <div className="loading-img"></div>
      </div>
    );
  }

  return (
    <AllWrapper>
      <TopMenu active={page} />
      <ContentWrap>
        <Outlet />
      </ContentWrap>
      <Footer />
    </AllWrapper>
  );
}

const AllWrapper = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: flex-start;
  height: 100%;
  overflow: hidden;
  flex-direction: column;
`;

const ContentWrap = styled.div`
  height: calc(100% - 110px);
  width: 100%;
  background-color: #f7f9ff;
`;

export default Home;
