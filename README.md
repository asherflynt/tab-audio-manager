# Tab Audio Manager — Chrome Extension

Automatically mutes every tab except the one you're actively viewing. Switch tabs and the audio follows you instantly.

## Features

- 🔇 Background tabs are muted the moment you switch away
- 🔊 The active tab is always unmuted automatically
- 🆕 New tabs opened in the background (e.g. "Open Link in New Tab") are muted immediately
- 🔁 Works across multiple windows simultaneously
- 💾 Your on/off preference is saved across browser restarts
- 🔒 No data collected — everything runs entirely within your browser

## Installation

### From the Chrome Web Store
*(link coming soon)*

### Manual / Developer install
1. Clone or download this repository
2. Open Chrome and go to `chrome://extensions`
3. Enable **Developer mode** (toggle, top-right)
4. Click **Load unpacked** and select this folder

## Usage

Click the extension icon in your toolbar to toggle it on or off. When active, the popup shows:
> *Active — inactive tabs are muted*

## Permissions

| Permission | Why it's needed |
|---|---|
| `tabs` | Read and control the mute state of each tab |
| `storage` | Persist the enabled/disabled preference |

## How it works

A Manifest V3 service worker listens to `chrome.tabs.onActivated` and `chrome.tabs.onCreated`. When the active tab changes it mutes every other tab in that window and unmutes the newly active one.

## License

MIT
