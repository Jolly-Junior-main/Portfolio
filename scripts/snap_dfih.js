const puppeteer = require("puppeteer");
const path = require("path");
const fs = require("fs");

async function snap() {
  console.log("Launching headless browser...");
  const browser = await puppeteer.launch({
    headless: "new",
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-gpu"],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 800, deviceScaleFactor: 2 });

  console.log("Navigating to https://dfih-frontend.pages.dev/...");
  await page.goto("https://dfih-frontend.pages.dev/", {
    waitUntil: "domcontentloaded",
    timeout: 30000,
  });

  // Wait 4 seconds for images, video frames, and glassmorphism styling to render
  console.log("Waiting for page assets and fonts to render...");
  await new Promise((r) => setTimeout(r, 4000));

  const outputPath = path.join(__dirname, "../public/projects/dfih.png");
  await page.screenshot({ path: outputPath, type: "png" });

  console.log("Successfully saved snapshot to:", outputPath);
  await browser.close();
}

snap().catch((err) => {
  console.error("Error capturing snapshot:", err);
  process.exit(1);
});
