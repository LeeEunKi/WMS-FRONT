import { useEffect } from "react";
import { useSelector } from "react-redux";
import styled from "@emotion/styled";

export default function DwDimmer({ children }) {
  const dimmer = useSelector((state) => state.dimmer);
  useEffect(() => {}, [dimmer]);
  return (
    <DimmerDiv
      onClick={(e) => {
        dimmer.isShown && e.stopPropagation();
      }}
    >
      {children}
      {dimmer.isShown ? <div className="dark-bg"></div> : ""}
    </DimmerDiv>
  );
}
const DimmerDiv = styled.div`
  width: inherit;
  height: inherit;
  padding: inherit;
  margin: inherit;

  .dark-bg {
    position: fixed;
    top: 0;
    left: 0;
    background-color: #00000084;
    width: 100%;
    height: 100%;
    z-index: 200;
  }
`;
