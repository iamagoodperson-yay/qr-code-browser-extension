const qrCodeContainer = document.getElementById("qr-code");
const linkInput = document.getElementById("cur-link");
const copyButton = document.getElementById("copy-btn");
const downloadButton = document.getElementById("download-btn");
const html = document.documentElement;

var isDarkMode = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
var padding = 16;
var qrCode;

const changeMode = (isDark) => {
  if (isDark) {
    html.dataset.theme = "dark";
    html.style.setProperty('color-scheme', 'dark');
  } else {
    html.dataset.theme = "light";
    html.style.setProperty('color-scheme', 'light');
  }
}

const expandCanvas = (ogCanvas) => {
  const canvas = document.createElement("canvas");
  
  canvas.width = ogCanvas.width + padding * 2;
  canvas.height = ogCanvas.height + padding * 2;

  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "white";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(ogCanvas, padding, padding);

  return canvas;
}

const load = async () => {
  const { darkMode } = await browser.storage.local.get("darkMode");
  isDarkMode = darkMode;
  changeMode(isDarkMode);

  const { paddingNum } = await browser.storage.local.get("paddingNum");
  padding = paddingNum;
  qrCodeContainer.style.padding = `${padding}px`;
}
load();

const setCurrentLink = async () => {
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
      correctLevel: QRCode.CorrectLevel.M,
    });
}
setCurrentLink();

linkInput.addEventListener("input", (event) => {
  const newUrl = event.target.value;
  qrCode.makeCode(newUrl);
});

copyButton.addEventListener("click", async () => {
  const ogCanvas = qrCodeContainer.querySelector("canvas");
  if (ogCanvas) {
    const canvas = expandCanvas(ogCanvas);
    const blob = await new Promise((resolve) => 
      canvas.toBlob(resolve, "image/png")
    );
    await navigator.clipboard.write([
      new ClipboardItem({
        "image/png": blob
      })
    ]);

    const originalText = copyButton.textContent;
    copyButton.textContent = "Copied!";
    setTimeout(() => {
      copyButton.textContent = originalText;
    }, 2000);
  }
});

downloadButton.addEventListener("click", () => {
  const ogCanvas = qrCodeContainer.querySelector("canvas");
  if (ogCanvas) {
    const canvas = expandCanvas(ogCanvas);
    const link = document.createElement("a");
    link.href = canvas.toDataURL("image/png");
    link.download = "qr-code.png";
    link.click(); // holy moly is that a link click reference
  }
});