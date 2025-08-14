import { useState } from "react";
import styled from "@emotion/styled";
import { getHoverColor } from "../../utils/colorUtil";

export default function DwSelect(props) {
  const [isFocus, setIsFocus] = useState(false);

  let {
    //icon,
    //iconAlign,
    // type,
    title,
    titleIcon,
    disabled,
    //itemList,
    //onSelectChange,
    // onClick,
    // onIconClick,
    // onInputClick,
    onWrapperClick,
    onKeyUp,
    onKeyDown,
    onWheel,
    onClick,
    inputRef,
    children,
    onChange,
    // placeholder,
    readOnly,
    value,
    name,
    required,
  } = props;
  // if (!(type === "text" || type === "password" || type === "number" || type === "date")) {
  //   type = "text";
  // }

  const onFocus = () => {
    setIsFocus(true);
  };

  const onBlur = () => {
    setIsFocus(false);
  };

  return (
    <DwSelectDiv styleProps={props} isFocus={isFocus}>
      {title && (
        <div className="dw-input-title">
          {titleIcon && <i className={titleIcon}></i>}
          {title}
          {required && <span>{"*"}</span>}
        </div>
      )}

      <div className="dw-input-wrap" onClick={disabled ? null : onWrapperClick}>
        {disabled ? (
          <select
            className="dw-input-select"
            value={value}
            name={name}
            disabled
          >
            {children}
          </select>
        ) : (
          <select
            className="dw-input-select"
            onChange={onChange}
            value={value}
            name={name}
            onClick={onClick}
            onFocus={onFocus}
            onKeyDown={onKeyDown}
            onKeyUp={onKeyUp}
            ref={inputRef}
            onWheel={onWheel}
            readOnly={readOnly}
            onBlur={onBlur}
          >
            {children}
          </select>
        )}
      </div>
    </DwSelectDiv>
  );
}

const DwSelectDiv = styled.div((props) => {
  let {
    width,
    // height,
    size,
    disabled,

    icon,

    animation,

    padding,
    fontSize,
    margin,

    buttonColor,
    buttonBackgroundColor,

    iconAlign,
    // children,

    textAlign,
  } = props.styleProps;

  const theme = props.theme.type;

  const isFocus = props.isFocus;

  // let iconMargin = null;
  let buttonPadding = null;
  let buttonFontSize = null;

  if (animation == undefined) {
    animation = true;
  }

  if (!margin) {
    margin = "0px";
  }

  if (!width) {
    width = "150px";
  }

  if (!iconAlign) {
    iconAlign = "left";
  }
  switch (size) {
    case "xsmall":
      fontSize = fontSize ? fontSize : "0.7rem";
      padding = padding ? padding : "0.18rem 0.4rem";
      buttonPadding = "calc(0.18rem + (0.7rem - 0.6rem) * 2.2) 0.4rem";
      buttonFontSize = "0.6rem";
      // iconMargin = "0rem 0.2rem";
      // height = "1rem";

      break;

    case "small":
      fontSize = fontSize ? fontSize : "0.8rem";
      padding = padding ? padding : "0.25rem 0.5rem";
      buttonPadding = "calc(0.25rem + (0.8rem - 0.7rem) * 2.2) 0.5rem";
      buttonFontSize = "0.7rem";
      // iconMargin = "0rem 0.25rem";
      // height = "1rem";

      break;

    case "large":
      fontSize = fontSize ? fontSize : "1.12rem";
      padding = padding ? padding : "0.5rem 1rem";
      buttonPadding = "calc(0.5rem + (1.12rem - 1.0rem) * 2.2) 1rem";
      buttonFontSize = "1rem";
      // iconMargin = "0rem 0.5rem";

      break;

    case "xlarge":
      fontSize = fontSize ? fontSize : "1.24rem";
      padding = padding ? padding : "0.8rem 1.25rem";
      buttonPadding = "calc(0.8rem + (1.24rem - 1.12rem) * 2.2) 1.25rem";
      buttonFontSize = "1.12rem";
      // iconMargin = "0rem 0.625rem";

      break;

    default:
      fontSize = fontSize ? fontSize : "0.96rem";
      padding = padding ? padding : "0.375rem 0.75rem";
      buttonPadding = "calc(0.375rem + (0.96rem - 0.82rem) * 2.2) 0.75rem";
      buttonFontSize = "0.82rem";
    // iconMargin = "0rem 0.375rem";
    // height = "1rem";
  }

  if (!buttonBackgroundColor && !buttonColor) {
    buttonColor = "#fff";
    buttonBackgroundColor = "rgb(50, 99, 246)";
  }

  return {
    position: "relative",
    display: "inline-block",
    margin,
    width: width,
    ".dw-input-title": {
      fontSize: animation ? (isFocus ? "0.85rem" : "14px") : "14px",
      marginBottom: "2px",
      color:
        theme === "DARK"
          ? isFocus
            ? "#eee"
            : "#ccc"
          : isFocus
          ? "#000"
          : "#777",
      fontWeight: isFocus ? "500" : "400",
      letterSpacing: "-0.09px",
      cursor: "default",
      transition: "all 0.25s",
      textAlign: "left",
      span: {
        color: "red",
      },
    },
    ".dw-input-wrap": {
      border: isFocus
        ? theme === "DARK"
          ? "none"
          : "1px solid #6ba3ee"
        : theme === "DARK"
        ? "none"
        : "1px solid #ccc",

      boxShadow:
        animation && isFocus
          ? theme === "DARK"
            ? "#777777 0px 0px 0px 3px"
            : "#b2cdff 0px 0px 0px 3px"
          : "",

      padding: "0px",
      margin: "0px",
      backgroundColor: theme === "DARK" ? "#4f555f" : "#fff",
      position: "relative",
      display: "inline-flex",
      flexDirection: "row",
      alignContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      width: "100%",
      fontSize: fontSize,
      transition: "all 0.25s ease 0s",
      borderRadius: "5px",
      "&::placeholder": {
        color: "#fff",
      },
      "::placeholder": {
        color: "#fff",
      },
      ":placeholder": {
        color: "#fff",
      },
    },
    select: {
      outline: "none",
      border: "0px solid",
      // height: children ? height : null,
      width: "100%",
      color: disabled ? "#aaa" : theme === "DARK" ? "#fff" : "#000",
      backgroundColor: disabled
        ? "#eeeee25"
        : theme === "DARK"
        ? "#4f555f"
        : "#fff",
      paddingLeft: icon && iconAlign === "left" ? "0px" : null,
      padding,
      display: "inline-block",
      fontSize: fontSize,
      borderRadius: "5px",
      transition: "all 0.25s ease 0s",
      "::placeholder": {
        color: theme === "DARK" ? "#bbb" : "#aaa",
        opacity: 1,
      },
      textAlign,
    },

    i: {
      textAlign: "left",
    },
    ".dw-input-button": {
      borderRadius: "0px 4px 4px 0px",
      cursor: "pointer",
      backgroundColor: buttonBackgroundColor,
      color: buttonColor,
      letterSpacing: "-0.1px",
      fontSize: buttonFontSize,
      padding: buttonPadding,
      transition: "all 0.25s",
      display: "inline-block",
      whiteSpace: "nowrap",
      "&:hover": {
        backgroundColor: getHoverColor(buttonBackgroundColor),
      },
    },
    ".dw-input-select": {
      border: "0px",
      backgroundColor: disabled
        ? "#eeeee25"
        : theme === "DARK"
        ? "#4f555f"
        : "#fff",
      color: disabled ? "#aaa" : theme === "DARK" ? "#fff" : "#000",
      borderRight: "0px solid #ccc",
      borderTopRightRadius: "0px",
      borderBottomRightRadius: "0px",
      fontFamily: `"Noto Sans KR", sans-serif`,
      margin: "0px 0.3rem",
      outline: "none",
      transition: "all 0.25s ease 0s",
    },
  };
});
