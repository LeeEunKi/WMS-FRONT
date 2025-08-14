import styled from "@emotion/styled";
import DwInput from "../../components/common/DwInput";
import DwButton from "../../components/common/DwButton";
import Dimmer from "../common/Dimmer";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import ajax from "../../apis/ajax";

export default function DetailDialog({ open, stock, setOpen }) {
  const [stockInfo, setStockInfo] = useState(stock);
  const [spec, setSpec] = useState(stock.spec);
  const navigate = useNavigate();

  const modifyStock = async () => {
    if (!stockInfo.name || stockInfo.name === "") {
      alert("재고명을 입력해주세요.");
      return;
    }

    const response = await ajax.post(`/wms/stock/modify`, {
      stockInfo: { ...stockInfo, spec: spec },
    });
    const responseData = response.data;

    if (responseData.status !== "OK") {
      alert("현재 서버 접속이 불안정합니다. 다시 시도해주세요.");
    }
    setOpen(false); // 다이얼로그 종료
  };

  // useEffect(() => {
  //   setStockInfo(stock);
  // }, []);

  return (
    <Dimmer confirm={open}>
      <DialogDiv>
        <DetailWrap>
          <ItemWrap>
            <ItemSerialWrap>
              <DwInput
                title="품목"
                disabled={true}
                value={stockInfo?.itemName}
                height="23px"
              />
              <DwInput
                title="재고코드"
                disabled={true}
                width="180px"
                value={stockInfo?.stockCode}
                height="23px"
              />
            </ItemSerialWrap>
            <DwInput
              title="재고명"
              width="250px"
              placeholder="ex) 6월 입고 i7-PC"
              value={stockInfo?.name}
              onChange={(e) => {
                setStockInfo({ ...stockInfo, name: e.target.value });
              }}
            />
            <DwInput
              title="관련문서"
              width="250px"
              placeholder="ex) PR240808004"
              value={stockInfo?.document}
              onChange={(e) => {
                setStockInfo({ ...stockInfo, document: e.target.value });
              }}
            />
          </ItemWrap>
          <SpecWrap>
            <SpecDiv>
              {spec &&
                Object.keys(spec).map((key) => {
                  return (
                    <DwInput
                      title={key}
                      width="250px"
                      value={spec[key]}
                      onChange={(e) => {
                        const _spec = {};
                        _spec[key] = e.target.value;

                        setSpec({
                          ...spec,
                          ..._spec,
                        });
                      }}
                    />
                  );
                })}
            </SpecDiv>
          </SpecWrap>
        </DetailWrap>
        <BtnWrap>
          <DwButton
            onClick={() => {
              modifyStock();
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
          <DwButton
            color={"#eb7272cd"}
            onClick={() => {
              navigate("/plakorwms/output", {
                state: {
                  decodedText: stock.stockCode,
                  decodedResult: stock.stockCode,
                },
              });
            }}
          >
            출고
          </DwButton>
        </BtnWrap>
      </DialogDiv>
    </Dimmer>
  );
}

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
const SpecWrap = styled.div`
  padding: 0 25px;
`;
const SpecDiv = styled.div`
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
