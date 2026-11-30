const imageInput = document.getElementById("qr-image");
const scanStatus = document.getElementById("scan-status");
const decodedText = document.getElementById("decoded-text");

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
}

const init = async () => {
  await load();
};
init();


imageInput.addEventListener("change", async (event) => {
   const file = event.target.files[0];
  if (!file) return;
  imageInput.value = "";
  decodedText.textContent = "";
  decodedText.hidden = true;
  scanStatus.hidden = false;

  if (file.type && !file.type.startsWith("image/")) {
    scanStatus.textContent = "Please choose an image file.";
    return;
  }

  scanStatus.textContent = "Reading image...";
  const imageUrl = URL.createObjectURL(file);

  try {
    const image = new Image();
    await new Promise((resolve, reject) => {
      image.onload = resolve;
      image.onerror = () => reject(new Error("The selected file could not be loaded as an image."));
      image.src = imageUrl;
    });

    const canvas = document.createElement("canvas");
    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;

    const context = canvas.getContext("2d", { willReadFrequently: true });
    if (!context) throw new Error("A canvas context could not be created.");

    context.drawImage(image, 0, 0);
    const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
    const code = jsQR(imageData.data, imageData.width, imageData.height);

    if (!code) {
      scanStatus.textContent = "No QR code found in this image.";
      return;
    }

    decodedText.textContent = code.data;
    decodedText.hidden = false;
    scanStatus.textContent = "";
    scanStatus.hidden = true;
  } catch (error) {
    console.error("Could not decode uploaded QR image:", error);
    scanStatus.textContent = "Could not read this image. Try another image.";
  } finally {
    URL.revokeObjectURL(imageUrl);
  }
});