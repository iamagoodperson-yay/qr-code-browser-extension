const darkModeCheckbox = document.getElementById("dark-mode-toggle");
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

const setDarkMode = async () => {
  const { darkMode } = await browser.storage.local.get("darkMode");
  isDarkMode = darkMode;
  darkModeCheckbox.checked = isDarkMode;
  changeMode(isDarkMode);
};
setDarkMode();

darkModeCheckbox.addEventListener("change", (event) => {
  isDarkMode = event.target.checked;
  browser.storage.local.set({ darkMode: isDarkMode });
  changeMode(isDarkMode);
});