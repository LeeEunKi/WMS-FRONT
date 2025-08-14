import styled from "@emotion/styled";
import { css } from "@emotion/react";
import { uuidv4 } from "../../utils/messageUtil";

export default function DwToggle(props) {
  let { name, id, defaultChecked, onChange } = props;
  if (!id) {
    id = uuidv4();
  }
  const styleObj = { ...props, ...{ id: uuidv4(), onChange: null } };

  return (
    <DwToggleInputDiv {...styleObj}>
      <div className="dw-toggle">
        <input
          type="checkbox"
          name={name}
          key={uuidv4()}
          className="dw-toggle-btn-txt"
          id={id}
          checked={defaultChecked}
          onChange={onChange}
        />
        <label htmlFor={id}></label>
      </div>
    </DwToggleInputDiv>
  );
}

const DwToggleInputDiv = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;

  .dw-toggle {
    height: 20px;
    margin: ${({ margin }) => margin};
    font-size: 14px;
  }
  .dw-toggle-btn-txt {
    display: none;
    position: absolute;
  }
  .dw-toggle-btn-txt + label {
    overflow: hidden;
    display: inline-block;
    position: relative;
    width: ${({ width }) => width ?? "50px"};
    height: 20px;
    background-color: ${({ theme }) =>
      theme.type === "DARK" ? "#eaeaea60" : "#eaeaea"};
    border-radius: 30px;
    -webkit-transition: all 0.25s;
    cursor: pointer;
  }

  .dw-toggle-btn-txt + label:before {
    content: "";
    ${({ textOff }) => {
      if (textOff) {
        return css`
          content: "${textOff}";
        `;
      }
    }}
    position: absolute;
    right: 2px;
    top: 2px;
    width: 15px;
    height: 15px;
    background-color: #3263f6;
    border-radius: 30px;
    line-height: 15px;
    text-indent: -28px;
    color: ${({ theme }) => (theme.type === "DARK" ? "#eaeaea" : "#666")};
    -webkit-transition: all 0.25s;
  }
  .dw-toggle-btn-txt:checked + label:before {
    right: ${({ width }) =>
      width ? Number(width?.replace("px", "")) - 18 + "px" : "32px"};
    background-color: #fff;
  }
  .dw-toggle-btn-txt:checked + label {
    background-color: #3263f6;
  }
  .dw-toggle-btn-txt + label:after {
    ${({ textOn }) => {
      if (textOn) {
        return css`
          content: "${textOn}";
        `;
      }
    }}
    position: absolute;
    right: -25px;
    top: 2px;
    color: #fff;
    line-height: 15px;
    -webkit-transition: all 0.25s;
  }
  .dw-toggle-btn-txt:checked + label:after {
    right: 5px;
  }
`;
