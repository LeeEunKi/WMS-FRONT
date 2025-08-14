import styled from "@emotion/styled";
import DwTable from "../../style/Table";
import Tooltip from "../../components/common/Tooltip";
import Pagenation from "../../components/common/Pagenation";
import DwSelect from "../../components/common/DwSelect";
import DwInput from "../../components/common/DwInput";
import DwButton from "../../components/common/DwButton";
import { useEffect, useState } from "react";
import ItemManageDialog from "../../components/dialog/ItemManageDialog";
import ConfirmDialog from "../../components/dialog/ConfirmDialog";
import ajax from "../../apis/ajax";
function StockMangementPage() {
  const [dialog, setDialog] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [itemList, setItemList] = useState([]);
  const [item, setItem] = useState();

  const getItemList = async () => {
    const response = await ajax.get("/wms/item/list");

    const responseData = response.data;

    if (responseData.status === "OK") {
      setItemList([...responseData.itemList]);
    } else {
      alert("현재 서버 접속이 불안정 합니다. 다시 시도해주세요.");
    }
  };

  const getItem = async (itemCode) => {
    const response = await ajax.get(`/wms/item/${itemCode}`);

    const responseData = response.data;

    if (responseData.status === "OK") {
      setItem(responseData.item);
    } else {
      alert("현재 서버 접속이 불안정 합니다. 다시 시도해주세요.");
    }
  };

  /**품목 삭제 api */
  const deleteItem = async (itemCode) => {
    const response = await ajax.post("/wms/item/delete", {
      itemCode,
    });
    const responseData = response.data;
    if (responseData.status === "OK") {
      getItemList();
    } else {
      alert("현재 서버 접속이 불안정합니다. 다시 시도해주세요.");
    }
  };

  // dialog가 켜지고 꺼질때 마다 랜더링
  useEffect(() => {
    getItemList();
  }, [dialog]);

  return (
    <>
      <StockMangementPageWrap>
        <div className="title-wrap">
          <TitleDiv>
            <i className="bi bi-gear" />
            품목 관리
          </TitleDiv>
        </div>
        <div className="content-wrap">
          <FilterWrap>
            <BtnWrap>
              <DwButton
                onClick={() => {
                  setItem(null);
                  setDialog(true);
                }}
              >
                품목 등록
              </DwButton>
              {/* <DwButton color="#EB7272">선택 삭제</DwButton> */}
            </BtnWrap>
          </FilterWrap>
          <TableWrap>
            <DwTable>
              <thead>
                <tr>
                  {/* <th className="center narrow">
                    <input type="checkbox"></input>
                  </th> */}
                  <th className="center narrow">등록일</th>
                  <th className="center narrow">품번</th>
                  <th className="center narrow">품목명</th>
                  <th className="center narrow">등록자</th>
                  <th className="center narrow"></th>
                </tr>
              </thead>
              <tbody>
                {itemList.map((item) => {
                  return (
                    <tr>
                      <td className="center">{item.regDate}</td>
                      <td className="center">{item.itemCode}</td>
                      <td className="center">{item.name}</td>
                      <td className="center">{item.regUser}</td>
                      <td className="center">
                        <BtnWrap>
                          <DwButton
                            color="#ccc"
                            onClick={async () => {
                              await getItem(item.itemCode);
                              setDialog("modify");
                            }}
                          >
                            수정
                          </DwButton>
                          <DwButton
                            color="#EB7272"
                            onClick={async () => {
                              setItem(item);
                              setConfirm(true);
                            }}
                          >
                            삭제
                          </DwButton>
                        </BtnWrap>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </DwTable>
            {/* <Pagenation></Pagenation> */}
          </TableWrap>
        </div>
      </StockMangementPageWrap>
      {dialog && (
        <ItemManageDialog
          open={dialog}
          setOpen={setDialog}
          selectedItem={item}
        />
      )}
      {confirm && (
        <ConfirmDialog
          dialog={confirm}
          setDialog={setConfirm}
          msg={{ title: "삭제" }}
          onClick={() => {
            item && deleteItem(item.itemCode);
          }}
        />
      )}
    </>
  );
}
const BtnWrap = styled.div`
  display: flex;
  gap: 10px;
  justify-content: center;
`;
const TableWrap = styled.div`
  height: calc(100% - 60px);
  padding: 0 15px;
  overflow-y: auto;
`;

const FilterWrap = styled.div`
  display: flex;
  height: 60px;
  justify-content: space-between;
  align-items: center;
  padding: 0 15px;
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

const StockMangementPageWrap = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100%;
  gap: 5px;
  padding: 15px;
`;

export default StockMangementPage;
