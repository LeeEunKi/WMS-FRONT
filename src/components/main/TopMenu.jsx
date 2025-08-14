import styled from "@emotion/styled";
import { redirect, useNavigate } from "react-router-dom";
import ajax from "../../apis/ajax";
import { useEffect, useState } from "react";
import ConfirmDialog from "../dialog/ConfirmDialog";

export default function TopMenu({ active }) {
  const [user, setUser] = useState();
  const [confirm, setConfirm] = useState(false);
  const userParam = new URLSearchParams(window.location.search).get("user");

  const menuList = [
    { page: "stock-list", label: "재고 리스트", icon: "bi-list-task" },
    { page: "stock-history", label: "입출고 이력", icon: "bi-clock-history" },
    { page: "stock-management", label: "품목 관리", icon: "bi-gear" },
  ];

  const navigate = useNavigate();

  useEffect(() => {
    // const user = JSON.parse(sessionStorage.getItem("user"));
    if (userParam) {
      const u = JSON.parse(userParam);
      setUser(u);
    }
  }, []);

  return (
    <>
      <MenuBarDiv>
        <LogoMenuWrap>
          <DwLogo
            onClick={() => {
              navigate("/plakorwms/main");
            }}
          />
          <MenuWrap>
            {menuList &&
              menuList.map((menu) => {
                return (
                  <div
                    key={menu.page}
                    className={`side-icon-title-wrap ${
                      active === menu.page ? "active" : ""
                    }`}
                    onClick={() => {
                      navigate(`/plakorwms/${menu.page}`);
                    }}
                  >
                    <i className={`bi ${menu.icon}`}></i>
                    <div
                      className={`side-title  ${
                        active === menu.page ? "active" : ""
                      }`}
                    >
                      {menu.label}
                    </div>
                  </div>
                );
              })}
          </MenuWrap>
        </LogoMenuWrap>
        <ResultHomeWrap>
          <LoginInfoWrap>
            {user?.team} {user?.name}
          </LoginInfoWrap>
          <HomeWrap>
            <i
              className="bi bi-house"
              onClick={() => {
                navigate(`/plakorwms/main`);
              }}
            ></i>
            <i
              className="bi bi-box-arrow-right"
              onClick={() => {
                setConfirm(true);
              }}
            ></i>
          </HomeWrap>
        </ResultHomeWrap>
      </MenuBarDiv>
      {confirm && (
        <ConfirmDialog
          dialog={confirm}
          setDialog={setConfirm}
          msg={{ title: "로그아웃" }}
          onClick={async () => {
            const res = await ajax.get("/auth/logout");
            if (res.data.status === "OK") {
              window.location.replace("/");
            }
          }}
        />
      )}
    </>
  );
}
const ResultHomeWrap = styled.div`
  display: flex;
  gap: 50px;
  align-items: center;
`;

const LogoMenuWrap = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
`;

const DwLogo = styled.div`
  @media (max-width: 850px) {
    display: none;
  }

  width: 250px;
  height: 40px;
  background-image: url(./images/logo-white.png);
  background-repeat: no-repeat;
  background-position: 0% 50%;
  background-size: contain;
  border-radius: 25px;
  cursor: pointer;
`;

// TopBar
const MenuBarDiv = styled.div`
  display: flex;
  width: calc(100% - 60px);
  height: 40px;
  background-color: #07182e;
  padding: 15px 30px;
  justify-content: space-between;
  align-items: center;

  .side-icon-title-wrap {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    color: #fff;

    font-size: 15px;

    @media (max-width: 850px) {
      font-size: 14px;
    }

    &.active {
      & > i {
        color: #747bff;
      }
      & > div {
        color: #747bff;
      }
    }
  }

  .side-icon-title-wrap:hover {
    & > div {
      color: rgb(255 255 255);
      font-weight: 600;
      text-shadow: 0px 1px 10px #fff;
    }
  }

  .side-sub {
    margin-left: 10px;
  }
  .side-title {
    margin-left: 5px;
    padding: 5px;
    font-weight: 400;
    cursor: pointer;
    transition: all 0.25s;
    color: #fff;
    &.active {
      a {
        color: #535bf2;
      }
    }
  }

  .side-sub > li > a {
    font-weight: 400;
    cursor: pointer;
    transition: all 0.25s;
    color: #999;
    display: block;
  }
  .side-sub > li:hover > a {
    color: rgb(255 255 255);
    font-weight: 600;
    text-shadow: 0px 1px 10px #fff;
  }
  .side-sub > li.active > a {
    color: #fff;
  }
`;
const MenuWrap = styled.div`
  display: flex;
  font-weight: 600;
  gap: 15px;
  &::-webkit-scrollbar {
    width: 3px;
  }
  &::-webkit-scrollbar-track {
    width: 3px;
    background-color: #07182e;
  }
  &::-webkit-scrollbar-thumb {
    width: 2px;
    background-color: #4d79fb24;
    border-radius: 2px;
  }
  ul > li {
    margin-bottom: 10px;
  }

  @media (max-width: 850px) {
    i {
      display: none;
    }
  }
`;
const LoginInfoWrap = styled.div`
  color: #fff;
  font-size: 14px;

  @media (max-width: 850px) {
    display: none;
  }
`;

// 처음으로 버튼
const HomeWrap = styled.div`
  cursor: pointer;
  height: 25px;
  color: #fff;
  display: flex;
  gap: 10px;
  i {
    &:hover {
      color: rgb(255 255 255);
      font-weight: 600;
      text-shadow: 0px 1px 10px #fff;
    }
  }
`;
