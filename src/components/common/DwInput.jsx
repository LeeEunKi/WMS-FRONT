import { useState } from "react";
import styled from "@emotion/styled";
import { getHoverColor } from "../../utils/colorUtil";

export default function DwInput(props) {
  const [isFocus, setIsFocus] = useState(false);

  let {
    icon,
    iconAlign,
    type,
    title,
    titleIcon,
    iconText,
    disabled,
    itemList,
    onSelectChange,
    onClick,
    onIconClick,
    onInputClick,
    onWrapperClick,
    onKeyUp,
    onKeyDown,
    onWheel,
    onFocus,
    onBlur,
    inputRef,
    children,
    onChange,
    placeholder,
    readOnly,
    value,
    selectValue,
    name,
    autoFocus,
    min,
    max,
    required,
  } = props;
  if (
    !(
      type === "text" ||
      type === "password" ||
      type === "number" ||
      type === "date" ||
      type === "time"
    )
  ) {
    type = "text";
  }
  if (type === "date") {
    value = new Date(value).format("yyyy-MM-dd");
  }
  if (type === "time") {
    type = "datetime-local";
    value = new Date(value).format("yyyy-MM-ddTHH:mm");
  }

  if (!iconAlign) {
    iconAlign = "left";
  }

  // if (!onFocus || typeof onFocus !== "function") {
  //   onFocus = () => {
  //     setIsFocus(true);
  //   };
  // }

  // if (!onBlur || typeof onBlur !== "function") {
  //   onBlur = () => {
  //     setIsFocus(false);
  //   };
  // }
  return (
    <DwInputDiv styleProps={props} isFocus={isFocus}>
      {title && (
        <div className="dw-input-title">
          {titleIcon && <i className={titleIcon} title={iconText}></i>}
          {title}
          {required && <span>{"*"}</span>}
        </div>
      )}

      <div className="dw-input-wrap" onClick={disabled ? null : onWrapperClick}>
        {itemList && (
          <select
            className="dw-input-select"
            onChange={onSelectChange}
            value={selectValue}
            disabled={disabled ? true : false}
          >
            {itemList.map((item, i) => (
              <option key={i} value={item?.value}>
                {item?.label}
              </option>
            ))}
          </select>
        )}

        {icon && iconAlign === "left" && (
          <i className={icon} onClick={onIconClick}></i>
        )}

        {disabled ? (
          <input
            name={name}
            pattern="\d{4}-\d{2}-\d{2}"
            className="dw-input"
            type={type}
            value={value}
            disabled
          />
        ) : type === "number" ? (
          <input
            pattern="\d{4}-\d{2}-\d{2}"
            className="dw-input"
            type={type}
            value={value}
            onChange={onChange}
            onKeyDown={onKeyDown}
            onKeyUp={onKeyUp}
            onWheel={onWheel}
            autoFocus={autoFocus}
            placeholder={placeholder}
            onFocus={() => {
              if (onFocus && typeof onFocus === "function") {
                onFocus();
              }
              setIsFocus(true);
            }}
            onBlur={() => {
              if (onBlur && typeof onBlur === "function") {
                onBlur();
              }
              setIsFocus(false);
            }}
            name={name}
            ref={inputRef}
            readOnly={readOnly}
            onClick={onInputClick}
            max={max}
            min={min}
          />
        ) : (
          <input
            pattern="\d{4}-\d{2}-\d{2}"
            className="dw-input"
            type={type}
            value={value}
            onChange={onChange}
            onKeyDown={onKeyDown}
            onKeyUp={onKeyUp}
            onWheel={onWheel}
            autoFocus={autoFocus}
            placeholder={placeholder}
            onFocus={() => {
              if (onFocus && typeof onFocus === "function") {
                onFocus();
              }
              setIsFocus(true);
            }}
            onBlur={() => {
              if (onBlur && typeof onBlur === "function") {
                onBlur();
              }
              setIsFocus(false);
            }}
            name={name}
            ref={inputRef}
            readOnly={readOnly}
            onClick={onInputClick}
          />
        )}

        {icon && iconAlign === "right" && (
          <i className={icon} onClick={onIconClick}></i>
        )}

        {children && (
          <div className="dw-input-button" onClick={onClick}>
            {children}
          </div>
        )}
      </div>
    </DwInputDiv>
  );
}

const DwInputDiv = styled.div((props) => {
  let {
    width,
    height,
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
    children,

    textAlign,
  } = props.styleProps;
  const theme = props.theme.type;

  const isFocus = props.isFocus;

  let iconMargin = null;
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
      padding = padding
        ? padding
        : icon
        ? iconAlign === "left"
          ? "0.18rem 0.4rem 0.18rem 0rem"
          : "0.18rem 0rem 0.18rem 0.4rem"
        : "0.18rem 0.4rem";
      buttonPadding = "calc(0.18rem + (0.7rem - 0.6rem) * 2.2) 0.4rem";
      buttonFontSize = "0.6rem";
      iconMargin = "0rem 0.2rem";
      height = "1rem";

      break;
    case "small":
      fontSize = fontSize ? fontSize : "0.8rem";
      padding = padding
        ? padding
        : icon
        ? iconAlign === "left"
          ? "0.25rem 0.5rem 0.25rem 0rem"
          : "0.25rem 0rem 0.25rem 0.5rem"
        : "0.25rem 0.5rem";
      buttonPadding = "calc(0.25rem + (0.8rem - 0.7rem) * 2.2) 0.5rem";
      buttonFontSize = "0.7rem";
      iconMargin = "0rem 0.25rem";
      height = "1rem";
      break;
    case "large":
      fontSize = fontSize ? fontSize : "1.12rem";
      padding = padding
        ? padding
        : icon
        ? iconAlign === "left"
          ? "0.5rem 1rem 0.5rem 0rem"
          : "0.5rem 0rem 0.5rem 1rem"
        : "0.5rem 1rem";
      buttonPadding = "calc(0.5rem + (1.12rem - 1.0rem) * 2.2) 1rem";
      buttonFontSize = "1rem";
      iconMargin = "0rem 0.5rem";

      break;
    case "xlarge":
      fontSize = fontSize ? fontSize : "1.24rem";
      padding = padding
        ? padding
        : icon
        ? iconAlign === "left"
          ? "0.8rem 1.25rem 0.8rem 0rem"
          : "0.8rem 0rem 0.8rem 1.25rem"
        : "0.8rem 1.25rem";
      buttonPadding = "calc(0.8rem + (1.24rem - 1.12rem) * 2.2) 1.25rem";
      buttonFontSize = "1.12rem";
      iconMargin = "0rem 0.625rem";
      break;
    default:
      fontSize = fontSize ? fontSize : "0.96rem";
      padding = padding
        ? padding
        : icon
        ? iconAlign === "left"
          ? "0.375rem 0.75rem 0.375rem 0rem"
          : "0.375rem 0rem 0.375rem 0.75rem"
        : "0.375rem 0.75rem";
      buttonPadding = "calc(0.375rem + (0.96rem - 0.82rem) * 2.2) 0.75rem";
      buttonFontSize = "0.82rem";
      iconMargin = "0rem 0.375rem";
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
      transition: "0.5s",
      textAlign: "left",

      i: {
        margin: `${iconMargin} 0rem 0rem`,
        color:
          theme === "DARK"
            ? isFocus
              ? "#eee"
              : "#ccc"
            : isFocus
            ? "#000"
            : "#777",
        textAlign,
      },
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
    },
    input: {
      outline: "none",
      border: theme === "DARK" ? "none" : "0px solid",
      height: height ?? null,
      width: "100%",
      color: disabled ? "#aaa" : theme === "DARK" ? "#fff" : "#000",
      backgroundColor: "#fff",
      paddingLeft: icon && iconAlign === "left" ? "0px" : null,
      padding,
      display: "inline-block",
      fontSize: fontSize,
      borderRadius: "5px",
      transition: "all 0.25s ease 0s",
      "::placeholder": {
        color: "#ccc",
        opacity: 1 /* Firefox */,
      },
      ":-ms-input-placeholder": {
        /* Internet Explorer 10-11 */ color: "#ccc",
      },
      "::-ms-input-placeholder": {
        /* Microsoft Edge */ color: "#ccc",
      },
    },
    'input[type="date"]::-webkit-calendar-picker-indicator': {
      filter:
        theme === "DARK"
          ? "invert(1)"
          : "invert(75%) sepia(7%) saturate(11%) hue-rotate(341deg) brightness(81%) contrast(83%)",
      cursor: "pointer",
    },
    'input[type="datetime-local"]::-webkit-calendar-picker-indicator': {
      filter:
        theme === "DARK"
          ? "invert(1)"
          : "invert(75%) sepia(7%) saturate(11%) hue-rotate(341deg) brightness(81%) contrast(83%)",
      cursor: "pointer",
    },
    i: {
      margin: iconMargin,
      color:
        theme === "DARK"
          ? isFocus
            ? "#eee"
            : "#ccc"
          : isFocus
          ? "#000"
          : "#777",
      textAlign,
    },
    "i:hover": {
      color: "#3469ff",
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
      i: {
        color: buttonColor,
      },
    },
    ".dw-input-select": {
      border: "0px",
      backgroundColor: disabled
        ? theme === "DARK"
          ? "#4f555f"
          : "#eeeee25"
        : theme === "DARK"
        ? "#4f555f"
        : "#fff",
      color: disabled ? "#aaa" : theme === "DARK" ? "#fff" : "#000",
      borderRight: "1px solid #ccc",
      borderTopRightRadius: "0px",
      borderBottomRightRadius: "0px",
      outline: "none",
      transition: "all 0.25s ease 0s",
      padding: "0px 10px",
    },
  };
});
