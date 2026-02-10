document.addEventListener("DOMContentLoaded", () => {
  chrome.storage.local.get("categoryData", (data) => {
    if (!data.categoryData) return;

    document.getElementById("productive").textContent =
      Math.floor(data.categoryData.productive || 0);

    document.getElementById("neutral").textContent =
      Math.floor(data.categoryData.neutral || 0);

    document.getElementById("unproductive").textContent =
      Math.floor(data.categoryData.unproductive || 0);
  });

  document.getElementById("openDashboard").addEventListener("click", () => {
    chrome.tabs.create({
      url: chrome.runtime.getURL("dashboard.html")
    });
  });
});
