const darkModeCheckbox = document.getElementById("dark-mode-toggle");
const paddingDiv = document.getElementById("padding");
const paddingValue = document.getElementById("padding-value");
const html = document.documentElement;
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

const load = async () => {
  const { darkMode } = await browser.storage.local.get("darkMode");
  isDarkMode = darkMode;
  darkModeCheckbox.checked = isDarkMode;
  changeMode(isDarkMode);

  const { paddingNum } = await browser.storage.local.get("paddingNum");
  const padding = paddingNum ?? 16;
  paddingDiv.value = padding;
  paddingValue.textContent = `${padding}px`;
};
load();

darkModeCheckbox.addEventListener("change", (event) => {
  isDarkMode = event.target.checked;
  browser.storage.local.set({ darkMode: isDarkMode });
  changeMode(isDarkMode);
});

paddingDiv.addEventListener("input", (event) => {
  const paddingNum = Number(event.target.value);
  browser.storage.local.set({ paddingNum: paddingNum });
  paddingValue.textContent = `${paddingNum}px`;
});