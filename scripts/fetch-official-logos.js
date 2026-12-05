const fs = require('fs');
const path = require('path');

// Direct high-res official transparent PNG / SVG URLs from Wikimedia Commons and official CDNs
const OFFICIAL_LOGOS = {
  'quick-sigorta': 'https://upload.wikimedia.org/wikipedia/tr/thumb/b/be/Quick_Sigorta_logo.png/512px-Quick_Sigorta_logo.png',
  'hepiyi-sigorta': 'https://upload.wikimedia.org/wikipedia/tr/thumb/c/ca/Hepiyi_Sigorta_logosu.png/512px-Hepiyi_Sigorta_logosu.png',
  'referans-sigorta': '',
  'koru-sigorta': 'https://upload.wikimedia.org/wikipedia/tr/thumb/1/1e/Koru_Sigorta_logosu.png/512px-Koru_Sigorta_logosu.png',
  'mapfre-sigorta': 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Mapfre_logo.svg/512px-Mapfre_logo.svg.png',
  'doga-sigorta': 'https://upload.wikimedia.org/wikipedia/tr/thumb/c/ce/Do%C4%9Fa_Sigorta_logosu.png/512px-Do%C4%9Fa_Sigorta_logosu.png',
};

async function fetchLogo(id, url) {
  try {
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
      }
    });
    if (res.ok) {
      const buffer = Buffer.from(await res.arrayBuffer());
      const dest = path.join(process.cwd(), 'public', 'companies', id + '.png');
      fs.writeFileSync(dest, buffer);
      console.log('SUCCESS:', id, buffer.length, 'bytes');
      return true;
    } else {
      console.log('FAIL (' + res.status + '):', id);
      return false;
    }
  } catch (err) {
    console.log('ERROR:', id, err.message);
    return false;
  }
}

async function main() {
  const dir = path.join(process.cwd(), 'public', 'companies');
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

  for (const [id, url] of Object.entries(OFFICIAL_LOGOS)) {
    await fetchLogo(id, url);
  }
}

main();
