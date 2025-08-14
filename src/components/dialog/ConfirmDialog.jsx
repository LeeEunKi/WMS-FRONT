import styled from "@emotion/styled";
import { useState } from "react";
import { keyframes } from "@emotion/react";
import DwButton from "../common/DwButton";
import Dimmer from "../common/Dimmer";

export default function ConfirmDialog({ dialog, setDialog, msg, onClick }) {
  const [loading, setLoading] = useState(false);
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
            <div className="title">{`정말로 ${msg.title} 하시겠습니까?`}</div>
            {msg.desc ? (
              <div className="description">{`(${msg.desc})`}</div>
            ) : (
              <></>
            )}
          </TitleWrap>
          <BtnWrap>
            <DwButton
              onClick={() => {
                setLoading(true);
                onClick();
                setLoading(false);
                setDialog(false);
              }}
            >
              확인
            </DwButton>
            <DwButton
              onClick={() => {
                setDialog(false);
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
