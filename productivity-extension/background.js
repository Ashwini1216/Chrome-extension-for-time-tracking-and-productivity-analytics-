const PRODUCTIVE_SITES = [
  "github.com",
  "gitlab.com",
  "stackoverflow.com",
  "leetcode.com",
  "chatgpt.com",
  "perplexity.ai"
];

const UNPRODUCTIVE_SITES = [
  "youtube.com",
  "instagram.com",
  "facebook.com",
  "web.whatsapp.com"
];
let currentTab = null;
let startTime = null;

function saveTime(domain, duration) {
  const category = getCategory(domain);

  chrome.storage.local.get(
    ["timeData", "categoryData"],
    (result) => {
      const timeData = result.timeData || {};
      const categoryData = result.categoryData || {
        productive: 0,
        unproductive: 0,
        neutral: 0
      };

      timeData[domain] = (timeData[domain] || 0) + duration;
      categoryData[category] += duration;

      chrome.storage.local.set({ timeData, categoryData });
    }
  );
}


chrome.tabs.onActivated.addListener(async (activeInfo) => {
  const tab = await chrome.tabs.get(activeInfo.tabId);
  handleTabChange(tab.url);
});

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === "complete" && tab.active) {
    handleTabChange(tab.url);
  }
});

chrome.idle.onStateChanged.addListener((state) => {
  if (state !== "active" && currentTab && startTime) {
    saveTime(currentTab, Date.now() - startTime);
    currentTab = null;
    startTime = null;
  }
});

function handleTabChange(url) {
  if (!url || url.startsWith("chrome://")) return;

  const domain = new URL(url).hostname;
  const now = Date.now();

  if (currentTab && startTime) {
    saveTime(currentTab, now - startTime);
  }

  currentTab = domain;
  startTime = now;
}

function getCategory(domain) {
  if (PRODUCTIVE_SITES.some(site => domain.includes(site))) {
    return "productive";
  }
  if (UNPRODUCTIVE_SITES.some(site => domain.includes(site))) {
    return "unproductive";
  }
  return "neutral";
}
