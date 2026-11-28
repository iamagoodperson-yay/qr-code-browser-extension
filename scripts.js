const qrCodeContainer = document.getElementById("qr-code");
const linkInput = document.getElementById("cur-link");
var qrCode;

async function setCurrentLink() {
  const [tab] = await browser.tabs.query({
    active: true,
    lastFocusedWindow: true
  });
  linkInput.value = tab.url;
  qrCode = new QRCode("qr-code", {
      text: tab.url,
      width: 256,
      height: 256,
      colorDark: "#000000",
      colorLight: "#ffffff",
      correctLevel: QRCode.CorrectLevel.H,
    });
}
setCurrentLink();

linkInput.addEventListener("input", (event) => {
  const newUrl = event.target.value;
  qrCode.makeCode(newUrl);
});