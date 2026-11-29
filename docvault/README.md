# Pixelorea — QR Code Studio

**Make it scannable.** A polished, mobile-friendly QR code creator built with React.

## What it does
- Create QR codes for websites, plain text, Wi-Fi, email, contact cards (vCard), and phone numbers.
- Customize foreground/background colors with presets or a color picker.
- Adjust output size and quiet-zone margin.
- Preview changes live and download a PNG.
- Copy the encoded content.
- Responsive layout for desktop and mobile.

## Privacy and storage
Pixelorea does not require registration, a backend, cloud sync, or document storage. QR generation happens in the browser. Your QR content is not sent to a Pixelorea server. The app does not save a history of your QR content.

## Tech
- React 18 (browser build)
- QRCode.js
- HTML, CSS, JavaScript
- Hosted as a static GitHub Pages project

The app loads its React and QR generation libraries from public CDNs, so an internet connection is required to load the app. Once loaded, QR generation runs locally in the browser.

## Run
Open `index.html` through a static web server or GitHub Pages. No build step or backend is required.

## Notes
Always scan-test a downloaded QR code before printing or publishing it. Avoid low-contrast color combinations and very long payloads.
