import styled from "@emotion/styled";
import DwTable from "../../style/Table";
import Tooltip from "../../components/common/Tooltip";
import Pagenation from "../../components/common/Pagenation";
import DwSelect from "../../components/common/DwSelect";
import DwInput from "../../components/common/DwInput";
import HistoryDetailDialog from "../../components/dialog/HistoryDetailDialog";
import DwButton from "../../components/common/DwButton";
import { useEffect, useState } from "react";
import ajax from "../../apis/ajax";
import ConfirmDialog from "../../components/dialog/ConfirmDialog";
import DwToggle from "../../components/common/DwToggle";
import DwDatePicker from "../../components/common/DwDatePicker";
import ExcelExport from "../../components/excel/ExcelExport";
function HistoryPage() {
  //Excel
  const header = [
    "일자",
    "구분",
    "수량",
    "품목명",
    "재고명",
    "잔여 수량",
    "수령인",
    "부서",
    "사유",
    "등록자",
  ];
  const dataKeys = [
    "statDate",
    "stat",
    "statCnt",
    "itemName",
    "stockName",
    "currentCnt",
    "receiver",
    "team",
    "reason",
    "regUser",
  ];

  const [confirm, setConfirm] = useState(false);
  const [detailConfirm, setDetailConfirm] = useState(false);
  const [selectedHistory, setSelectedHistory] = useState();

  const [historyList, setHistoryList] = useState([]);
  const [itemList, setItemList] = useState([]);
  const [selected, setSelected] = useState({});

  //filter
  const [itemCode, setItemCode] = useState("default");
  const [stat, setStat] = useState("all");
  const [monthFilter, setMonthFilter] = useState(false);
  const [period, setPeriod] = useState("");

  //pagination
  const [searchText, setSearchText] = useState("");
  const [pageInfo, setPageInfo] = useState({
    pageNo: 1,
    pageRows: 11,
    pageBlock: 5,
    searchText: "",
  });

  const getAllHistoryList = async () => {
    const response = await ajax.get("/wms/history/list/all", {
      params: {
        itemCode,
        stat,
        period: period,
      },
    });

    const responseData = response.data;

    return responseData.historyList;
  };

  const getItemList = async () => {
    const response = await ajax.get("/wms/item/list");

    const responseData = response.data;

    if (responseData.status === "OK") {
      setItemList([...responseData.itemList]);
    } else {
      alert("현재 서버 접속이 불안정 합니다. 다시 시도해주세요.");
    }
  };

  // 이력 삭제
  const deleteHistory = async () => {
    const response = await ajax.post(`/wms/history/delete`, {
      selected,
    });

    const responseData = response.data;

    if (responseData && responseData.status === "OK") {
      getHistoryList();
    } else {
      alert("현재 서버 접속이 불안정합니다. 다시 시도해주세요.");
    }
  };

  const getHistoryList = async () => {
    const response = await ajax.get(`/wms/history/list`, {
      params: {
        itemCode,
        stat,
        pageNo: pageInfo.pageNo,
        pageRows: pageInfo.pageRows,
        searchText: searchText,
        period: period,
      },
    });

    const responseData = response.data;

    if (responseData && responseData.status === "OK") {
      const pageInfo = responseData.pageInfo;
      setHistoryList([...responseData.historyList]);
      setPageInfo({ ...pageInfo });
    } else {
      alert("현재 서버 접속이 불안정합니다. 다시 시도해주세요.");
    }
  };

  useEffect(() => {
    getItemList();
  }, []);

  useEffect(() => {
    getHistoryList();
  }, [
    period,
    itemCode,
    stat,
    pageInfo?.pageNo,
    pageInfo?.searchText,
    detailConfirm,
  ]);

  return (
    <>
      <HistoryPageWrap>
        <div className="title-wrap">
          <TitleDiv>
            <i className="bi bi-clock-history" />
            입출고 이력
          </TitleDiv>
        </div>
        <div className="content-wrap">
          <FilterWrap>
            <BtnWrap>
              <DwSelect
                onChange={(e) => {
                  setItemCode(e.target.value);
                  setPageInfo({ ...pageInfo, pageNo: 1 });
                }}
              >
                <option value={"default"}>품목 선택</option>
                {itemList.map((item) => {
                  return (
                    <option key={item.itemCode} value={item.itemCode}>
                      {item.name}
                    </option>
                  );
                })}
              </DwSelect>
              <DwSelect
                width="100px"
                onChange={(e) => {
                  setStat(e.target.value);
                  setPageInfo({ ...pageInfo, pageNo: 1 });
                }}
              >
                <option value="all">전체</option>
                <option value="input">입고</option>
                <option value="output">출고</option>
              </DwSelect>
            </BtnWrap>
            <SearchDateFilterWrap>
              <ExcelExport
                header={header}
                getList={getAllHistoryList}
                dataKeys={dataKeys}
              ></ExcelExport>
              <ToggleWrap>
                {!monthFilter ? (
                  <label htmlFor="period-toggle">월별</label>
                ) : (
                  ""
                )}
                <DwToggle
                  id="period-toggle"
                  defaultChecked={monthFilter}
                  onChange={() => {
                    const currentFilter = monthFilter;
                    setMonthFilter(!monthFilter);
                    if (currentFilter) {
                      setPeriod("");
                    } else {
                      // 현재 날짜 객체 생성
                      let now = new Date();

                      // 년도와 월을 가져오기
                      let year = now.getFullYear();
                      let month = (now.getMonth() + 1)
                        .toString()
                        .padStart(2, "0"); // 월은 0부터 시작하므로 +1, 두 자리 숫자로 포맷팅

                      // 년도와 월을 결합하여 원하는 형식의 문자열 생성
                      let yearMonth = `${year}-${month}-1`;

                      setPeriod(yearMonth);
                    }
                  }}
                ></DwToggle>
                {monthFilter ? (
                  <DwDatePicker
                    size="small"
                    setSearchDate={setPeriod}
                    searchDate={period}
                    monthYear
                    showIcon
                    excludeFuture
                  ></DwDatePicker>
                ) : (
                  ""
                )}
              </ToggleWrap>
              <DwInput
                icon={"bi bi-search"}
                placeholder="검색"
                value={searchText}
                onChange={(e) => {
                  setSearchText(e.target.value);
                }}
                onIconClick={() => {
                  getHistoryList();
                }}
                onKeyUp={(e) => {
                  if (e.key === "Enter") {
                    getHistoryList();
                  }
                }}
              ></DwInput>
            </SearchDateFilterWrap>
          </FilterWrap>
          <TablePageWrap>
            <TableWrap>
              <DwTable>
                <thead>
                  <tr>
                    <th className="center medium">일자</th>
                    <th className="center narrow">구분</th>
                    <th className="center narrow">수량</th>
                    <th className="center medium">품목명</th>
                    <th className="center mid-wide">재고명</th>
                    <th className="center narrow">잔여 수량</th>
                    <th className="center medium">수령인</th>
                    <th className="center medium">부서</th>
                    <th className="center mid-wide">사유</th>
                    <th className="center narrow">등록자</th>
                    <th className="center narrow">삭제</th>
                  </tr>
                </thead>
                <tbody>
                  {historyList &&
                    historyList.map((history, index) => {
                      return (
                        <tr
                          key={index}
                          onClick={() => {
                            setSelectedHistory(history);
                            setDetailConfirm(true);
                          }}
                        >
                          <td className="center">{history.statDate}</td>
                          <td className="center">
                            {history.stat === "input" ? "입고" : "출고"}
                          </td>
                          <td className="center">{history.statCnt}</td>
                          <td className="center">{history.itemName}</td>
                          <td className="left">
                            <Tooltip value={history.stockName} />
                          </td>
                          <td className="center">{history.currentCnt}</td>
                          <td className="center">{history.receiver ?? "-"}</td>
                          <td className="center">
                            {history.team === "default"
                              ? history?.group
                              : history.team}
                          </td>
                          <td className="left">
                            <Tooltip value={history.reason ?? "-"} />
                          </td>
                          <td className="center">{history.regUser}</td>
                          <td className="center">
                            <i
                              className="bi bi-x-circle"
                              onClick={(e) => {
                                e.stopPropagation();
                                setConfirm(true);
                                setSelected({
                                  id: history._id,
                                  stat: history.stat,
                                  statCnt: history.statCnt,
                                  stockCode: history.stockCode,
                                });
                              }}
                            ></i>
                          </td>
                        </tr>
                      );
                    })}
                </tbody>
              </DwTable>
            </TableWrap>
            <Pagenation
              pageInfo={pageInfo}
              setPageInfo={setPageInfo}
            ></Pagenation>
          </TablePageWrap>
        </div>
      </HistoryPageWrap>
      {confirm && (
        <ConfirmDialog
          dialog={confirm}
          setDialog={setConfirm}
          msg={{ title: "삭제" }}
          onClick={() => {
            selected && deleteHistory();
          }}
        />
      )}
      {detailConfirm && (
        <HistoryDetailDialog
          open={detailConfirm}
          history={selectedHistory}
          setOpen={setDetailConfirm}
        ></HistoryDetailDialog>
      )}
    </>
  );
}
const SearchDateFilterWrap = styled.div`
  display: flex;
  gap: 5px;
`;
const ToggleWrap = styled.div`
  display: flex;
  gap: 5px;
  align-items: center;

  label {
    font-size: 14px;
    user-select: none;
  }
`;
const BtnWrap = styled.div`
  display: flex;
  gap: 10px;
  justify-content: center;
`;
const TablePageWrap = styled.div`
  height: calc(100% - 60px);
  padding: 0 15px;

  i {
    padding: 15px;
    &:hover {
      color: red;
    }
  }
`;
const TableWrap = styled.div`
  height: calc(100% - 80px);
  overflow-y: auto;

  td {
    padding: 0 !important;
  }
`;
const FilterWrap = styled.div`
  display: flex;
  height: 60px;
  justify-content: space-between;
  align-items: center;
  padding: 0 15px;
  gap: 10px;

  @media (max-width: 850px) {
    flex-direction: column;
    height: 80px;
    align-items: flex-start;
  }
`;
const TitleWrap = styled.div`
  width: 50%;
`;
const TitleDiv = styled.div`
  display: flex;
  gap: 5px;
  font-size: 16px;
  font-weight: 600;
`;

const HistoryPageWrap = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100%;
  gap: 5px;
  padding: 15px;

  .react-datepicker-popper {
    z-index: 101;
  }
`;

export default HistoryPage;
