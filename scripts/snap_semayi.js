const puppeteer = require("puppeteer");
const path = require("path");

async function snap() {
  console.log("Launching headless browser...");
  const browser = await puppeteer.launch({
    headless: "new",
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-gpu"],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });

  console.log("Navigating to https://semayi-building-consulting.pages.dev/...");
  await page.goto("https://semayi-building-consulting.pages.dev/", {
    waitUntil: "networkidle2",
    timeout: 30000,
  });

  console.log("Waiting for fonts and animations to settle...");
  await new Promise((r) => setTimeout(r, 3000));

  const outputPath = path.join(__dirname, "../public/projects/semayi-live.png");
  await page.screenshot({ path: outputPath, type: "png" });

  console.log("Successfully saved snapshot to:", outputPath);
  await browser.close();
}

snap().catch((err) => {
  console.error("Error capturing snapshot:", err);
  process.exit(1);
});
