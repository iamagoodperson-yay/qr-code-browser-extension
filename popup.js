const qrCodeContainer = document.getElementById("qr-code");
const linkInput = document.getElementById("cur-link");
const copyButton = document.getElementById("copy-btn");
const downloadButton = document.getElementById("download-btn");
const resetButton = document.getElementById("reset-btn");

const html = document.documentElement;
const storage = browser.storage.local;

var isDarkMode = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
var linkTxt = "";
var padding = 16;
var mainColor = "#000000";
var bgColor = "#ffffff";
var qrCode;

const load = async () => {
  const [tab] = await browser.tabs.query({
    active: true,
    lastFocusedWindow: true
  });
  const { openedFromContextMenu } = await storage.get("openedFromContextMenu");
  if (openedFromContextMenu) {
    await storage.set({ openedFromContextMenu: false });
    const { link } = await storage.get("link");
    linkTxt = link ?? linkTxt;
  } else {
    const { currTab } = await storage.get("currTab");
    if (currTab === tab.id) {
      const { link } = await storage.get("link");
      linkTxt = link ?? linkTxt;
    } else {
      linkTxt = tab.url;
      await storage.set({ currTab: tab.id, link: linkTxt });
    }
  }
  linkInput.value = linkTxt;

  const { darkMode } = await storage.get("darkMode");
  isDarkMode = darkMode ?? isDarkMode;
  changeMode(isDarkMode);

  const { paddingNum } = await storage.get("paddingNum");
  padding = paddingNum ?? padding;
  qrCodeContainer.style.padding = `${padding}px`;

  const { mainColor: main } = await storage.get("mainColor");
  mainColor = main ?? mainColor;
  const { bgColor: bg } = await storage.get("bgColor");
  bgColor = bg ?? bgColor;
}

const generateQR = async () => {
  qrCode = new QRCode("qr-code", {
    text: linkTxt,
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
    url: linkTxt,
    mainColor: mainColor,
    bgColor: bgColor,
    padding: padding
  }

  const { history = [] } = await storage.get("history");
  history.unshift(entry);
  if (history.length > 25) {
    history.pop();
  }
  await storage.set({ history });
}

linkInput.addEventListener("input", (event) => {
  linkTxt = event.target.value;
  storage.set({ link: linkTxt });
  qrCode.makeCode(linkTxt);
});

copyButton.addEventListener("click", async () => {
  const ogCanvas = qrCodeContainer.querySelector("canvas");
  if (ogCanvas) {
    saveInHistory();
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

resetButton.addEventListener("click", async () => {
  const [tab] = await browser.tabs.query({
    active: true,
    lastFocusedWindow: true
  });
  linkTxt = tab.url;
  storage.set({ link: linkTxt });
  linkInput.value = linkTxt;
  qrCode.makeCode(linkTxt);
});