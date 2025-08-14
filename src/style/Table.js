import styled from "@emotion/styled";

const DwTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  text-align: left;
  border-radius: 5px;

  tr {
    background-color: ${({ theme }) =>
      theme.type === "DARK" ? "#4f555f" : "#fff"};
    color: ${({ theme }) => (theme.type === "DARK" ? "#fff" : "")};
    white-space: nowrap;
  }
  th {
    text-align: center;
    position: sticky;
    top: 0;
  }
  thead tr th {
    font-size: 14px;
    padding: 10px 5px;
    background-color: ${({ theme }) =>
      theme.type === "DARK" ? "#2b303a" : "#eef0f5"};
    color: ${({ theme }) => (theme.type === "DARK" ? "#fff" : "")};
    z-index: 100;
  }
  thead tr th:first-of-type {
    border-radius: 5px 0 0 0;
  }
  thead tr th:last-child {
    border-radius: 0 5px 0 0;
  }

  tbody tr {
    background-color: ${({ theme }) =>
      theme.type === "DARK" ? "#4f555f" : ""};
    color: ${({ theme }) => (theme.type === "DARK" ? "#fff" : "")};
    white-space: pre;
    transition: all 0.3s ease;

    &:hover {
      box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2);
      background-color: #f7f9ff;
      cursor: pointer;
    }
  }

  tbody tr td {
    font-size: 14px;
    border: ${({ theme }) =>
      theme.type === "DARK" ? "1px solid #2b303a" : "1px solid #eef0f5"};
    padding: 10px;
  }
  .center {
    text-align: center !important;
  }
  .left {
    text-align: left !important;
    padding-left: 10px !important;
  }
  .right {
    text-align: right !important;
    padding-right: 10px;
  }

  .narrow3 {
    width: 3%;
    text-align: center;
  }

  .narrow {
    width: 5%;
    text-align: center;
  }
  .medium {
    width: 10%;
    text-align: center;
  }
  .mid-wide,
  .wide {
    // max-width: 0;  //Dashboard 상세테이블에서 workerId 깨지는 이슈
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .mid-wide {
    width: 15%;
  }
  .wide {
    width: 30%;
  }

  .progress-box {
    position: relative;
  }
  .progress-bar {
    position: absolute;
    top: 0;
    left: 0;
    height: 100%;
    z-index: 100;
    max-width: 100%;
    width: 100%;
  }
  .progress-txt {
    position: absolute;
    top: 50%;
    left: 5px;
    height: 100%;
    z-index: 100;
    transform: translateY(-25%);
  }
  .progress-bar.worker {
    background-color: #7292f164;
    width: 100%;
  }
  .progress-bar.checker {
    background-color: #f2c21464;
    width: 100%;
  }
  .progress-bar.reject {
    background-color: #8efb7064;
  }
  .progress-bar.delete {
    background-color: #c85df664;
  }
  .end-prj {
    background-color: #aaaaaa54;
  }
  .end-before-three {
    background-color: #ff546564;
  }
  .none-select-list {
    padding: 10px 0;
    text-align: center;
    color: #ccc;
    font-size: 14px;
  }
`;

export default DwTable;
