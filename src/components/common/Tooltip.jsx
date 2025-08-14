import { useState } from "react";
import styled from "@emotion/styled";
import { css } from "@emotion/react";

let clear = null;
export default function Tooltip(props) {
  let { width, value, pointAdjustment } = props;
  const [tooltipState, setTooltipState] = useState({ x: 0, y: 0, isShow: false });

  const pointerEnterEventCallback = (e) => {
    if (e.target.offsetWidth < e.target.scrollWidth) {
      //... 인 경우
      if (clear) {
        clearTimeout(clear);
      }

      clear = setTimeout(() => {
        setTooltipState({ ...tooltipState, isShow: true, x: e.clientX, y: e.clientY });
      }, 500);
    }
  };

  return (
    <TooltipDiv
      pointerDist={tooltipState}
      pointAdjustment={pointAdjustment}
      width={width ? width : "calc(100% - 10px)"}
      onPointerEnter={pointerEnterEventCallback}
      onPointerLeave={() => {
        if (clear) {
          clearTimeout(clear);
        }
        setTooltipState({ x: -1, y: -1, isShow: false });
      }}>
      <p className='text-ellipsis'>{value}</p>
      {tooltipState.isShow ? <pre className='tooltip-text'>{value}</pre> : ""}
    </TooltipDiv>
  );
}
const TooltipDiv = styled.div`
  ${({ width }) => {
    return css`
      width: ${width};
    `;
  }}

  .tooltip-text {
    display: block;
    position: fixed;
    border: 1px solid #aaa;
    border-radius: 5px;
    padding: 5px;
    font-size: 14px;
    width: max-content;
    max-width: 800px;
    white-space: pre-wrap;
    color: ${({ theme }) => (theme.type === "DARK" ? "#fff" : "#333")};
    background: ${({ theme }) => (theme.type === "DARK" ? "#3d3d3d" : "#fff")};
    z-index: 105;
    ${({ pointerDist: { x, y }, pointAdjustment }) => {
      if (x && y) {
        if (pointAdjustment && pointAdjustment.left && pointAdjustment.top) {
          return css`
            left: ${`calc(${x}px - ${pointAdjustment.left}px)`};
            top: ${`calc(${y}px - ${pointAdjustment.top}px)`};
          `;
        }
        return css`
          left: ${`${x}px`};
          top: ${`${y}px`};
        `;
      }
    }}
  }

  .text-ellipsis {
    text-overflow: ellipsis;
    white-space: pre;
    overflow-x: clip;
    width: 100%;
  }
`;
