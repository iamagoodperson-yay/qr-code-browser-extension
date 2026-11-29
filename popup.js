const qrCodeContainer = document.getElementById("qr-code");
const linkInput = document.getElementById("cur-link");
const copyButton = document.getElementById("copy-btn");
const downloadButton = document.getElementById("download-btn");
const html = document.documentElement;

var isDarkMode = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
var padding = 16;
var mainColor = "#000000";
var bgColor = "#ffffff";
var qrCode;

const load = async () => {
  const { darkMode } = await browser.storage.local.get("darkMode");
  isDarkMode = darkMode ?? isDarkMode;
  changeMode(isDarkMode);

  const { paddingNum } = await browser.storage.local.get("paddingNum");
  padding = paddingNum ?? padding;
  qrCodeContainer.style.padding = `${padding}px`;

  const { mainColor: main } = await browser.storage.local.get("mainColor");
  mainColor = main ?? mainColor;
  const { bgColor: bg } = await browser.storage.local.get("bgColor");
  bgColor = bg ?? bgColor;
}

const generateQR = async () => {
  const [tab] = await browser.tabs.query({
    active: true,
    lastFocusedWindow: true
  });
  linkInput.value = tab.url;
  qrCode = new QRCode("qr-code", {
    text: tab.url,
    width: 256,
    height: 256,
    colorDark: mainColor,
    colorLight: bgColor,
    correctLevel: QRCode.CorrectLevel.M,
  });
  qrCodeContainer.style.background = bgColor;
}

const init = async () => {
  await load();
  await generateQR();
}
init();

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
  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(ogCanvas, padding, padding);

  return canvas;
}

const saveInHistory = async () => {
  const entry = {
    time: Date.now(),
    url: linkInput.value,
    mainColor: mainColor,
    bgColor: bgColor,
    padding: padding
  }

  const { history = [] } = await browser.storage.local.get("history");
  history.unshift(entry);
  if (history.length > 25) {
    history.pop();
  }
  await browser.storage.local.set({ history });
}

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
    await saveInHistory();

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
    saveInHistory();
    const canvas = expandCanvas(ogCanvas);
    const link = document.createElement("a");
    link.href = canvas.toDataURL("image/png");
    link.download = "qr-code.png";
    link.click(); // holy moly is that a link click reference

    const originalText = downloadButton.textContent;
    downloadButton.textContent = "Saved!";
    setTimeout(() => {
      downloadButton.textContent = originalText;
    }, 2000);
  }
});