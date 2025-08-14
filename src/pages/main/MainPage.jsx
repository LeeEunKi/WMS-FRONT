import styled from "@emotion/styled";
import { useNavigate } from "react-router";

function MainPage() {
  const navigate = useNavigate();

  return (
    <MainPageWrap>
      <BtnWrap>
        <BtnDiv
          onClick={() => {
            navigate("/plakorwms/input");
          }}
        >
          <div className="btn-icon">
            <i className="bi bi-cart-plus"></i>
          </div>
          <div className="btn-label">입고</div>
        </BtnDiv>
        <BtnDiv
          onClick={() => {
            navigate("/plakorwms/scanner");
          }}
        >
          <div className="btn-icon">
            <i className="bi bi-cart-dash"></i>
          </div>
          <div className="btn-label">출고</div>
        </BtnDiv>
      </BtnWrap>
    </MainPageWrap>
  );
}

const MainPageWrap = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
`;

const BtnWrap = styled.div`
  width: 50%;
  height: 50%;
  display: flex;
  gap: 10px;
  justify-content: space-between;

  @media (max-width: 850px) {
    align-items: center;
    flex-direction: column;
    width: 100%;
  }
`;

const BtnDiv = styled.div`
  transition: 500ms ease all;

  display: flex;
  flex-direction: column;
  gap: 15px;

  width: 40%;
  border: solid 1px #ccc;
  border-radius: 20px;
  background-color: #fff;
  color: #555;

  font-size: 24px;
  font-weight: 600;

  cursor: pointer;

  .btn-icon {
    font-size: 100px;
    color: #555;
  }

  justify-content: center;
  align-items: center;

  &:hover {
    background-color: #eee;
    color: black;
    .btn-icon {
      color: black;
    }
  }

  @media (max-width: 850px) {
    height: 50%;
    .btn-icon {
      display: none;
    }
  }
`;

export default MainPage;
