const historyContainer = document.getElementById("history-list");
const clearHistoryButton = document.getElementById("clear-history");

const html = document.documentElement;
const storage = browser.storage.local;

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
  const { darkMode } = await storage.get("darkMode");
  isDarkMode = darkMode ?? isDarkMode;
  changeMode(isDarkMode);

  const { history: hist } = await storage.get("history");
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

    const btnContainer = document.createElement("div");
    qrCodeContainer.classList.add("btn-container");
    
    const setCurrBtn = document.createElement("button");
    setCurrBtn.textContent = "↩️";
    setCurrBtn.addEventListener("click", async () => {
      await storage.set({
        link: entry.url,
        mainColor: entry.mainColor,
        bgColor: entry.bgColor,
        paddingNum: entry.padding
      });
      window.history.back();
    });

    const delBtn = document.createElement("button");
    delBtn.textContent = "🗑️";
    delBtn.addEventListener("click", async () => {
      const { history: hist } = await storage.get("history");
      const history = hist ?? [];
      const updatedHistory = history.filter((e) => e.time !== entry.time);
      await storage.set({ history: updatedHistory });
      historyEntry.remove();
    });

    historyEntry.appendChild(qrCodeContainer);
    historyEntry.appendChild(urlText);
    btnContainer.appendChild(setCurrBtn);
    btnContainer.appendChild(delBtn);
    historyEntry.appendChild(btnContainer);
    historyContainer.appendChild(historyEntry);
  }
}

const init = async () => {
  await load();
};
init();

clearHistoryButton.addEventListener("click", async () => {
  await storage.set({ history: [] });
  historyContainer.replaceChildren();
});