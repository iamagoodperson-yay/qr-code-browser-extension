const darkModeCheckbox = document.getElementById("dark-mode-toggle");
const paddingDiv = document.getElementById("padding");
const paddingValue = document.getElementById("padding-value");
const mainColorDiv = document.getElementById("main-color");
const bgColorDiv = document.getElementById("bg-color");
const exampleQr = document.getElementById("example-qr");
const resetSettingsBtn = document.getElementById("reset-settings");

const html = document.documentElement;
const storage = browser.storage.local;

const url = "https://www.youtube.com/watch?v=dQw4w9WgXcQ";
var isDarkMode = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
var padding = 16;
var mainColor = "#000000";
var bgColor = "#ffffff";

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
  exampleQr.replaceChildren();

  new QRCode("example-qr", {
    text: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    width: 96,
    height: 96,
    colorDark: mainColorDiv.value,
    colorLight: bgColorDiv.value,
    correctLevel: QRCode.CorrectLevel.M,
  });
}

const load = async () => {
  const { darkMode } = await storage.get("darkMode");
  console.log("darkMode:", darkMode);
  isDarkMode = darkMode ?? isDarkMode;
  darkModeCheckbox.checked = isDarkMode;
  changeMode(isDarkMode);

  const { paddingNum } = await storage.get("paddingNum");
  padding = paddingNum ?? padding;
  paddingDiv.value = padding;
  paddingValue.textContent = `${padding}px`;
  exampleQr.style.padding = `${paddingNum*0.375}px`;

  const { mainColor: main } = await storage.get("mainColor");
  mainColor = main ?? mainColor;
  mainColorDiv.value = mainColor;

  const { bgColor: bg } = await storage.get("bgColor");
  bgColor = bg ?? bgColor;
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
  storage.set({ darkMode: isDarkMode });
  changeMode(isDarkMode);
});

paddingDiv.addEventListener("input", (event) => {
  const paddingNum = Number(event.target.value);
  storage.set({ paddingNum: paddingNum });
  paddingValue.textContent = `${paddingNum}px`;
  exampleQr.style.padding = `${paddingNum/2}px`;
});

mainColorDiv.addEventListener("input", (event) => {
  const color = event.target.value;
  storage.set({ mainColor: color });
  generateQR();
});

bgColorDiv.addEventListener("input", (event) => {
  const color = event.target.value;
  storage.set({ bgColor: color });
  generateQR();
  exampleQr.style.background = color;
});

resetSettingsBtn.addEventListener("click", async () => {
  isDarkMode = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  padding = 16;
  mainColor = "#000000";
  bgColor = "#ffffff";

  darkModeCheckbox.checked = isDarkMode;
  paddingDiv.value = padding;
  paddingValue.textContent = `${padding}px`;
  exampleQr.style.padding = `${padding*0.375}px`;
  mainColorDiv.value = mainColor;
  bgColorDiv.value = bgColor;
  exampleQr.style.background = bgColor;

  generateQR();

  await storage.set({
    darkMode: isDarkMode,
    paddingNum: padding,
    mainColor: mainColor,
    bgColor: bgColor
  });
});