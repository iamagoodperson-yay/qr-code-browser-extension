const darkModeCheckbox = document.getElementById("dark-mode-toggle");
const body = document.body;
var isDarkMode;

const changeMode = (isDark) => {
  if (isDark) {
    body.classList.add("dark-mode");
    document.documentElement.style.setProperty('color-scheme', 'dark');
  } else {
    body.classList.remove("dark-mode");
    document.documentElement.style.setProperty('color-scheme', 'light');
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