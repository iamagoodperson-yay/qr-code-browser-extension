browser.runtime.onInstalled.addListener(() => {
  browser.contextMenus.create({
    id: "generate-qr-select",
    title: "Generate QR code",
    contexts: ["selection"],
    image: "icons/icon-48.png"
  });
});

browser.runtime.onInstalled.addListener(() => {
  browser.contextMenus.create({
    id: "generate-qr-link",
    title: "Generate QR code",
    contexts: ["link"],
    image: "icons/icon-48.png"
  });
});

browser.contextMenus.onClicked.addListener(async (info, _) => {
  if (info.menuItemId === "generate-qr-select") {
    const selectedText = info.selectionText;
    await browser.storage.local.set({
      link: selectedText,
      openedFromContextMenu: true
    });
    await browser.windows.create({
      url: browser.runtime.getURL("popup.html"),
      type: "popup",
      width: 400,
      height: 600
    });
  } else if (info.menuItemId === "generate-qr-link") {
    const selectedText = info.linkUrl;
    await browser.storage.local.set({
      link: selectedText,
      openedFromContextMenu: true
    });
    await browser.windows.create({
      url: browser.runtime.getURL("popup.html"),
      type: "popup",
      width: 400,
      height: 600
    });
  }
});