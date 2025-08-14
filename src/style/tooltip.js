import styled from "@emotion/styled";
import { css } from "@emotion/react";

export const DwTooltip = styled.div`
  ${({ tipMsg }) => {
    if (tipMsg) {
      const content = tipMsg ? `"${tipMsg}"` : "var(--tooltip-content)";
      return css`
        &:hover:after {
          content: var(--tooltip-content, ${content});
          font-size: 14px;
          background-color: #fff;
          box-shadow: 0 0 5px #44444464;
          color: #333;
          line-height: 20px;
          transition: all 0.25s;
          position: fixed;
          border-radius: 5px;
          padding: 5px 10px;
          z-index: inherit;
        }
      `;
    } else {
      return css``;
    }
  }}
`;
