const darkModeCheckbox = document.getElementById("dark-mode-toggle");
const paddingDiv = document.getElementById("padding");
const paddingValue = document.getElementById("padding-value");
const mainColorDiv = document.getElementById("main-color");
const bgColorDiv = document.getElementById("bg-color");
const exampleQr = document.getElementById("example-qr");
const html = document.documentElement;

const url = "https://www.youtube.com/watch?v=dQw4w9WgXcQ";
var isDarkMode;

const changeMode = (isDark) => {
  if (isDark) {
    html.dataset.theme = "dark";
    html.style.setProperty('color-scheme', 'dark');
  } else {
    html.dataset.theme = "light";
    html.style.setProperty('color-scheme', 'light');
  }
}

const generateQR = async () => {
  for (const child of exampleQr.children) {
    child.remove();
  }

  qrCode = new QRCode("example-qr", {
    text: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    width: 96,
    height: 96,
    colorDark: mainColorDiv.value,
    colorLight: bgColorDiv.value,
    correctLevel: QRCode.CorrectLevel.M,
  });
}

const load = async () => {
  const { darkMode } = await browser.storage.local.get("darkMode");
  isDarkMode = darkMode;
  darkModeCheckbox.checked = isDarkMode;
  changeMode(isDarkMode);

  const { paddingNum } = await browser.storage.local.get("paddingNum");
  const padding = paddingNum ?? 16;
  paddingDiv.value = padding;
  paddingValue.textContent = `${padding}px`;
  exampleQr.style.padding = `${paddingNum/2}px`;

  const { mainColor: main } = await browser.storage.local.get("mainColor");
  mainColorDiv.value = main ?? "#000000";
  const { bgColor: bg } = await browser.storage.local.get("bgColor");
  const bgColor = bg ?? "#ffffff";
  bgColorDiv.value = bgColor;
  exampleQr.style.background = bgColor;
};

const init = async () => {
  await load();
  await generateQR();
};
init();

darkModeCheckbox.addEventListener("change", (event) => {
  isDarkMode = event.target.checked;
  browser.storage.local.set({ darkMode: isDarkMode });
  changeMode(isDarkMode);
});

paddingDiv.addEventListener("input", (event) => {
  const paddingNum = Number(event.target.value);
  browser.storage.local.set({ paddingNum: paddingNum });
  paddingValue.textContent = `${paddingNum}px`;
  exampleQr.style.padding = `${paddingNum/2}px`;
});

mainColorDiv.addEventListener("input", (event) => {
  const color = event.target.value;
  browser.storage.local.set({ mainColor: color });
  generateQR();
});

bgColorDiv.addEventListener("input", (event) => {
  const color = event.target.value;
  browser.storage.local.set({ bgColor: color });
  generateQR();
  exampleQr.style.background = color;
});