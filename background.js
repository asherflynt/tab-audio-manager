// In MV3, the service worker can be killed and restarted at any time,
// so we always read state from storage rather than a module-level variable.

async function isEnabled() {
  const { enabled } = await chrome.storage.local.get({ enabled: true });
  return enabled;
}

// Walk every window and mute/unmute according to which tab is active
async function applyMuting() {
  const windows = await chrome.windows.getAll({ populate: true });
  for (const win of windows) {
    for (const tab of win.tabs) {
      setMuted(tab.id, !tab.active, tab.mutedInfo.muted);
    }
  }
}

async function unmuteAll() {
  const tabs = await chrome.tabs.query({});
  for (const tab of tabs) {
    setMuted(tab.id, false, tab.mutedInfo.muted);
  }
}

// Avoid redundant update calls
function setMuted(tabId, shouldMute, currentlyMuted) {
  if (shouldMute !== currentlyMuted) {
    chrome.tabs.update(tabId, { muted: shouldMute });
  }
}

// Fires whenever the user switches to a different tab
chrome.tabs.onActivated.addListener(async ({ tabId, windowId }) => {
  if (!(await isEnabled())) return;
  const tabs = await chrome.tabs.query({ windowId });
  for (const tab of tabs) {
    setMuted(tab.id, tab.id !== tabId, tab.mutedInfo.muted);
  }
});

// Mute tabs opened in the background (e.g. "Open Link in New Tab")
chrome.tabs.onCreated.addListener(async (tab) => {
  if (!(await isEnabled())) return;
  if (!tab.active) {
    chrome.tabs.update(tab.id, { muted: true });
  }
});

// Messages from the popup
chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message.type === "toggle") {
    chrome.storage.local.set({ enabled: message.enabled }, () => {
      message.enabled ? applyMuting() : unmuteAll();
    });
  } else if (message.type === "getState") {
    // Return true to keep the message channel open for the async reply
    isEnabled().then((enabled) => sendResponse({ enabled }));
    return true;
  }
});

// Apply muting when the service worker first starts up
isEnabled().then((enabled) => { if (enabled) applyMuting(); });
