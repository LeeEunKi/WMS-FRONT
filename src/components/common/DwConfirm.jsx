import { useDispatch, useSelector } from "react-redux";
import styled from "@emotion/styled";
import { setConfirm } from "../../redux/slice/confirmSlice";
import DwButton from "./DwButton";

export default function DwConfirm({ children }) {
  const dispatch = useDispatch();
  const { confirm } = useSelector((state) => state.confirm);

  const close = () => {
    dispatch(setConfirm({ open: false }));
  };

  return (
    <ConfirmDiv
      styleProps={confirm}
      onClick={(e) => {
        confirm.open && e.stopPropagation();
      }}
    >
      {children}
      {confirm?.open ? (
        <div className="confirm-wrapper">
          <div className="confirm-title">{confirm.message}</div>
          <DwButton
            onClick={() => {
              confirm.onConfirm();
              close();
            }}
          >
            확인
          </DwButton>
          &nbsp;
          <DwButton
            type="border"
            onClick={() => {
              confirm.onCancel && confirm.onCancel();
              close();
            }}
          >
            취소
          </DwButton>
        </div>
      ) : (
        ""
      )}
    </ConfirmDiv>
  );
}

const ConfirmDiv = styled.div`
  width: inherit;
  height: inherit;
  padding: inherit;
  margin: inherit;

  .confirm-wrapper {
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    z-index: 201;
    height: 150px;
    width: 20%;
    color: ${({ theme }) => (theme.type === "DARK" ? "#fff" : "none")};
    background-color: ${({ theme }) => (theme.type === "DARK" ? "#2b303a" : "#fff")};
    padding: 40px 20px;
    border-radius: 5px;
    box-shadow: 0 0 5px rgb(0, 0, 0, 0.3);
    text-align: center;
  }

  .confirm-title {
    margin-bottom: 20px;
  }
`;
