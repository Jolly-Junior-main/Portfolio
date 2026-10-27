const puppeteer = require("puppeteer");
const path = require("path");

const targets = [
  {
    name: "Belmo Living",
    url: "https://belmo-living.pages.dev/",
    output: path.join(__dirname, "../public/projects/belmo-living.png"),
    waitMs: 5000,
  },
  {
    name: "B2 Technologies",
    url: "https://b2-technologies.pages.dev/",
    output: path.join(__dirname, "../public/projects/b2-technologies.png"),
    waitMs: 5000,
  },
  {
    name: "Etege Hotel & Catering",
    url: "https://etege-hotel.pages.dev/",
    output: path.join(__dirname, "../public/projects/etege-hotel.png"),
    waitMs: 5000,
  },
  {
    name: "ALKAN College SIMS",
    url: "https://alkan-sims.bahreabfeleke.workers.dev/",
    output: path.join(__dirname, "../public/projects/alkan-college.png"),
    waitMs: 5000,
  },
];

async function captureAll() {
  console.log("Launching headless browser...");
  const browser = await puppeteer.launch({
    headless: "new",
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-gpu"],
  });

  for (const target of targets) {
    console.log(`\nCapturing: ${target.name} from ${target.url}...`);
    try {
      const page = await browser.newPage();
      await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
      await page.goto(target.url, {
        waitUntil: "domcontentloaded",
        timeout: 45000,
      });

      console.log(`Waiting ${target.waitMs}ms for assets & animations to settle...`);
      await new Promise((r) => setTimeout(r, target.waitMs));

      await page.screenshot({ path: target.output, type: "png" });
      console.log(`✅ Saved ${target.name} snapshot to: ${target.output}`);
      await page.close();
    } catch (err) {
      console.error(`❌ Failed capturing ${target.name}:`, err.message);
    }
  }

  await browser.close();
  console.log("\nAll snapshots complete!");
}

captureAll().catch((err) => {
  console.error("Fatal snapshot error:", err);
  process.exit(1);
});
