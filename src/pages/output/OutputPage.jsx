import styled from "@emotion/styled";
import DwInput from "../../components/common/DwInput";
import { useEffect, useState } from "react";
import DwButton from "../../components/common/DwButton";
import ConfirmDialog from "../../components/dialog/ConfirmDialog";
import ajax from "../../apis/ajax";
import { useLocation, useNavigate } from "react-router-dom";
import DwSelect from "../../components/common/DwSelect";
import DwDatePicker from "../../components/common/DwDatePicker";

function OutputPage() {
  const [stockInfo, setStockInfo] = useState({});
  const [confirm, setConfirm] = useState(false);
  const [count, setCount] = useState(1);
  const [receiver, setReceiver] = useState();
  const [reason, setReason] = useState();
  const [document, setDocument] = useState();
  const [team, setTeam] = useState();
  const [group, setGroup] = useState([]);
  const [selectedGroup, setSelectedGroup] = useState("default");
  const [selectedTeam, setSelectedTeam] = useState("default");
  const [selectedUser, setSelectedUser] = useState([]);
  const [teamInfo, setTeamInfo] = useState({});
  const [userInfo, setUserInfo] = useState([]);
  const [outputDate, setOutputDate] = useState("");

  const navigate = useNavigate();
  const location = useLocation();
  const stockCode = location.state.decodedText;

  const processOutput = async () => {
    if (selectedGroup === "default") {
      alert("본부를 선택해주세요.");
      return;
    }

    if (selectedGroup !== "기타") {
      if (selectedTeam === "default") {
        alert("부서를 선택해주세요.");
        return;
      }
    }

    if (!receiver || receiver === "") {
      alert("수령인을 선택해주세요.");
      return;
    }

    const response = await ajax.post(`/wms/stock/output`, {
      stockCode,
      count,
      receiver,
      team: selectedTeam,
      group: selectedGroup,
      outputDate: outputDate,
      reason,
      document,
    });

    const responseData = response.data;

    if (responseData.status === "OK") {
      navigate("/plakorwms/main");
    } else {
      alert("현재 서버 접속이 불안정합니다. 다시 시도해주세요.");
    }
  };

  const getStockByStockCode = async (stockCode) => {
    const response = await ajax.get(`/wms/stock/${stockCode}`);

    const responseData = response.data;

    if (responseData.status === "OK") {
      const stockInfo = responseData.stock;

      if (stockInfo) {
        setStockInfo(responseData.stock);
      } else {
        alert("존재하지 않는 재고코드입니다.");
        navigate("/plakorwms/main");
      }
    } else {
      alert("현재 서버 접속이 불안정합니다. 다시 시도해주세요.");
    }
  };

  const getUserInfo = async () => {
    const response = await ajax.post(`/api/getEmpInfo`);
    setUserInfo(response.data);
  };
  const getERPUserDB = async () => {
    const response = await ajax.post(`/api/getDivisionInfo`);
    console.log(response.data);
    const temp = response.data;
    let objArr = [];
    let teamObj = {};
    temp.map((el) => {
      Object.keys(el).forEach((key) => {
        objArr.push(key);
        teamObj[key] = el[key];
      });
    });
    setGroup(objArr);
    setTeamInfo(teamObj);
  };

  useEffect(() => {
    getStockByStockCode(stockCode);

    getUserInfo();
    getERPUserDB();
  }, []);

  return (
    <>
      <OutputPageWrap>
        <div className="title-wrap">
          <TitleDiv>
            <i className="bi-box-arrow-in-up" />
            출고하기
          </TitleDiv>
        </div>
        <div className="content-wrap">
          <DetailOutputInfoWrap>
            <DetailWrap>
              <LabelWrap>
                <i className="bi bi-box-seam"></i>
                <label>출고정보</label>
              </LabelWrap>
              <ItemWrap>
                <ItemSerialWrap>
                  <DwInput
                    title="품목"
                    width="250px"
                    value={stockInfo.itemName ?? ""}
                    disabled={true}
                  />
                  <DwInput
                    title="품번"
                    disabled={true}
                    value={stockInfo.itemCode ?? ""}
                    height="23px"
                  />
                </ItemSerialWrap>
                <StockNameDatePickerWrap>
                  <DwInput
                    title="재고명"
                    width="250px"
                    value={stockInfo.name ?? ""}
                    disabled={true}
                  />
                  <DatePickerWrapper>
                    <DatePickerLabel>출고일</DatePickerLabel>
                    <DwDatePicker
                      size="small"
                      setSearchDate={setOutputDate}
                      searchDate={outputDate}
                      showIcon
                      excludeFuture
                    />
                  </DatePickerWrapper>
                </StockNameDatePickerWrap>
              </ItemWrap>
              <SpecWrap>
                <SpecDiv>
                  {stockInfo.spec &&
                    Object.keys(stockInfo.spec).map((key) => {
                      return (
                        <DwInput
                          title={key}
                          width="225px"
                          disabled
                          value={stockInfo.spec[key]}
                        />
                      );
                    })}
                </SpecDiv>
              </SpecWrap>
            </DetailWrap>

            <OutputInfoWrap>
              <LabelWrap>
                <i className="bi bi-person-lines-fill"></i>
                <label>수령자</label>
              </LabelWrap>
              <ItemWrap>
                <DwSelect
                  title="본부"
                  width="250px"
                  height="20px"
                  value={selectedGroup}
                  required
                  onChange={(e) => {
                    setSelectedGroup(e.target.value);
                  }}
                >
                  <option value={"default"}>본부를 선택하세요.</option>
                  {group.length > 0
                    ? group.map((g, index) => {
                        return (
                          <option key={index} value={g}>
                            {g}
                          </option>
                        );
                      })
                    : ""}
                  <option value={"기타"}>기타</option>
                </DwSelect>
                <DwSelect
                  title="부서"
                  width="250px"
                  height="20px"
                  value={selectedTeam}
                  required={selectedGroup === "기타" ? false : true}
                  onChange={(e) => {
                    setSelectedTeam(e.target.value);
                    const filtered = userInfo.filter(
                      (user) => user.TEAM === e.target.value
                    );
                    setSelectedUser(filtered);
                  }}
                >
                  <option value={"default"}>부서를 선택하세요.</option>
                  {selectedGroup !== "default" && teamInfo[selectedGroup]
                    ? teamInfo[selectedGroup].map((t, index) => {
                        return (
                          <option key={index} value={t}>
                            {t}
                          </option>
                        );
                      })
                    : ""}
                </DwSelect>
                {selectedGroup === "기타" ? (
                  <DwInput
                    title="이름"
                    width="250px"
                    height="20px"
                    value={receiver}
                    onChange={(e) => {
                      setReceiver(e.target.value);
                    }}
                    required
                  ></DwInput>
                ) : (
                  <DwSelect
                    title="이름"
                    width="250px"
                    height="20px"
                    value={receiver}
                    onChange={(e) => {
                      setReceiver(e.target.value);
                    }}
                    required
                  >
                    <option value={"default"}>이름을 선택하세요.</option>
                    {selectedTeam !== "default"
                      ? selectedUser.map((u, index) => {
                          return (
                            <option key={index} value={u.NAME}>
                              {u.NAME}
                            </option>
                          );
                        })
                      : ""}
                  </DwSelect>
                )}
                <div className="reason-document-input-wrap">
                  <DwInput
                    title="사유"
                    width="250px"
                    height="20px"
                    value={reason}
                    onChange={(e) => {
                      setReason(e.target.value);
                    }}
                  />
                  <DwInput
                    title="관련 문서"
                    width="250px"
                    height="20px"
                    value={document}
                    onChange={(e) => {
                      setDocument(e.target.value);
                    }}
                  />
                </div>
                <div>
                  <DwInput
                    title="수량"
                    type="number"
                    width="70px"
                    min={1}
                    value={count}
                    onChange={(e) => {
                      setCount(e.target.value);
                    }}
                  />
                  <div className="current-count-label">
                    현재수량:
                    {Number(stockInfo.inputCnt) - Number(stockInfo.outputCnt)}
                  </div>
                </div>
              </ItemWrap>
            </OutputInfoWrap>
          </DetailOutputInfoWrap>
          <BtnWrap>
            <DwButton
              height="30px"
              onClick={() => {
                setConfirm(true);
              }}
            >
              출고처리
            </DwButton>
          </BtnWrap>
        </div>
      </OutputPageWrap>
      {confirm && (
        <ConfirmDialog
          dialog={confirm}
          setDialog={setConfirm}
          msg={{ title: "출고 처리" }}
          onClick={() => {
            if (stockInfo) {
              const currentCnt = stockInfo.inputCnt - stockInfo.outputCnt;
              if (currentCnt - Number(count) < 0) {
                alert(
                  `잔여 수량이 없으므로 출고하실 수 없습니다. 현 재고량 : ${currentCnt}`
                );
                return;
              }
              if (Number(count) <= 0) {
                alert(`출고 수량은 1이상이여야 합니다.`);
                return;
              }
              processOutput();
            }
          }}
        />
      )}
    </>
  );
}

const LabelWrap = styled.div`
  display: flex;
  gap: 5px;
  align-items: center;
  label {
    font-size: 14px;
  }
`;

const DetailOutputInfoWrap = styled.div`
  display: flex;
  flex-direction: column;
  height: calc(100% - 60px);
`;

const OutputInfoWrap = styled.div`
  height: 60%;
  padding: 20px;
  overflow-y: auto;
`;

const DetailWrap = styled.div`   
   display: flex;
    border-bottom: 1px solid #ecf3fa;
    padding: 20px;
    flex-direction: column;
    gap: 15px;
    height:40%;
    overflow-y: auto;
}`;

const ItemSerialWrap = styled.div`
  display: flex;
  gap: 50px;
`;
const ItemWrap = styled.div`
  padding: 15px 30px;
  display: flex;
  flex-direction: column;
  gap: 10px;

  .current-count-label {
    margin-top: 5px;
    font-size: 14px;
  }

  .reason-document-input-wrap {
    display: flex;
    gap: 10px;
  }
`;
const SpecWrap = styled.div`
  padding: 0 25px;
`;
const SpecDiv = styled.div`
  display: flex;
  flex-direction: column;
  height: fit-content;
  width: calc(100% - 50px);
  border: 1px solid #d3d3d3;
  border-radius: 5px;
  padding: 15px;
  gap: 15px;
`;
const BtnWrap = styled.div`
  display: flex;
  height: 60px;
  justify-content: center;
  align-items: center;
  align-items: flex-start;
`;

const TitleDiv = styled.div`
  display: flex;
  gap: 5px;
  font-size: 16px;
  font-weight: 600;
`;

const OutputPageWrap = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100%;
  gap: 5px;
  padding: 15px;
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
export default OutputPage;
