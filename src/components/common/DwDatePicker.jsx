import DwButton from "./DwButton";
import { forwardRef } from "react";
import DatePicker from "react-datepicker";
import addDays from "date-fns/addDays";
import { ko } from "date-fns/locale";
import "react-datepicker/dist/react-datepicker.css";

export default function DwDatePicker(props) {
  let {
    size,
    prevNextDay,
    setSearchDate,
    searchDate,
    showIcon,
    excludeFuture,
    type,
    monthYear,
  } = props;

  if (!type) {
    type = "border";
  }

  /** Datepicker custom */
  // eslint-disable-next-line react/display-name
  const DatePickerButton = forwardRef(({ value, onClick }, dateRef) => (
    <DwButton
      color="#ccc"
      fontColor="black"
      onClick={onClick}
      buttonRef={dateRef}
      size={size}
      margin="2px"
      type={type}
    >
      {value}
      {showIcon ? (
        <i className="bi bi-calendar-week" style={{ marginLeft: "5px" }}></i>
      ) : (
        ""
      )}
    </DwButton>
  ));

  function str2Date(date_str) {
    var yyyyMMdd = String(date_str);
    var sYear = yyyyMMdd.substring(0, 4);
    var sMonth = yyyyMMdd.substring(5, 7);
    var sDate = yyyyMMdd.substring(8, 10);

    return new Date(Number(sYear), Number(sMonth) - 1, Number(sDate));
  }

  function date2Str(date) {
    var sYear = date.getFullYear();
    var sMonth = date.getMonth() + 1;
    var sDate = date.getDate();

    sMonth = sMonth > 9 ? sMonth : "0" + sMonth;
    sDate = sDate > 9 ? sDate : "0" + sDate;
    return sYear + "-" + sMonth + "-" + sDate;
  }

  return (
    <>
      {prevNextDay ? (
        <DwButton
          size={size}
          type={type}
          margin="0 3px 0 0"
          onClick={() => {
            setSearchDate(prevNextDay.prevDay);
          }}
        >
          &lt;
        </DwButton>
      ) : (
        ""
      )}
      <DatePicker
        todayButton={"오늘"}
        showMonthYearPicker={monthYear}
        dateFormat={monthYear ? "yyyy-MM" : "yyyy-MM-dd"}
        maxDate={excludeFuture ? addDays(new Date(), 0) : ""}
        selected={searchDate === "" ? new Date() : str2Date(searchDate)}
        onChange={(date) => {
          setSearchDate(date2Str(date));
        }}
        customInput={<DatePickerButton />}
        locale={ko}
      />
      {prevNextDay ? (
        excludeFuture &&
        (searchDate === "" || searchDate === date2Str(new Date())) ? (
          ""
        ) : (
          <DwButton
            size={size}
            type={type}
            margin="0 0 0 3px"
            onClick={() => {
              setSearchDate(prevNextDay.nextDay);
            }}
          >
            &gt;
          </DwButton>
        )
      ) : (
        ""
      )}
    </>
  );
}
