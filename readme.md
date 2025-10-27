# Tab Title Fetcher

A simple Chrome extension that fetches the title of the current browser tab and copies it to the clipboard with a button-click.

---

## Features

- Get the current active tab’s title.
- Display the title in the popup UI.
- Automatically copy the title to the clipboard for easy paste.
- Clean UI with dark theme and rounded message-box style.

---

## Project Structure

/TitlePicker/
manifest.json
popup.html
popup.css
popup.js
/images/
icon48.png
icon64.png
icon128.png

**Key files**:

- `manifest.json` — your extension metadata and permissions
- `popup.html` — the HTML for the popup UI
- `popup.css` — styling for the popup
- `popup.js` — logic: query tab title + display + clipboard copy

## Installation & Usage

1. Download or clone the project to your local machine.
2. Open Chrome and navigate to `chrome://extensions`.
3. Enable **Developer mode** in the top-right.
4. Click **“Load unpacked”**, then select your extension folder.
5. Pin the extension icon to your toolbar if needed.
6. Click the extension: the popup appears.
7. Click **“Get current tab title”** button → it fetches and shows the title, and copies it to clipboard.

---

## Technical Details

- Uses `chrome.tabs.query({ active: true, currentWindow: true })` to get the current tab.
- Uses `navigator.clipboard.writeText(...)` to copy the title.
- Manifest version: 3.
- Permissions: `"tabs"`, `"activeTab"`, `"scripting"`.
- UI is styled in `popup.css` to appear as a “message box” style with dark theme.

---

## Author

**Priyanka Kumari**  
B.Tech – Computer Science & Engineering, NIT Mizoram

---

Thank you for checking out this project! 🎉
