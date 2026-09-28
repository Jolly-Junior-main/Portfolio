const fs = require("fs");
const path = require("path");
const QRCode = require(path.join(__dirname, "../node_modules/qrcode"));

async function generate() {
  const targetUrl = "https://bahreab-portfolio.pages.dev";
  const publicDir = path.join(__dirname, "../public");

  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  // 1. Generate standalone high-res SVG & PNG QR code
  const qrSvgString = await QRCode.toString(targetUrl, {
    type: "svg",
    errorCorrectionLevel: "H",
    margin: 2,
    color: {
      dark: "#0F172A",
      light: "#FFFFFF",
    },
  });

  fs.writeFileSync(path.join(publicDir, "portfolio-qr.svg"), qrSvgString);

  await QRCode.toFile(path.join(publicDir, "portfolio-qr.png"), targetUrl, {
    errorCorrectionLevel: "H",
    margin: 2,
    width: 1024,
    color: {
      dark: "#0F172A",
      light: "#FFFFFF",
    },
  });

  // Dark-theme standalone QR
  const qrSvgDark = await QRCode.toString(targetUrl, {
    type: "svg",
    errorCorrectionLevel: "H",
    margin: 2,
    color: {
      dark: "#38BDF8",
      light: "#00000000",
    },
  });
  fs.writeFileSync(path.join(publicDir, "portfolio-qr-cyan.svg"), qrSvgDark);

  // 2. Generate raw QR matrix data to build a custom bespoke styled SVG Card
  const qrData = QRCode.create(targetUrl, { errorCorrectionLevel: "H" });
  const modules = qrData.modules;
  const size = modules.size;
  const data = modules.data;

  // Build a stunning SVG presentation card
  const cardWidth = 800;
  const cardHeight = 1100;
  const qrBoxSize = 480;
  const qrBoxX = (cardWidth - qrBoxSize) / 2;
  const qrBoxY = 310;
  const cellSize = (qrBoxSize - 40) / size;

  let qrPaths = "";
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (data[r * size + c]) {
        // Skip modules in center to leave room for clean BF logo badge
        const centerMin = Math.floor(size / 2) - 3;
        const centerMax = Math.floor(size / 2) + 3;
        if (r >= centerMin && r <= centerMax && c >= centerMin && c <= centerMax) {
          continue;
        }

        const x = qrBoxX + 20 + c * cellSize;
        const y = qrBoxY + 20 + r * cellSize;
        const rRad = cellSize * 0.35;
        qrPaths += `    <rect x="${x.toFixed(2)}" y="${y.toFixed(2)}" width="${(cellSize * 0.92).toFixed(2)}" height="${(cellSize * 0.92).toFixed(2)}" rx="${rRad.toFixed(2)}" fill="url(#qrGrad)" />\n`;
      }
    }
  }

  const beautifulCardSvg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${cardWidth}" height="${cardHeight}" viewBox="0 0 ${cardWidth} ${cardHeight}" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <!-- Card Gradients & Filters -->
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#080C14" />
      <stop offset="50%" stop-color="#0F172A" />
      <stop offset="100%" stop-color="#050811" />
    </linearGradient>

    <linearGradient id="borderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.9" />
      <stop offset="35%" stop-color="#818CF8" stop-opacity="0.4" />
      <stop offset="70%" stop-color="#C084FC" stop-opacity="0.3" />
      <stop offset="100%" stop-color="#38BDF8" stop-opacity="0.8" />
    </linearGradient>

    <linearGradient id="qrCardGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.06" />
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.01" />
    </linearGradient>

    <linearGradient id="qrGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#38BDF8" />
      <stop offset="45%" stop-color="#60A5FA" />
      <stop offset="85%" stop-color="#A855F7" />
      <stop offset="100%" stop-color="#EC4899" />
    </linearGradient>

    <linearGradient id="textGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#FFFFFF" />
      <stop offset="100%" stop-color="#E2E8F0" />
    </linearGradient>

    <linearGradient id="accentGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#38BDF8" />
      <stop offset="50%" stop-color="#818CF8" />
      <stop offset="100%" stop-color="#C084FC" />
    </linearGradient>

    <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="60" result="blur" />
      <feComposite in="SourceGraphic" in2="blur" operator="over" />
    </filter>

    <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="24" result="blur" />
    </filter>
  </defs>

  <!-- Background Base -->
  <rect width="${cardWidth}" height="${cardHeight}" rx="48" fill="url(#bgGrad)" />

  <!-- Ambient Glow Orbs -->
  <circle cx="200" cy="180" r="180" fill="#38BDF8" fill-opacity="0.16" filter="url(#glow)" />
  <circle cx="660" cy="880" r="220" fill="#8B5CF6" fill-opacity="0.18" filter="url(#glow)" />
  <circle cx="400" cy="550" r="140" fill="#38BDF8" fill-opacity="0.08" filter="url(#softGlow)" />

  <!-- Decorative Grid Lines -->
  <g opacity="0.04" stroke="#FFFFFF" stroke-width="1">
    <line x1="100" y1="0" x2="100" y2="${cardHeight}" />
    <line x1="200" y1="0" x2="200" y2="${cardHeight}" />
    <line x1="300" y1="0" x2="300" y2="${cardHeight}" />
    <line x1="400" y1="0" x2="400" y2="${cardHeight}" />
    <line x1="500" y1="0" x2="500" y2="${cardHeight}" />
    <line x1="600" y1="0" x2="600" y2="${cardHeight}" />
    <line x1="700" y1="0" x2="700" y2="${cardHeight}" />
    <line x1="0" y1="150" x2="${cardWidth}" y2="150" />
    <line x1="0" y1="300" x2="${cardWidth}" y2="300" />
    <line x1="0" y1="450" x2="${cardWidth}" y2="450" />
    <line x1="0" y1="600" x2="${cardWidth}" y2="600" />
    <line x1="0" y1="750" x2="${cardWidth}" y2="750" />
    <line x1="0" y1="900" x2="${cardWidth}" y2="900" />
    <line x1="0" y1="1000" x2="${cardWidth}" y2="1000" />
  </g>

  <!-- Outer Glass Border -->
  <rect x="2" y="2" width="${cardWidth - 4}" height="${cardHeight - 4}" rx="46" stroke="url(#borderGrad)" stroke-width="2" fill="none" />

  <!-- Header Section -->
  <g id="Header">
    <!-- Status Pill -->
    <g transform="translate(285, 55)">
      <rect width="230" height="38" rx="19" fill="#1E293B" stroke="#334155" stroke-width="1" />
      <circle cx="24" cy="19" r="5" fill="#10B981" />
      <circle cx="24" cy="19" r="9" fill="#10B981" fill-opacity="0.3" />
      <text x="40" y="24" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="13.5" font-weight="700" fill="#94A3B8" letter-spacing="1.2">AVAILABLE FOR HIRE</text>
    </g>

    <!-- Name -->
    <text x="400" y="160" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="44" font-weight="800" fill="url(#textGrad)" text-anchor="middle" letter-spacing="-1">
      Bahreab Feleke
    </text>

    <!-- Role Subtitle -->
    <text x="400" y="204" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="20" font-weight="600" fill="url(#accentGrad)" text-anchor="middle" letter-spacing="0.2">
      Full-Stack Software Engineer &amp; Systems Developer
    </text>

    <!-- Mini tags -->
    <text x="400" y="244" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="15" font-weight="500" fill="#64748B" text-anchor="middle" letter-spacing="0.5">
      React • Node.js • TypeScript • Python • Cloud &amp; AI
    </text>
  </g>

  <!-- QR Code Glass Container -->
  <g id="QRContainer">
    <!-- Drop Shadow / Glow for QR box -->
    <rect x="${qrBoxX - 6}" y="${qrBoxY - 6}" width="${qrBoxSize + 12}" height="${qrBoxSize + 12}" rx="38" fill="#38BDF8" fill-opacity="0.12" filter="url(#softGlow)" />
    
    <!-- QR Card Background -->
    <rect x="${qrBoxX}" y="${qrBoxY}" width="${qrBoxSize}" height="${qrBoxSize}" rx="32" fill="#0A0F1D" stroke="#1E293B" stroke-width="2" />
    <rect x="${qrBoxX + 4}" y="${qrBoxY + 4}" width="${qrBoxSize - 8}" height="${qrBoxSize - 8}" rx="28" fill="url(#qrCardGrad)" stroke="url(#borderGrad)" stroke-width="1" stroke-opacity="0.4" />

    <!-- Corner Target Accents -->
    <path d="M ${qrBoxX + 16} ${qrBoxY + 36} L ${qrBoxX + 16} ${qrBoxY + 16} L ${qrBoxX + 36} ${qrBoxY + 16}" stroke="#38BDF8" stroke-width="3.5" stroke-linecap="round" fill="none" />
    <path d="M ${qrBoxX + qrBoxSize - 36} ${qrBoxY + 16} L ${qrBoxX + qrBoxSize - 16} ${qrBoxY + 16} L ${qrBoxX + qrBoxSize - 16} ${qrBoxY + 36}" stroke="#38BDF8" stroke-width="3.5" stroke-linecap="round" fill="none" />
    <path d="M ${qrBoxX + 16} ${qrBoxY + qrBoxSize - 36} L ${qrBoxX + 16} ${qrBoxY + qrBoxSize - 16} L ${qrBoxX + 36} ${qrBoxY + qrBoxSize - 16}" stroke="#818CF8" stroke-width="3.5" stroke-linecap="round" fill="none" />
    <path d="M ${qrBoxX + qrBoxSize - 36} ${qrBoxY + qrBoxSize - 16} L ${qrBoxX + qrBoxSize - 16} ${qrBoxY + qrBoxSize - 16} L ${qrBoxX + qrBoxSize - 16} ${qrBoxY + qrBoxSize - 36}" stroke="#C084FC" stroke-width="3.5" stroke-linecap="round" fill="none" />

    <!-- Actual QR Dots -->
${qrPaths}

    <!-- Center Logo Shield -->
    <g transform="translate(${cardWidth / 2 - 38}, ${qrBoxY + qrBoxSize / 2 - 38})">
      <rect width="76" height="76" rx="20" fill="#0A0F1D" stroke="#38BDF8" stroke-width="2.5" />
      <rect x="4" y="4" width="68" height="68" rx="16" fill="#0F172A" />
      <text x="38" y="48" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="28" font-weight="900" fill="url(#accentGrad)" text-anchor="middle">BF</text>
    </g>
  </g>

  <!-- Footer Section -->
  <g id="Footer">
    <!-- Scan Prompt -->
    <g transform="translate(230, 830)">
      <path d="M22 8H18L16 5H8L6 8H2C0.9 8 0 8.9 0 10V22C0 23.1 0.9 24 2 24H22C23.1 24 24 23.1 24 22V10C24 8.9 23.1 8 22 8ZM12 21C8.7 21 6 18.3 6 15C6 11.7 8.7 9 12 9C15.3 9 18 11.7 18 15C18 18.3 15.3 21 12 21ZM12 11C9.8 11 8 12.8 8 15C8 17.2 9.8 19 12 19C14.2 19 16 17.2 16 15C16 12.8 14.2 11 12 11Z" fill="#38BDF8" transform="translate(0, 3) scale(0.9)"/>
      <text x="32" y="24" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="20" font-weight="600" fill="#F8FAFC">
        Scan to view live portfolio &amp; projects
      </text>
    </g>

    <!-- URL Pill Badge -->
    <g transform="translate(180, 890)">
      <rect width="440" height="56" rx="28" fill="#131D31" stroke="#334155" stroke-width="1.5" />
      <text x="220" y="35" font-family="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace" font-size="18" font-weight="600" fill="#38BDF8" text-anchor="middle" letter-spacing="0.5">
        bahreab-portfolio.pages.dev
      </text>
    </g>

    <!-- Bottom Socials / Location / Phone Notice -->
    <text x="400" y="995" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="15" font-weight="600" fill="#94A3B8" text-anchor="middle" letter-spacing="0.3">
      +251 919 477 040 • Addis Ababa, Ethiopia • linkedin.com/in/bahreab-feleke
    </text>
  </g>
</svg>`;

  fs.writeFileSync(path.join(publicDir, "portfolio-qr-card.svg"), beautifulCardSvg);
  console.log("Successfully generated all QR assets in public/ folder!");
}

generate().catch(console.error);
