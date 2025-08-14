import { css } from "styled-components";

const sizes = {
  mobile: 600,
  tablet: 768,
  desktop: 1280,
};
const mediaStyle = Object.keys(sizes).reduce((acc, label) => {
  acc[label] = (...args) => css`
    @media (max-width: ${sizes[label]}px) {
      ${css(...args)};
    }
  `;
  return acc;
}, {});

export default mediaStyle;
