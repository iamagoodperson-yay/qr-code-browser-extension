const historyContainer = document.getElementById("history-list");
const clearHistoryButton = document.getElementById("clear-history");
const html = document.documentElement;

var isDarkMode = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;

const changeMode = (isDark) => {
  if (isDark) {
    html.dataset.theme = "dark";
    html.style.setProperty('color-scheme', 'dark');
  } else {
    html.dataset.theme = "light";
    html.style.setProperty('color-scheme', 'light');
  }
}

const load = async () => {
  const { darkMode } = await browser.storage.local.get("darkMode");
  isDarkMode = darkMode;
  changeMode(isDarkMode);

  const { history: hist } = await browser.storage.local.get("history");
  const history = hist ?? [];
  for (const entry of history) {
    const historyEntry = document.createElement("div");
    historyEntry.classList.add("history-entry");
    const qrCodeContainer = document.createElement("div");
    qrCodeContainer.classList.add("qr-code-container");
    new QRCode(qrCodeContainer, {
      text: entry.url,
      width: 64,
      height: 64,
      colorDark: entry.mainColor,
      colorLight: entry.bgColor,
      correctLevel: QRCode.CorrectLevel.M,
    });
    const urlText = document.createElement("span");
    urlText.textContent = entry.url;
    historyEntry.appendChild(qrCodeContainer);
    historyEntry.appendChild(urlText);
    historyContainer.appendChild(historyEntry);
  }
}

const init = async () => {
  await load();
};
init();

clearHistoryButton.addEventListener("click", async () => {
  await browser.storage.local.set({ history: [] });
  while (historyContainer.firstChild) {
    historyContainer.firstChild.remove();
  }
});