import "/src/style/error.css";
import { Link } from "react-router-dom";
import styled from "@emotion/styled";

import { useSelector } from "react-redux";

export const ComponentError = ({ msg }) => {
  return (
    <ComponentErrorStyle msg={msg}>
      <div className="img" />
      <div className="msg">{msg}</div>
    </ComponentErrorStyle>
  );
};

function ErrorPage() {
  return (
    <div className="error-bg">
      <div className="error-wrap">
        <div className="error-txt-box">
          <div className="error-title">ERROR 404</div>
          <div className="error-sub-txt-wrap">
            <div className="error-sub-main">페이지를 찾을 수 없습니다.</div>
            <div className="error-sub-txt">
              관리자에게 문의해 주세요. (650 이은기 사원)
            </div>
          </div>
          <Link to="/main">
            <div className="home-btn">홈으로</div>
          </Link>
        </div>
        <div className="error-img-box"></div>
      </div>
    </div>
  );
}
export default ErrorPage;

const ComponentErrorStyle = styled.div`
  width: 100%;
  height: 100%;
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;

  .img {
    width: 50%;
    height: 100%;
    background-size: contain;
    background-repeat: no-repeat;
    background-position: 50% 50%;
  }

  .msg {
    height: 100%;
    width: 50%;
    display: flex;
    justify-content: flex-start;
    align-items: center;
    font-size: 1.2rem;
    color: ${({ theme: { type } }) => (type === "DARK" ? "#FFF" : "#333")};
  }
`;
