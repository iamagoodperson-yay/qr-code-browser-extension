const qrCodeContainer = document.getElementById("qr-code");
const linkInput = document.getElementById("cur-link");
const html = document.documentElement;

var isDarkMode = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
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
      correctLevel: QRCode.CorrectLevel.H,
    });
}
setCurrentLink();

// bakamitai

const getDarkMode = async () => {
  const { darkMode } = await browser.storage.local.get("darkMode");
  isDarkMode = darkMode;
  changeMode(isDarkMode);
}
getDarkMode();

linkInput.addEventListener("input", (event) => {
  const newUrl = event.target.value;
  qrCode.makeCode(newUrl);
});