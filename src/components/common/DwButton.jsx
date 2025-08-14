import styled from "@emotion/styled";
import { getHoverColor } from "../../utils/colorUtil";

export default function DwButton(props) {
  return props.disabled ? (
    <ButtonDiv styleProps={props} name={props.name}>
      {props.children}
    </ButtonDiv>
  ) : (
    <ButtonDiv
      styleProps={props}
      onPointerEnter={props.onEnterHandler}
      onPointerLeave={props.onLeaveHandler}
      onClick={props.onClick}
      name={props.name}
      ref={props.buttonRef}
    >
      {props.children}
    </ButtonDiv>
  );
}

const ButtonDiv = styled.div((props) => {
  let {
    color,
    hoverColor,
    activeColor,
    disabledColor,
    width,
    height,
    size,
    type,
    disabled,
    active,
    padding,
    fontSize,
    textAlign,
    margin,
    fontColor,
  } = props.styleProps;

  const theme = props.theme.type;

  switch (size) {
    case "xsmall":
      fontSize = fontSize ? fontSize : "0.7rem";
      padding = "0.18rem 0.4rem";
      break;
    case "small":
      fontSize = fontSize ? fontSize : "0.8rem";
      padding = "0.25rem 0.5rem";
      break;
    case "large":
      fontSize = fontSize ? fontSize : "1.12rem";
      padding = "0.5rem 1rem";
      break;
    case "xlarge":
      fontSize = fontSize ? fontSize : "1.24rem";
      padding = "0.8rem 1.25rem";
      break;
    default:
      fontSize = fontSize ? fontSize : "0.95rem";
      padding = "0.375rem 0.75rem";
  }

  if (!color) {
    color = "#3263f6";
  }

  let backgroundColor = disabled
    ? disabledColor
      ? disabledColor
      : color
    : active && activeColor
    ? activeColor
    : color;
  let border = null;

  if (type === "border") {
    fontColor = theme !== "DARK" ? (fontColor ? fontColor : color) : "#fff";
    backgroundColor = theme === "DARK" ? "#fff00" : "#fff";
    border = `1px solid ${color}`;
  } else if (type === "textOnly") {
    fontColor = fontColor ? fontColor : color;
    backgroundColor = "transparent";
  }

  fontColor = fontColor || type === "textOnly" ? fontColor : "#fff";

  if (disabled) {
    color = "#aaa";
  }

  if (fontColor) {
    color = fontColor;
  }

  return {
    width,
    height,
    padding,
    backgroundColor: backgroundColor,
    cursor: disabled ? "default" : "pointer",
    borderRadius: "5px",
    transition: "all 0.25s",
    color: fontColor,
    textAlign: textAlign ? textAlign : "center",
    margin,
    display: "inline-flex",
    justifyContent: "center",
    alignItems: "center",
    alignContent: "center",
    flexDirection: "row",
    fontSize,
    userSelect: "none",
    border,
    "&:hover": {
      color: type !== "border" ? fontColor : hoverColor ? hoverColor : getHoverColor(color),
      backgroundColor: type !== "border" ? (hoverColor ? hoverColor : getHoverColor(backgroundColor)) : backgroundColor,
    },
  };
});
