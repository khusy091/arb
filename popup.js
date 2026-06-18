document.getElementById("start").addEventListener("click", () => {
    chrome.storage.local.set({ running: true });
    alert("Automation Started");
});

document.getElementById("stop").addEventListener("click", () => {
    chrome.storage.local.set({ running: false });
    alert("Automation Stopped");
});