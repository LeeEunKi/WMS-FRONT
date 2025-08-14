import styled from "@emotion/styled";

export default function Footer() {
  return (
    <FooterDiv>
      <div>Copyright 2024 © Plakor.</div>
    </FooterDiv>
  );
}

const FooterDiv = styled.div`
  display: flex;
  height: 40px;
  width: 100%;
  background-color: #f7f7f7;
  align-items: center;
  justify-content: center;
`;
