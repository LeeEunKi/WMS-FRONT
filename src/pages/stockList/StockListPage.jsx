import styled from "@emotion/styled";
import DwTable from "../../style/Table";
import Tooltip from "../../components/common/Tooltip";
import Pagenation from "../../components/common/Pagenation";
import DwSelect from "../../components/common/DwSelect";
import DwInput from "../../components/common/DwInput";
import { useEffect, useState } from "react";
import DetailDialog from "../../components/dialog/DetailDialog";
import PrintBarcodeDialog from "../../components/dialog/PrintBarcodeDialog";
import DwToggle from "../../components/common/DwToggle";
import ajax from "../../apis/ajax";

function StockListPage() {
  const [confirm, setConfirm] = useState(false);
  const [detailConfirm, setDetailConfirm] = useState(false);
  const [selectedStock, setSelectedStock] = useState();
  const [stockList, setStockList] = useState([]);
  const [itemList, setItemList] = useState([]);
  const [itemCode, setItemCode] = useState("default");
  const [specList, setSpecList] = useState([]);
  const [selectedSpec, setSelectedSpec] = useState("default");
  const [specValueList, setSpecValueList] = useState([]);
  const [selectedSpecValue, setSelectedSpecValue] = useState("default");
  const [searchText, setSearchText] = useState("");
  const [zeroFilter, setZeroFilter] = useState(false);

  const [pageInfo, setPageInfo] = useState({
    pageNo: 1,
    pageRows: 11,
    pageBlock: 5,
    searchText: "",
  });

  const getItemList = async () => {
    const response = await ajax.get("/wms/item/list");

    const responseData = response.data;

    if (responseData.status === "OK") {
      setItemList([...responseData.itemList]);
    } else {
      alert("현재 서버 접속이 불안정 합니다. 다시 시도해주세요.");
    }
  };

  const getSpecList = async (itemCode) => {
    if (itemCode === "default") {
      setSpecList([]);
      setSelectedSpec("default");
      setSpecValueList([]);
      setSelectedSpecValue("default");
      return;
    }

    const response = await ajax.get("/wms/spec/list", {
      params: { itemCode },
    });

    const responseData = response.data;

    if (responseData.status === "OK") {
      setSpecList([...responseData.specList]);
      setSelectedSpec("default");
      setSpecValueList([]);
      setSelectedSpecValue("default");
    } else {
      alert("스펙 정보를 가져오는데 실패했습니다.");
    }
  };

  const getSpecValueList = async (itemCode, specCategory) => {
    if (specCategory === "default") {
      setSpecValueList([]);
      setSelectedSpecValue("default");
      return;
    }

    const response = await ajax.get("/wms/spec/values", {
      params: { itemCode, specCategory },
    });

    const responseData = response.data;

    if (responseData.status === "OK") {
      setSpecValueList([...responseData.specValueList]);
      setSelectedSpecValue("default");
    } else {
      alert("스펙 값 정보를 가져오는데 실패했습니다.");
    }
  };

  const getStockList = async () => {
    const response = await ajax.get("/wms/stock/list", {
      params: {
        itemCode: itemCode !== "default" ? itemCode : "",
        specCategory: selectedSpec !== "default" ? selectedSpec : "",
        specValue: selectedSpecValue !== "default" ? selectedSpecValue : "",
        searchText: searchText,
        zeroFilter: zeroFilter,
        pageNo: pageInfo.pageNo,
        pageRows: pageInfo.pageRows,
      },
    });

    const responseData = response.data;

    if (responseData.status === "OK") {
      setStockList([...responseData.stockList]);
      setPageInfo({
        ...pageInfo,
        totalCount: responseData.totalCount,
        totalPage: responseData.totalPage,
      });
    } else {
      alert("현재 서버 접속이 불안정 합니다. 다시 시도해주세요.");
    }
  };

  useEffect(() => {
    getItemList();
  }, []);

  useEffect(() => {
    getStockList();
  }, [itemCode, selectedSpec, selectedSpecValue, pageInfo?.pageNo, pageInfo?.searchText, detailConfirm, zeroFilter]);

  return (
    <>
      <StockListPageWrap>
        <div className="title-wrap">
          <TitleDiv>
            <i className="bi bi-list-task" />
            재고 리스트
          </TitleDiv>
        </div>
        <div className="content-wrap">
          <FilterWrap>
            <SelectWrap>
              <DwSelect
                onChange={(e) => {
                  setItemCode(e.target.value);
                  getSpecList(e.target.value);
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
              {itemCode !== "default" && (
                <DwSelect
                  onChange={(e) => {
                    setSelectedSpec(e.target.value);
                    getSpecValueList(itemCode, e.target.value);
                  }}
                >
                  <option value={"default"}>스펙 선택</option>
                  {specList.map((spec) => {
                    return (
                      <option key={spec.specCode} value={spec.specCode}>
                        {spec.specName}
                      </option>
                    );
                  })}
                </DwSelect>
              )}
              {itemCode !== "default" && selectedSpec !== "default" && (
                <DwSelect
                  onChange={(e) => {
                    setSelectedSpecValue(e.target.value);
                  }}
                >
                  <option value={"default"}>값 선택</option>
                  {specValueList.map((specValue) => {
                    return (
                      <option key={specValue.specValueCode} value={specValue.specValueCode}>
                        {specValue.specValueName}
                      </option>
                    );
                  })}
                </DwSelect>
              )}
            </SelectWrap>
            <SearchDateFilterWrap>
              <ToggleWrap>
                <label htmlFor="zero-toggle">재고 0 포함</label>
                <DwToggle
                  id="zero-toggle"
                  defaultChecked={zeroFilter}
                  onChange={() => {
                    setZeroFilter(!zeroFilter);
                  }}
                ></DwToggle>
              </ToggleWrap>
              <DwInput
                icon={"bi bi-search"}
                placeholder="검색"
                value={searchText}
                onChange={(e) => {
                  setSearchText(e.target.value);
                }}
                onIconClick={() => {
                  getStockList();
                }}
                onKeyUp={(e) => {
                  if (e.key === "Enter") {
                    getStockList();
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
                    <th className="center medium">입고일</th>
                    <th className="center narrow">품번</th>
                    <th className="center medium">품목명</th>
                    <th className="center mid-wide">재고명</th>
                    <th className="center narrow">잔여 수량</th>
                    <th className="center narrow">입고 수량</th>
                    <th className="center narrow">등록자</th>
                    <th className="center narrow">바코드 출력</th>
                  </tr>
                </thead>
                <tbody>
                  {stockList &&
                    stockList.map((stock, index) => {
                      return (
                        <tr
                          key={index}
                          onClick={() => {
                            setSelectedStock(stock);
                            setDetailConfirm(true);
                          }}
                        >
                          <td className="center">{stock.inputDate}</td>
                          <td className="center">{stock.itemCode}</td>
                          <td className="center">{stock.itemName}</td>
                          <td className="left">
                            <Tooltip value={stock.name} />
                          </td>
                          <td className="center current-cnt">{stock.inputCnt - stock.outputCnt}</td>
                          <td className="center">{stock.inputCnt}</td>
                          <td className="center">{stock.regUser}</td>
                          <td className="center">
                            <i
                              className="bi bi-qr-code-scan"
                              onClick={(e) => {
                                e.stopPropagation();
                                setConfirm(true);
                                setSelectedStock(stock);
                              }}
                            ></i>
                          </td>
                        </tr>
                      );
                    })}
                </tbody>
              </DwTable>
            </TableWrap>
            <Pagenation pageInfo={pageInfo} setPageInfo={setPageInfo}></Pagenation>
          </TablePageWrap>
        </div>
      </StockListPageWrap>
      {confirm && <PrintBarcodeDialog dialog={confirm} setDialog={setConfirm} stockInfo={selectedStock} />}
      {detailConfirm && (
        <DetailDialog open={detailConfirm} stock={selectedStock} setOpen={setDetailConfirm}></DetailDialog>
      )}
    </>
  );
}
const SelectWrap = styled.div`
  display: flex;
  gap: 10px;
  align-items: center;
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
const SearchDateFilterWrap = styled.div`
  display: flex;
  gap: 5px;
`;
const TableWrap = styled.div`
  height: calc(100% - 80px);
  overflow-y: auto;
`;
const TablePageWrap = styled.div`
  height: calc(100% - 60px);
  padding: 0 15px;
  td {
    padding: 0px 10px !important;
  }
  i {
    padding: 15px;
    font-size: 20px;
    &:hover {
      color: blue;
    }
  }
  .current-cnt {
    color: blue;
  }
`;

const FilterWrap = styled.div`
  display: flex;
  height: 60px;
  justify-content: space-between;
  align-items: center;
  padding: 0 15px;
  gap: 5px;
`;

const TitleDiv = styled.div`
  display: flex;
  gap: 5px;
  font-size: 16px;
  font-weight: 600;
`;

const StockListPageWrap = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100%;
  gap: 5px;
  padding: 15px;
`;

export default StockListPage;
