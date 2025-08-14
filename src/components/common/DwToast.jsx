import { useSelector } from "react-redux";
import { useEffect, useState } from "react";
import ToastMessage from "./ToastMessage";
import styled from "@emotion/styled";

function DwToast({ children }) {
  const { toastList } = useSelector((state) => state.toast);

  const [list, setList] = useState([]);

  useEffect(() => {
    if (toastList) {
      setList([...toastList]);
    }
  }, [toastList]);

  return (
    <ToastWrapper>
      <ToastDiv>
        {list &&
          list.map((toast) => (
            <ToastMessage
              key={toast.id}
              id={toast.id}
              type={toast.type}
              title={toast.title}
              message={toast.message}
              time={toast.time}
            ></ToastMessage>
          ))}
      </ToastDiv>
      {children}
    </ToastWrapper>
  );
}

const ToastWrapper = styled.div`
  width: inherit;
  height: inherit;
  padding: inherit;
  margin: inherit;
`;

const ToastDiv = styled.div`
  position: fixed;
  z-index: 210;
  top: 10px;
  right: 10px;
  display: flex;
  flex-direction: column-reverse;
`;

export default DwToast;
