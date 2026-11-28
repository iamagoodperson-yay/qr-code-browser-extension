const qrCodeContainer = document.getElementById("qr-code");
const linkInput = document.getElementById("cur-link");

async function setCurrentLink() {
  const [tab] = await browser.tabs.query({
    active: true,
    lastFocusedWindow: true
  });
  linkInput.value = tab.url;
  generateQRCode(tab.url);
}

function generateQRCode(url) {
  
}

linkInput.addEventListener("input", (event) => {
  const newUrl = event.target.value;
  generateQRCode(newUrl);
});

setCurrentLink();