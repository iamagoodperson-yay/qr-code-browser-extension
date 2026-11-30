browser.runtime.onInstalled.addListener(() => {
  browser.contextMenus.create({
    id: "generate-qr",
    title: "Generate QR code",
    contexts: ["selection"]
  });
});

browser.contextMenus.onClicked.addListener(async (info, _) => {
  if (info.menuItemId === "generate-qr") {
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
  }
});