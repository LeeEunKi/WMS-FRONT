import styled from "@emotion/styled";
import DwInput from "../common/DwInput";
import DwButton from "../common/DwButton";
import Dimmer from "../common/Dimmer";
import DwSelect from "../common/DwSelect";
import { useState, useEffect } from "react";
import ajax from "../../apis/ajax";

export default function HistoryDetailDialog({ open, history, setOpen }) {
  const [group, setGroup] = useState([]);
  const [historyInfo, setHistoryInfo] = useState(history);
  const [selectedGroup, setSelectedGroup] = useState(
    history?.group ?? "default"
  );
  const [selectedTeam, setSelectedTeam] = useState(history?.team ?? "default");
  const [selectedUser, setSelectedUser] = useState([]);
  const [teamInfo, setTeamInfo] = useState({});
  const [userInfo, setUserInfo] = useState([]);

  const getUserInfo = async () => {
    const response = await ajax.post(`/api/getEmpInfo`);
    setUserInfo(response.data);

    const filtered = response.data.filter((user) => user.TEAM === history.team);
    setSelectedUser(filtered);
  };
  const getERPUserDB = async () => {
    const response = await ajax.post(`/api/getDivisionInfo`);
    const temp = response.data;
    let objArr = [];
    let teamObj = {};
    temp?.map((el) => {
      Object.keys(el).forEach((key) => {
        objArr.push(key);
        teamObj[key] = el[key];
      });
    });
    setGroup(objArr);
    setTeamInfo(teamObj);
  };

  const modifyHistory = async () => {
    if (historyInfo.group === "default") {
      alert("본부를 선택해주세요.");
      return;
    }

    if (historyInfo.group !== "기타") {
      if (historyInfo.team === "default") {
        alert("부서를 선택해주세요.");
        return;
      }
    }

    if (!historyInfo.receiver || historyInfo.receiver === "") {
      alert("수령인을 선택해주세요.");
      return;
    }

    const response = await ajax.post("/wms/history/modify", {
      historyInfo,
    });
    const responseData = response.data;

    if (responseData.status !== "OK") {
      alert("현재 서버 접속이 불안정합니다. 다시 시도해주세요.");
    }
    setOpen(false); // 다이얼로그 종료
  };

  useEffect(() => {
    getUserInfo();
    getERPUserDB();
  }, []);

  return (
    <Dimmer confirm={open}>
      <DialogDiv>
        <DetailWrap>
          <ItemWrap>
            <ItemSerialWrap>
              <DwInput
                title="품목"
                disabled={true}
                value={historyInfo?.itemName}
                height="23px"
              />
              <DwInput
                title="재고코드"
                disabled={true}
                width="180px"
                value={historyInfo?.stockCode}
                height="23px"
              />
            </ItemSerialWrap>
            <DwInput
              title="재고명"
              width="250px"
              placeholder="ex) 6월 입고 i7-PC"
              disabled={true}
              value={historyInfo?.stockName}
            />
            <DwInput
              title="관련문서"
              width="250px"
              value={historyInfo?.document ?? "-"}
              onChange={(e) => {
                setHistoryInfo({ ...historyInfo, document: e.target.value });
              }}
            />
          </ItemWrap>
          {history.stat === "output" ? (
            <ReceiverWrap>
              <LabelWrap>
                <i className="bi bi-person-lines-fill"></i>
                <label>수령자</label>
              </LabelWrap>
              <ReceiverDiv>
                <DwSelect
                  title="본부"
                  width="250px"
                  height="20px"
                  value={historyInfo?.group}
                  required
                  onChange={(e) => {
                    setSelectedGroup(e.target.value);
                    setHistoryInfo({ ...historyInfo, group: e.target.value });
                  }}
                >
                  <option value={"default"}>본부를 선택하세요.</option>
                  {group.length > 0
                    ? group?.map((g, index) => {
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
                  value={historyInfo?.team}
                  required={selectedGroup === "기타" ? false : true}
                  onChange={(e) => {
                    setSelectedTeam(e.target.value);
                    const filtered = userInfo.filter(
                      (user) => user.TEAM === e.target.value
                    );
                    setSelectedUser(filtered);
                    setHistoryInfo({ ...historyInfo, team: e.target.value });
                  }}
                >
                  <option value={"default"}>부서를 선택하세요.</option>
                  {selectedGroup !== "default" && teamInfo[selectedGroup]
                    ? teamInfo[selectedGroup]?.map((t, index) => {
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
                    value={historyInfo?.receiver}
                    onChange={(e) => {
                      setHistoryInfo({
                        ...historyInfo,
                        receiver: e.target.value,
                      });
                    }}
                    required
                  ></DwInput>
                ) : (
                  <DwSelect
                    title="이름"
                    width="250px"
                    height="20px"
                    value={historyInfo?.receiver}
                    onChange={(e) => {
                      setHistoryInfo({
                        ...historyInfo,
                        receiver: e.target.value,
                      });
                    }}
                    required
                  >
                    <option value={"default"}>이름을 선택하세요.</option>
                    {selectedTeam !== "default"
                      ? selectedUser?.map((u, index) => {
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
                    value={historyInfo?.reason}
                    onChange={(e) => {
                      setHistoryInfo({
                        ...historyInfo,
                        reason: e.target.value,
                      });
                    }}
                  />
                </div>
              </ReceiverDiv>
            </ReceiverWrap>
          ) : (
            ""
          )}
        </DetailWrap>
        <BtnWrap>
          <DwButton
            onClick={() => {
              modifyHistory();
            }}
          >
            수정
          </DwButton>
          <DwButton
            color={"#ccc"}
            onClick={() => {
              setOpen(false);
            }}
          >
            취소
          </DwButton>
        </BtnWrap>
      </DialogDiv>
    </Dimmer>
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

const DialogDiv = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 201;
  background-color: #fff;
  border-radius: 5px;
`;

const DetailWrap = styled.div``;

const ItemSerialWrap = styled.div`
  display: flex;
  gap: 50px;

  @media (max-width: 850px) {
    flex-direction: column;
    gap: 10px;
  }
`;
const ItemWrap = styled.div`
  padding: 15px 30px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`;
const ReceiverWrap = styled.div`
  padding: 0 25px;
`;
const ReceiverDiv = styled.div`
  display: flex;
  flex-direction: column;
  height: fit-content;
  border: 1px solid #d3d3d3;
  border-radius: 5px;
  padding: 15px;
  gap: 15px;
`;
const BtnWrap = styled.div`
  display: flex;
  height: 100px;
  justify-content: center;
  align-items: center;
  gap: 15px;
`;
