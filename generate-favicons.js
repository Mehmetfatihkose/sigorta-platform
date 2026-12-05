const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

// 1. Master Icon SVG (512x512)
const svgEmblem = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0E1E38" />
      <stop offset="50%" stop-color="#091322" />
      <stop offset="100%" stop-color="#040A14" />
    </linearGradient>
    <linearGradient id="cyanGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#38BDF8" />
      <stop offset="50%" stop-color="#00A3E0" />
      <stop offset="100%" stop-color="#0284C7" />
    </linearGradient>
    <linearGradient id="whiteGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#FFFFFF" />
      <stop offset="100%" stop-color="#F1F5F9" />
    </linearGradient>
  </defs>

  <!-- Background Squircle with subtle border -->
  <rect x="16" y="16" width="480" height="480" rx="108" fill="url(#bgGrad)" stroke="#1E293B" stroke-width="6" />
  <rect x="24" y="24" width="464" height="464" rx="100" fill="none" stroke="url(#cyanGrad)" stroke-width="2" stroke-opacity="0.45" />

  <!-- Concentric Rings (Cyan) -->
  <g stroke="url(#cyanGrad)" fill="none" stroke-width="20" stroke-linecap="round">
    <path d="M 256,58 A 148,148 0 1,0 392,136" />
    <path d="M 256,96 A 110,110 0 1,0 358,154" />
    <path d="M 256,134 A 72,72 0 1,0 324,172" />
    <path d="M 256,172 A 34,34 0 1,0 288,190" />
  </g>

  <!-- CMN Brand Vector Letters (Bold Crisp White) -->
  <g fill="url(#whiteGrad)">
    <!-- 'C' -->
    <path d="M 172,230 C 158,206 134,192 102,192 C 58,192 28,230 28,290 C 28,350 58,388 102,388 C 134,388 158,374 172,350 L 134,350 C 126,360 115,366 102,366 C 74,366 54,338 54,290 C 54,242 74,214 102,214 C 115,214 126,220 134,230 Z" />

    <!-- 'M' with downward facet -->
    <path d="M 186,196 L 222,196 L 256,310 L 290,196 L 326,196 L 326,384 L 298,384 L 298,254 L 268,360 L 244,360 L 214,254 L 214,384 L 186,384 Z" />
    <polygon points="256,396 238,348 274,348" fill="#38BDF8" />

    <!-- 'N' -->
    <path d="M 342,196 L 372,196 L 428,322 L 428,196 L 456,196 L 456,384 L 428,384 L 370,256 L 370,384 L 342,384 Z" />
  </g>

  <!-- Center Bottom Brand Shield Indicator -->
  <circle cx="256" cy="442" r="7" fill="#38BDF8" />
</svg>`;

// Simple ICO generator for multiple PNG buffers
function createIco(pngBuffers) {
  const count = pngBuffers.length;
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // Reserved
  header.writeUInt16LE(1, 2); // Type 1 = ICO
  header.writeUInt16LE(count, 4); // Number of images

  let offset = 6 + count * 16;
  const dirEntries = [];
  const imageBuffers = [];

  for (const { width, height, buffer } of pngBuffers) {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(width >= 256 ? 0 : width, 0);
    entry.writeUInt8(height >= 256 ? 0 : height, 1);
    entry.writeUInt8(0, 2); // Color palette
    entry.writeUInt8(0, 3); // Reserved
    entry.writeUInt16LE(1, 4); // Color planes
    entry.writeUInt16LE(32, 6); // Bits per pixel
    entry.writeUInt32LE(buffer.length, 8); // Image size in bytes
    entry.writeUInt32LE(offset, 12); // Offset of image data
    dirEntries.push(entry);
    imageBuffers.push(buffer);
    offset += buffer.length;
  }

  return Buffer.concat([header, ...dirEntries, ...imageBuffers]);
}

async function generate() {
  console.log("Generating favicons and brand icons...");
  const publicDir = path.join(__dirname, "public");
  const appDir = path.join(__dirname, "app");

  // Save SVG
  fs.writeFileSync(path.join(publicDir, "favicon.svg"), svgEmblem);
  console.log("✓ Saved public/favicon.svg");

  const svgBuffer = Buffer.from(svgEmblem);

  const sizes = [
    { name: "favicon-16x16.png", size: 16 },
    { name: "favicon-32x32.png", size: 32 },
    { name: "favicon-48x48.png", size: 48 }, // Important for Google Search Favicon
    { name: "favicon-96x96.png", size: 96 },
    { name: "apple-touch-icon.png", size: 180 },
    { name: "android-chrome-192x192.png", size: 192 },
    { name: "android-chrome-512x512.png", size: 512 },
  ];

  const pngBuffersForIco = [];

  for (const { name, size } of sizes) {
    const pngBuf = await sharp(svgBuffer)
      .resize(size, size)
      .png({ quality: 100 })
      .toBuffer();

    fs.writeFileSync(path.join(publicDir, name), pngBuf);
    console.log(`✓ Saved public/${name}`);

    if ([16, 32, 48].includes(size)) {
      pngBuffersForIco.push({ width: size, height: size, buffer: pngBuf });
    }
  }

  // Create ICO
  const icoBuffer = createIco(pngBuffersForIco);
  fs.writeFileSync(path.join(publicDir, "favicon.ico"), icoBuffer);
  fs.writeFileSync(path.join(appDir, "favicon.ico"), icoBuffer);
  console.log("✓ Saved public/favicon.ico & app/favicon.ico");

  // Save Next.js App Router metadata icons
  const icon512 = await sharp(svgBuffer).resize(512, 512).png().toBuffer();
  fs.writeFileSync(path.join(appDir, "icon.png"), icon512);
  const icon180 = await sharp(svgBuffer).resize(180, 180).png().toBuffer();
  fs.writeFileSync(path.join(appDir, "apple-icon.png"), icon180);
  console.log("✓ Saved app/icon.png & app/apple-icon.png");

  // Webmanifest
  const manifest = {
    name: "CMN Global Sigorta Aracılık Hizmetleri",
    short_name: "CMN Sigorta",
    description: "32 Akredite Sigorta Şirketi Karşılaştırmalı Sigorta Portalı",
    start_url: "/",
    display: "standalone",
    background_color: "#091322",
    theme_color: "#091322",
    icons: [
      {
        src: "/favicon-48x48.png",
        sizes: "48x48",
        type: "image/png",
      },
      {
        src: "/android-chrome-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/android-chrome-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };

  fs.writeFileSync(path.join(publicDir, "site.webmanifest"), JSON.stringify(manifest, null, 2));
  fs.writeFileSync(path.join(publicDir, "manifest.json"), JSON.stringify(manifest, null, 2));
  console.log("✓ Saved public/site.webmanifest & public/manifest.json");

  console.log("All favicons successfully generated!");
}

generate().catch(console.error);
