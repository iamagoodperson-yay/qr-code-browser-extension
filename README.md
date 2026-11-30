# QR Code Browser Extension
Made for Hackclub Terra (Week 6)

# Description
A browser extension for QR code generation

## Features
- QR code
  - Shows a QR code that has the link of the site that you are on
  - Edit the text that the QR code is generated from
  - Right-click any text or link to instantly generate a QR code for it as well
- Saving & History
  - Save the generated QR code by copying to your clipboard or downloading it to your hard drive
  - Look through your history and restore previously saved QR codes
- Settings
  - Dark mode and light mode
  - Padding around the displayed and saved QR codes
  - The main and background colour of the QR Code
  - There's also a reset to default button

# How to demo
## Test in chrome extension store
It costs $5 to be able to upload extensions so no.

## Test locally
1. Download this repository
2. cd to this directory and run `npm install` in terminal 
2. Go to [chrome://extensions](chrome://extensions)
3. Turn on developer mode in the top right hand corner
4. Click on load unpacked and select the file that this repo is in
5. Voila!

# Additional info
Made in vanilla html, js, css  
I really wanted to do this in flutter, barring that in nextjs, but the main feature of the extension (getting the current tab link and generating a qr code) would be harder on both platforms so me sad 😥