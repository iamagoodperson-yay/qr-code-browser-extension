const qrCodeContainer = document.getElementById("qr-code");
const linkInput = document.getElementById("cur-link");
var qrCode;

async function setCurrentLink() {
  const [tab] = await browser.tabs.query({
    active: true,
    lastFocusedWindow: true
  });
  linkInput.value = tab.url;
  generateQRCode(tab.url);
}

function generateQRCode(url) {
  if (qrCode) {
    qrCode.makeCode(url);
  } else {
   qrCode = new QRCode("qr-code", {
      text: url,
      width: 256,
      height: 256,
      colorDark: "#000000",
      colorLight: "#ffffff",
      correctLevel: QRCode.CorrectLevel.H,
    });
  }
}

linkInput.addEventListener("input", (event) => {
  const newUrl = event.target.value;
  generateQRCode(newUrl);
});

setCurrentLink();