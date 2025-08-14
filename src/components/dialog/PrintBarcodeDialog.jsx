import styled from "@emotion/styled";
import { useEffect, useState } from "react";
import { keyframes } from "@emotion/react";
import DwButton from "../common/DwButton";
import Dimmer from "../common/Dimmer";
import { useNavigate } from "react-router-dom";
import DwSelect from "../common/DwSelect";

export default function PrintBarcodeDialog({ dialog, setDialog, stockInfo }) {
  const [loading, setLoading] = useState(false);
  const [portList, setPortList] = useState([]);
  const [port, setPort] = useState();

  const navigate = useNavigate();

  const printBarcode = async () => {
    if (window.barcodeApi) {
      window.barcodeApi?.getBarcode(stockInfo);
    } else {
      alert("바코드 출력 기능은 웹에서 지원하지 않습니다.");
    }
  };

  return (
    <Dimmer confirm={dialog} zIndex={202}>
      <LoadingDiv style={{ display: loading ? "" : "none" }}>
        <SpinnerStyle>
          <img
            src="https://etc.plakor.co.kr/images/gif/loading.gif"
            alt="Loading"
          ></img>
        </SpinnerStyle>
      </LoadingDiv>
      <ConfirmDialogDiv>
        <TitleDiv>
          {/* <i
            className='bi bi-x-circle'
            onClick={() => {
              if (dialog) {
                setDialog(false);
              }
            }}
          /> */}
        </TitleDiv>
        <ContentDiv>
          <TitleWrap>
            <div className="title">바코드 라벨을 출력하시겠습니까?</div>
          </TitleWrap>
          {/* <PortListWrap>
            <DwSelect
              value={port}
              onChange={(e) => {
                setPort(e.target.value);
              }}
            >
              {portList &&
                portList.map((port) => {
                  return (
                    <option key={port} value={port}>
                      {port}
                    </option>
                  );
                })}
            </DwSelect>
          </PortListWrap> */}
          <BtnWrap>
            <DwButton
              onClick={async () => {
                setLoading(true);
                printBarcode();
                setLoading(false);
                setDialog(false);
                navigate("/plakorwms/stock-list");
              }}
            >
              출력
            </DwButton>
            <DwButton
              onClick={() => {
                setDialog(false);
                navigate("/plakorwms/stock-list");
              }}
            >
              취소
            </DwButton>
          </BtnWrap>
        </ContentDiv>
      </ConfirmDialogDiv>
    </Dimmer>
  );
}
const PortListWrap = styled.div``;
const TitleDiv = styled.div`
  position: fixed;
  right: 5px;
  top: 5px;
  display: flex;
  width: 100%;
  height: 30px;
  justify-content: flex-end;

  align-items: center;
  i {
    font-size: 17px;
    cursor: pointer;
  }
`;
const ContentDiv = styled.div`
  display: flex;
  height: 100%;
  padding: 15px 0 0 0;
  flex-direction: column;
  align-items: center;
`;
const TitleWrap = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
  padding: 10px;
  width: 100%;
  justify-content: center;
  height: 60%;
  .description {
    font-size: 14px;
  }
`;
const BtnWrap = styled.div`
  display: flex;
  gap: 10px;
  width: 100%;
  justify-content: center;
`;

const LoadingDiv = styled.div`
  position: fixed;

  top: 0px;
  left: 0px;
  background-color: rgba(0, 0, 0, 0.518);
  width: 100%;
  height: 100%;
  z-index: 250;
`;

const ConfirmDialogDiv = styled.div`
  padding: 15px;
  z-index: 203;
  position: fixed;
  transform: translate(-50%, -50%);
  top: 50%;
  left: 50%;
  width: 30vw;
  @media (max-width: 850px) {
    width: 90%;
    height: 150px;
  }
  height: 20vh;
  border-radius: 5px;
  background-color: #fff;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`;
const rotating = keyframes`
  from{
    transform:rotate(0deg);
  }
  to{
    transform:rotate(360deg);
  }
`;

const SpinnerStyle = styled.div`
  display: flex;
  width: 100%;
  height: 90% !important;
  justify-content: center;
  align-items: center;
  height: inherit;
  flex-direction: column;
  color: #606876;

  img {
    animation: ${rotating} 1s infinite;
    margin-bottom: 20px;
    width: 80px;
    height: 80px;
  }
`;
