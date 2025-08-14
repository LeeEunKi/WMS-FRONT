import styled from "@emotion/styled";
import DwSelect from "../../components/common/DwSelect";
import DwInput from "../../components/common/DwInput";
import { useEffect, useState } from "react";
import DwButton from "../../components/common/DwButton";
import ConfirmDialog from "../../components/dialog/ConfirmDialog";
import ajax from "../../apis/ajax";
import PrintBarcodeDialog from "../../components/dialog/PrintBarcodeDialog";
import DwDatePicker from "../../components/common/DwDatePicker";

function InputPage() {
  const [itemList, setItemList] = useState([]);
  const [confirm, setConfirm] = useState(false);
  const [dialog, setDialog] = useState(false);

  const [stockInfo, setStockInfo] = useState();

  //입력 정보
  const [item, setItem] = useState();
  const [stockName, setStockName] = useState("");
  const [document, setDocument] = useState("");
  const [stockSpec, setStockSpec] = useState({});
  const [count, setCount] = useState(1);
  const [inputDate, setInputDate] = useState("");

  const getItemList = async () => {
    const response = await ajax.get("/wms/item/list");

    const responseData = response.data;

    if (responseData.status === "OK") {
      setItemList([...responseData.itemList]);
    } else {
      alert("현재 서버 접속이 불안정 합니다. 다시 시도해주세요.");
    }
  };
  /** 품목 정보 가져오기 */
  const getItem = async (itemCode) => {
    const response = await ajax.get(`/wms/item/${itemCode}`);

    const responseData = response.data;

    if (responseData.status === "OK") {
      setItem(responseData.item);
      let tempSpec = {};
      if (responseData.item.specList) {
        for (const spec of responseData.item.specList) {
          tempSpec[spec] = "";
        }
        setStockSpec(tempSpec);
      }
    } else {
      alert("현재 서버 접속이 불안정 합니다. 다시 시도해주세요.");
    }
  };

  const processIntput = async () => {
    if (!item.itemCode || item.itemCode === "") {
      alert("품목을 선택해주세요.");
      return;
    }

    if (!stockName || stockName === "") {
      alert("재고명을 입력해주세요.");
      return;
    }

    const response = await ajax.post("/wms/stock/input", {
      itemCode: item.itemCode,
      itemName: item.name,
      inputDate,
      stockName,
      stockSpec,
      count,
    });

    const responseData = response.data;
    if (responseData.status !== "OK") {
      alert("현재 서버 접속이 불안정합니다. 다시 시도해주세요.");
    } else {
      if (responseData.stockInfo) {
        setStockInfo(responseData.stockInfo);
      }
    }
  };

  useEffect(() => {
    getItemList();
  }, []);

  return (
    <>
      <InputPageWrap>
        <div className="title-wrap">
          <TitleDiv>
            <i className="bi bi-box-arrow-in-down" />
            입고하기
          </TitleDiv>
        </div>
        <div className="content-wrap">
          <ItemWrap>
            <ItemSerialWrap>
              <DwSelect
                title="품목"
                titleIcon="bi bi-diagram-2"
                width="250px"
                onChange={async (e) => {
                  if (e.target.value === "default") {
                    setItem(null);
                  } else {
                    await getItem(e.target.value);
                  }
                }}
              >
                <option value="default">품목 선택</option>
                {itemList.map((item) => {
                  return (
                    <option key={item.itemCode} value={item.itemCode}>
                      {item.name}
                    </option>
                  );
                })}
              </DwSelect>
              <DwInput
                title="품번"
                disabled={true}
                value={item ? item?.itemCode : ""}
                height="23px"
              ></DwInput>
            </ItemSerialWrap>
            <StockNameDatePickerWrap>
              <DwInput
                title="재고명"
                width="250px"
                placeholder="ex) 6월 입고 i7-PC"
                value={stockName}
                onChange={(e) => {
                  setStockName(e.target.value);
                }}
                required
              />
              <DatePickerWrapper>
                <DatePickerLabel>입고일</DatePickerLabel>
                <DwDatePicker
                  size="small"
                  setSearchDate={setInputDate}
                  searchDate={inputDate}
                  showIcon
                  excludeFuture
                ></DwDatePicker>
              </DatePickerWrapper>
            </StockNameDatePickerWrap>
            <DocumentWrap>
              <DwInput
                title="관련문서"
                width="250px"
                placeholder="ex) PR240821002"
                value={document}
                onChange={(e) => {
                  setDocument(e.target.value);
                }}
              ></DwInput>
            </DocumentWrap>
          </ItemWrap>
          <SpecWrap>
            <SpecDiv>
              {item ? (
                item?.specList.map((el) => {
                  return (
                    <DwInput
                      title={el}
                      width="250px"
                      value={stockSpec[el] ?? ""}
                      onChange={(e) => {
                        let tempSpec = {};
                        tempSpec[el] = e.target.value;
                        setStockSpec({
                          ...stockSpec,
                          ...tempSpec,
                        });
                      }}
                    />
                  );
                })
              ) : (
                <span>품목을 선택해주세요.</span>
              )}
            </SpecDiv>
          </SpecWrap>
          <NumberWrap>
            <DwInput
              title="수량"
              type="number"
              width="70px"
              min={0}
              value={count}
              onChange={(e) => {
                setCount(e.target.value);
              }}
            />
          </NumberWrap>
          <BtnWrap>
            <DwButton
              height="30px"
              onClick={() => {
                setConfirm(true);
              }}
            >
              입고처리
            </DwButton>
          </BtnWrap>
        </div>
      </InputPageWrap>
      {confirm && (
        <ConfirmDialog
          dialog={confirm}
          setDialog={setConfirm}
          msg={{
            title: "입고 처리",
          }}
          onClick={async () => {
            setConfirm(false);
            await processIntput();
            setDialog(true);
          }}
        />
      )}
      {dialog && (
        <PrintBarcodeDialog
          dialog={dialog}
          setDialog={setDialog}
          stockInfo={stockInfo}
        />
      )}
    </>
  );
}
const DocumentWrap = styled.div`
  display: flex;
`;
const StockNameDatePickerWrap = styled.div`
  display: flex;
  gap: 25px;
  @media (max-width: 850px) {
    gap: 10px;
    flex-direction: column;

    .react-datepicker-popper {
      left: 48px !important;
    }
  }
`;
const DatePickerLabel = styled.div`
  font-size: 14px;
  margin-bottom: 2px;
  color: #777;
  font-weight: 400;
  letter-spacing: -0.09px;
  cursor: default;
  -webkit-transition: 0.5s;
  transition: 0.5s;
  text-align: left;
`;
const DatePickerWrapper = styled.div``;

const NumberWrap = styled.div`
  padding: 0 25px;
`;
const ItemSerialWrap = styled.div`
  display: flex;
  gap: 25px;
`;
const ItemWrap = styled.div`
  padding: 15px 30px;
  display: flex;
  flex-direction: column;
  gap: 15px;
`;
const SpecWrap = styled.div`
  padding: 0 25px;
`;
const SpecDiv = styled.div`
  display: flex;
  flex-direction: column;
  width: calc(100% - 50px);
  border: 1px solid #d3d3d3;
  border-radius: 5px;
  padding: 15px;
  gap: 15px;
  height: 260px;
  overflow-y: auto;

  & > span {
    font-size: 14px;
    color: #ccc;
  }
`;
const BtnWrap = styled.div`
  display: flex;
  height: 100px;
  justify-content: center;
  align-items: center;
`;

const TitleDiv = styled.div`
  display: flex;
  gap: 5px;
  font-size: 16px;
  font-weight: 600;
`;

const InputPageWrap = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100%;
  gap: 5px;
  padding: 15px;
`;

export default InputPage;
