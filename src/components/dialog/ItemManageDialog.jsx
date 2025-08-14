import styled from "@emotion/styled";
import DwInput from "../../components/common/DwInput";
import { useEffect, useState } from "react";
import DwButton from "../../components/common/DwButton";
import Dimmer from "../common/Dimmer";
import ConfirmDialog from "./ConfirmDialog";
import ajax from "../../apis/ajax";

export default function ItemManageDialog({ open, setOpen, selectedItem }) {
  const [delConfirm, setDelConfirm] = useState(false);
  const [itemName, setItemName] = useState();
  const [specText, setSpecText] = useState();
  const [specList, setSpecList] = useState([]);
  const [error, setError] = useState();

  /**spec 추가 함수 */
  const addSpec = () => {
    if (!specText || specText === "") {
      setError("사양을 입력해주세요.");
      return;
    }
    if (specList.indexOf(specText) > -1) {
      setError("이미 추가된 사양입니다.");
      return;
    }

    setSpecList([...specList, specText]);
    setError("");
    setSpecText("");
  };
  /**spec 삭제 함수 */
  const removeSpec = (spec) => {
    specList.splice(specList.indexOf(spec), 1);
    setSpecList([...specList]);
  };

  /** 품목 등록 api */
  const registerItem = async () => {
    if (!itemName || itemName === "") {
      setError("품목명을 입력해주세요.");
      return;
    } else if (specList.length === 0) {
      setError("사양을 추가해주세요.");
      return;
    }
    const response = await ajax.post("/wms/item/register", {
      itemName,
      specList,
    });
    const responseData = response.data;

    if (responseData.status !== "OK") {
      alert("현재 서버 접속이 불안정합니다. 다시 시도해주세요.");
    }
    setOpen(null); // 다이얼로그 종료
  };
  /** 품목 수정 api */
  const modifyItem = async () => {
    if (selectedItem) {
      if (!itemName || itemName === "") {
        setError("품목명을 입력해주세요.");
        return;
      } else if (specList.length === 0) {
        setError("사양을 추가해주세요.");
        return;
      }
      const response = await ajax.post("/wms/item/modify", {
        itemName,
        specList,
        itemCode: selectedItem.itemCode,
      });
      const responseData = response.data;

      if (responseData.status !== "OK") {
        alert("현재 서버 접속이 불안정합니다. 다시 시도해주세요.");
      }
      setOpen(null); // 다이얼로그 종료
    }
  };

  useEffect(() => {
    if (selectedItem) {
      setItemName(selectedItem.name);
      setSpecList([...selectedItem.specList]);
    }
  }, [selectedItem]);

  return (
    <Dimmer confirm={open}>
      <DialogDiv>
        <DetailWrap>
          <ItemWrap>
            <ItemSerialWrap>
              <DwInput
                title="품목명"
                height="23px"
                value={itemName ?? ""}
                onChange={(e) => {
                  if (error) {
                    setError("");
                  }
                  setItemName(e.target.value);
                }}
                required
              />
            </ItemSerialWrap>
          </ItemWrap>
          <SpecWrap>
            <SpecInputWrap>
              <DwInput
                title="사양"
                height="23px"
                value={specText ?? ""}
                onChange={(e) => {
                  if (error) {
                    setError("");
                  }
                  setSpecText(e.target.value);
                }}
                onKeyUp={(e) => {
                  if (e.key === "Enter") {
                    addSpec();
                  }
                }}
              />
              <i
                className="bi bi-plus-circle"
                onClick={() => {
                  addSpec();
                }}
              ></i>
            </SpecInputWrap>
            <SpecDiv>
              {specList.length > 0
                ? specList.map((spec, index) => {
                    return (
                      <SpecEl key={index}>
                        <span>{spec}</span>
                        <i
                          className="bi bi-dash-circle"
                          onClick={() => {
                            removeSpec(spec);
                          }}
                        ></i>
                      </SpecEl>
                    );
                  })
                : "사양을 추가해주세요."}
            </SpecDiv>
          </SpecWrap>
          <ErrorWrap>{error ?? error}</ErrorWrap>
        </DetailWrap>
        <BtnWrap>
          <DwButton
            onClick={() => {
              open === "modify" ? modifyItem() : registerItem();
            }}
          >
            {open === "modify" ? "수정" : "등록"}
          </DwButton>
          <DwButton
            onClick={() => {
              setOpen(null);
            }}
          >
            취소
          </DwButton>
        </BtnWrap>
      </DialogDiv>
      {delConfirm && (
        <ConfirmDialog
          dialog={delConfirm}
          setDialog={setDelConfirm}
          msg={{ title: "삭제" }}
        />
      )}
    </Dimmer>
  );
}
const ErrorWrap = styled.div`
  display: flex;
  font-size: 14px;
  color: red;
  margin: 10px 25px;
  font-style: italic;
  height: 10px;
`;

const SpecInputWrap = styled.div`
  display: flex;
  i {
    padding: 10px;
    font-size: 15px;
    position: relative;
    top: 20px;
    left: 0px;
    cursor: pointer;
    height: 14px;
    width: 14px;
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
  width: 30vw;
  @media (max-width: 850px) {
    width: 90%;
  }
`;

const DetailWrap = styled.div`
  width: 100%;
`;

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
const SpecWrap = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 0 25px;
  i {
    cursor: pointer;
  }
`;
const SpecDiv = styled.div`
  display: flex;
  flex-direction: column;
  height: fit-content;
  border: 1px solid #d3d3d3;
  border-radius: 5px;
  padding: 15px;
  gap: 15px;
  max-height: 200px;
  overflow-y: auto;
  color: #ccc;
  font-size: 14px;
`;
const SpecEl = styled.div`
  display: flex;
  gap: 5px;

  span {
    border: 1px solid #ccc;
    border-radius: 5px;
    padding: 2px 10px;
    user-select: none;
    color: #1a1a1a;
  }
  i {
    font-size: 13px;
    position: relative;
    top: 5px;
    cursor: pointer;
    color: #1a1a1a;
  }
`;
const BtnWrap = styled.div`
  display: flex;
  height: 100px;
  justify-content: center;
  align-items: center;
  gap: 15px;
`;
