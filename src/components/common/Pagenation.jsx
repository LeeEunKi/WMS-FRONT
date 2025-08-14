import { useEffect, useState } from "react";
import styled from "@emotion/styled";

export default function Pagenation({ pageInfo, setPageInfo }) {
  const [pageArr, setPageArr] = useState([]);

  useEffect(() => {
    if (pageInfo.lastNum && pageInfo.startNum) {
      const len = Number(pageInfo.lastNum - pageInfo.startNum + 1);
      setPageArr(
        new Array(len).fill().map((num, index) => pageInfo.startNum + index)
      );
    } else if (pageInfo.lastNum === 0) {
      setPageArr(
        new Array(0).fill().map((num, index) => pageInfo.startNum + index)
      );
    }
  }, [pageInfo]);

  return (
    <Paging>
      <div className="paging gray-blue">
        <ul>
          {pageInfo.preMove && (
            <li
              className="prev"
              onClick={() => {
                setPageInfo({
                  ...pageInfo,
                  pageNo:
                    pageInfo.pageNo - pageInfo.pageBlock < 1
                      ? 1
                      : pageInfo.pageNo - pageInfo.pageBlock,
                });
              }}
            >
              〈
            </li>
          )}
          {pageArr.map((pageNum, index) => (
            <li
              key={index}
              className={pageNum === pageInfo.pageNo ? "active" : ""}
              onClick={() => {
                setPageInfo({ ...pageInfo, pageNo: pageNum });
              }}
            >
              {pageNum}
            </li>
          ))}

          {pageInfo.nxtMove && (
            <li
              className="next"
              onClick={() => {
                setPageInfo({
                  ...pageInfo,
                  pageNo:
                    Number(pageInfo.pageNo) + Number(pageInfo.pageBlock) >
                    pageInfo.totalPages
                      ? pageInfo.totalPages
                      : Number(pageInfo.pageNo) + Number(pageInfo.pageBlock),
                });
              }}
            >
              〉
            </li>
          )}
        </ul>
      </div>
    </Paging>
  );
}

const Paging = styled.div`
  height: 40px;

  ul {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 5px;
  }
  ul > li {
    display: flex;
    width: 25px;
    height: 25px;
    font-size: 14px;
    font-weight: bold;
    padding: 5px;
    justify-content: center;
    align-items: center;
  }

  .gray-blue > ul > li {
    margin: 0 3px;
    border-radius: 5px;
    background-color: #eef0f5;
    color: #666;
    cursor: pointer;
    transition: all 0.25s;
  }
  .gray-blue > ul > li:hover {
    background-color: #3263f6;
    color: #fff;
  }
  .gray-blue > ul > li.active {
    background-color: #3263f6;
    color: #fff;
  }
  .gray-blue > ul > li.prev {
    background-color: transparent;
  }
  .gray-blue > ul > li.next {
    background-color: transparent;
  }
  .gray-blue > ul > li.prev:hover {
    color: #333;
  }
  .gray-blue > ul > li.next:hover {
    color: #333;
  }
`;
