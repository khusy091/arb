setInterval(async () => {

  const data = await chrome.storage.local.get("running");

  if (data.running) {
    console.log("Automation Running...");
  }

}, 1000);