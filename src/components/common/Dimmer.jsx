import styled from "@emotion/styled";

export default function Dimmer({
  children,
  dimmer,
  confirm,
  setDimmer,
  zIndex,
}) {
  return (
    <DimmerDiv
      zIndex={zIndex}
      onClick={(e) => {
        e.stopPropagation();
        if (dimmer && setDimmer) {
          setDimmer(false);
        }
      }}
    >
      {children}
      {dimmer || confirm ? <div className="dark-bg"></div> : ""}
    </DimmerDiv>
  );
}
const DimmerDiv = styled.div`
  width: inherit;
  // height: calc(100% - 60px);
  padding: inherit;
  margin: inherit;

  .dark-bg {
    position: fixed;
    top: 0;
    left: 0;
    background-color: #00000084;
    width: 100%;
    height: 100%;
    z-index: ${(props) => (props.zIndex ? props.zIndex : "200")};
  }
`;
