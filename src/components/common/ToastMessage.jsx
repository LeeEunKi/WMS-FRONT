import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import styled from "@emotion/styled";
import { removeToast } from "../../redux/slice/toastSlice";

export default function ToastMessage({ id, type, title, message, time }) {
  const [isActive, setIsActive] = useState(false);
  const [isClose, setIsClose] = useState(false);
  const dispatch = useDispatch();

  if (!time) {
    time = 5;
  }
  if (time < 1) {
    time = 1;
  }
  if (time > 10) {
    time = 10;
  }

  if (!type) {
    type = "default";
  }

  useEffect(() => {
    if (!isActive) {
      setIsActive(true);
    }
  }, []);

  useEffect(() => {
    if (isActive) {
      setTimeout(() => {
        setIsClose(true);
      }, time * 1000);
    }

    if (isClose) {
      setTimeout(() => {
        dispatch(removeToast(id));
      }, 580);
    }
  }, [isActive, isClose]);

  const onClick = () => {
    setIsClose(true);
  };

  let icon = null;

  switch (type) {
    case "info":
      icon = "bi bi-info-circle";
      break;
    case "error":
      icon = "bi bi-x-circle";
      break;

    case "fail":
      icon = "bi bi-x-circle";
      break;

    case "warning":
      icon = "bi bi-exclamation-circle";
      break;

    case "success":
      icon = "bi bi-check-circle";
      break;

    case "question":
      icon = "bi bi-question-circle";
      break;

    default:
      icon = "";
  }

  return (
    <ToastDiv type={type} isClose={isClose} onClick={onClick}>
      <div className="dw-toast-wrapper">
        <i className={icon}></i>
        <div>
          {title && <div className="dw-toast-title">{title}</div>}
          <div className="dw-toast-message">{message}</div>
        </div>
      </div>

      <ProgressBarDiv type={type} isActive={isActive} time={time}></ProgressBarDiv>
    </ToastDiv>
  );
}

const ToastDiv = styled.div`
  @keyframes progress {
    100% {
      right: 100%;
    }
  }

  display: block;
  padding: 12px;
  margin: 0 0 6px;
  border-radius: 5px;
  background-position: 15px center;
  background-repeat: no-repeat;
  box-shadow: 0 5px 10px rgba(0, 0, 0, 0.1);
  -webkit-box-shadow: 0 5px 10px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  transform: translateX(${(props) => (!props.isClose ? 0 : "calc(100% + 30px)")});
  transition: all 0.7s cubic-bezier(0.68, -0.55, 0.25, 1.35);
  cursor: pointer;
  width: 280px;
  opacity: ${(props) => (props.isClose ? 0 : 100)};

  .dw-toast-wrapper {
    display: flex;
    justify-content: flex-start;
    align-items: center;
    color: #fff;
  }

  .dw-toast-title {
    color: #fff;
    width: 235px;
    font-weight: bold;
    font-size: 0.9rem;
    padding-right: 10px;
  }

  .dw-toast-message {
    color: #fff;
    font-size: 0.8rem;
    padding-right: 15px;
  }

  i {
    font-size: 1.4rem;
    margin-right: 12px;
  }

  background-color: ${(props) => {
    switch (props.type) {
      case "question":
        return "#922bcedd";
      case "info":
        return "#2f96b4dd";
      case "warning":
        return "#f89406dd";
      case "success":
        return "#51a351dd";
      case "fail":
        return "#bd362fdd";
      case "error":
        return "#bd362fdd";
      default:
        return "#2f96b4dd";
    }
  }};
`;

const ProgressBarDiv = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  height: 3px;
  width: 100%;
  background: #ddd;

  ::before {
    content: "";
    position: absolute;
    bottom: 0;
    right: 0%;
    height: 100%;
    width: 100%;
    animation: ${(props) => (props.time ? `progress ${props.time}s linear forwards` : null)};
    background-color: ${(props) => {
      switch (props.type) {
        case "question":
          return "#922bce";
        case "info":
          return "#2f96b4";
        case "warning":
          return "#f89406";
        case "success":
          return "#51a351";
        case "error":
          return "#bd362f";
        case "fail":
          return "#bd362f";
        default:
          return "#2f96b4";
      }
    }};
  }
`;
