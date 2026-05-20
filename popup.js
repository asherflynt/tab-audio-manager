const toggle = document.getElementById("toggle");
const status = document.getElementById("status");

function updateStatus(enabled) {
  status.textContent = enabled
    ? "Active — inactive tabs are muted"
    : "Disabled — all tabs unmuted";
}

// chrome.runtime.sendMessage requires a callback in MV3 (no Promise support in popup context)
chrome.runtime.sendMessage({ type: "getState" }, (response) => {
  toggle.checked = response.enabled;
  updateStatus(response.enabled);
});

toggle.addEventListener("change", () => {
  const enabled = toggle.checked;
  updateStatus(enabled);
  chrome.runtime.sendMessage({ type: "toggle", enabled });
});
