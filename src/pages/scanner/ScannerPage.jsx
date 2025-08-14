import styled from "@emotion/styled";
import { Html5Qrcode, Html5QrcodeScanner } from "html5-qrcode";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function ScannerPage() {
  const navigate = useNavigate();
  let html5QrcodeScanner = null;

  function onScanSuccess(decodedText, decodedResult) {
    console.log(`Code scanned = ${decodedText}`, decodedResult);
    navigate("/plakorwms/output", {
      state: {
        decodedText: decodedText,
        decodedResult: decodedResult,
      },
    });
    if (html5QrcodeScanner) {
      html5QrcodeScanner.clear();
    }
  }

  useEffect(() => {
    Html5Qrcode.getCameras()
      .then((cameras) => {
        if (cameras && cameras.length) {
          // onScanSuccess();
          html5QrcodeScanner = new Html5QrcodeScanner("qr-reader", {
            fps: 10,
            qrbox: 250,
          });
          html5QrcodeScanner.render(onScanSuccess);
        }
      })
      .catch((err) => {
        alert("카메라를 찾을 수 없습니다. 재고 리스트에서 출고 진행해주세요.");
        console.log(err);

        navigate("/plakorwms/stock-list");
      });
  }, []);

  return (
    <ScanerPageWrap>
      {/* <div id="qr-reader" style="width: 600px"></div> */}
      <div id="qr-reader"></div>
    </ScanerPageWrap>
  );
}

const ScanerPageWrap = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100%;
  gap: 5px;
`;

export default ScannerPage;
