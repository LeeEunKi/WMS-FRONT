import ExcelJS from "exceljs";
import { saveAs } from "file-saver";
import DwButton from "../common/DwButton";

export default function ExcelExport({ header, getList, dataKeys }) {
  // 정제된 데이터를 담아줄 state
  // 정제될 대상의 Array

  async function exportHandler() {
    const dataArr = await getList();
    const exportArr = [];
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("재고관리");

    // 헤더 추가 및 스타일 적용
    worksheet.columns = header.map((col) => ({
      header: col,
      width: 20,
    }));

    // 헤더 행 스타일 적용 (첫 번째 행만 스타일링)
    worksheet.getRow(1).eachCell((cell) => {
      cell.alignment = { horizontal: "center", vertical: "middle" }; // 가운데 정렬
      cell.font = { bold: true }; // 굵은 글씨
      cell.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: "b8cdff" }, // 헤더 배경색
      };
    });

    // 데이터 처리 및 추가
    if (dataArr.length > 1) {
      for (const data of dataArr) {
        const processedData = {};
        for (const key of dataKeys) {
          // 데이터 가공
          if (key === "stat") {
            processedData[key] = data[key] === "input" ? "입고" : "출고";
          } else if (key === "team") {
            processedData[key] = data[key] === "default" ? "기타" : data[key];
          } else {
            processedData[key] = data[key];
          }
        }
        exportArr.push(processedData);
      }

      // 각 행의 데이터를 추가
      exportArr.forEach((row) => {
        worksheet.addRow(Object.values(row)).eachCell((cell) => {
          cell.alignment = { horizontal: "center", vertical: "middle" }; // 모든 셀 가운데 정렬
        });
      });
    }

    // 열 너비 자동 조정 (각 열의 내용에 맞춰 너비를 자동으로 설정)
    worksheet.columns.forEach((column) => {
      let maxLength = 0;
      column.eachCell({ includeEmpty: true }, (cell) => {
        const columnLength = cell.value ? cell.value.toString().length : 10;
        if (columnLength > maxLength) {
          maxLength = columnLength;
        }
      });
      column.width = maxLength + 5; // 여유 공간을 위해 2를 더함
    });

    // 엑셀 파일 저장
    const buffer = await workbook.xlsx.writeBuffer();
    saveAs(new Blob([buffer]), "result.xlsx");
  }

  return (
    <>
      <DwButton onClick={exportHandler} color={"green"}>
        Excel
      </DwButton>
    </>
  );
}
