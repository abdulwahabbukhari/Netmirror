const fs = require('fs');
const path = require('path');

const OWNER = 'smartworldarafath';
const REPO = 'Netmirror';
const VISITOR_KEY = 'smartworldarafath-Netmirror';

const SCALLOP_PATH =
  'M24.6,5.0C24.2,5.5 23.8,5.9 23.4,6.4C23.1,6.9 22.7,7.3 22.5,7.8C22.2,8.3 22.0,8.7 21.8,9.2C21.7,9.8 21.6,10.3 21.5,10.9C21.4,11.4 21.4,12.0 21.4,12.6C21.3,13.2 21.3,13.9 21.2,14.5C21.1,15.1 20.9,15.7 20.7,16.3C20.4,16.8 20.1,17.3 19.7,17.8C19.3,18.2 18.9,18.6 18.4,18.9C17.8,19.2 17.2,19.4 16.7,19.6C16.1,19.8 15.4,19.9 14.8,20.0C14.2,20.2 13.6,20.3 13.1,20.4C12.5,20.5 12.0,20.7 11.5,20.9C11.0,21.1 10.6,21.4 10.2,21.7C9.7,22.0 9.3,22.4 8.9,22.9C8.5,23.3 8.1,23.7 7.6,24.2C7.2,24.6 6.7,25.0 6.2,25.4C5.7,25.8 5.2,26.1 4.7,26.3C4.1,26.5 3.5,26.6 2.9,26.7C2.3,26.7 1.7,26.6 1.1,26.4C0.6,26.3 -0.0,26.0 -0.6,25.8C-1.3,25.5 -1.8,25.2 -2.3,24.9C-2.8,24.6 -3.3,24.3 -3.8,24.1C-4.3,23.9 -4.8,23.7 -5.3,23.6C-5.8,23.5 -6.4,23.5 -6.9,23.5C-7.5,23.5 -8.0,23.5 -8.6,23.6C-9.2,23.6 -9.9,23.7 -10.5,23.8C-11.1,23.8 -11.7,23.8 -12.3,23.7C-12.9,23.6 -13.5,23.5 -14.1,23.2C-14.6,23.0 -15.1,22.6 -15.5,22.2C-15.9,21.8 -16.3,21.3 -16.6,20.8C-17.0,20.2 -17.2,19.6 -17.4,19.1C-17.7,18.5 -17.9,17.9 -18.1,17.4C-18.3,16.8 -18.5,16.3 -18.8,15.9C-19.1,15.4 -19.4,15.0 -19.8,14.6C-20.1,14.2 -20.5,13.8 -21.0,13.5C-21.5,13.1 -22.0,12.8 -22.5,12.5C-23.0,12.1 -23.5,11.8 -24.0,11.4C-24.4,11.0 -24.9,10.5 -25.3,10.1C-25.6,9.6 -25.9,9.0 -26.1,8.5C-26.3,7.9 -26.4,7.3 -26.4,6.7C-26.4,6.1 -26.3,5.5 -26.1,4.9C-26.0,4.3 -25.8,3.7 -25.6,3.1C-25.4,2.5 -25.2,2.0 -25.1,1.4C-24.9,0.9 -24.8,0.3 -24.7,-0.2C-24.7,-0.7 -24.7,-1.2 -24.7,-1.8C-24.8,-2.3 -24.9,-2.9 -25.1,-3.4C-25.2,-4.0 -25.4,-4.6 -25.6,-5.2C-25.7,-5.8 -25.9,-6.4 -26.0,-7.0C-26.0,-7.6 -26.0,-8.3 -25.9,-8.8C-25.8,-9.4 -25.7,-10.0 -25.4,-10.5C-25.1,-11.0 -24.7,-11.5 -24.3,-11.9C-23.9,-12.4 -23.4,-12.8 -22.9,-13.1C-22.4,-13.5 -21.8,-13.8 -21.3,-14.1C-20.8,-14.4 -20.3,-14.7 -19.8,-15.0C-19.4,-15.4 -19.0,-15.7 -18.6,-16.1C-18.3,-16.5 -18.0,-17.0 -17.7,-17.4C-17.4,-17.9 -17.2,-18.5 -17.0,-19.0C-16.7,-19.5 -16.5,-20.1 -16.2,-20.7C-15.9,-21.2 -15.6,-21.8 -15.2,-22.3C-14.8,-22.7 -14.4,-23.2 -13.9,-23.5C-13.4,-23.8 -12.9,-24.1 -12.3,-24.3C-11.7,-24.4 -11.1,-24.5 -10.5,-24.5C-9.9,-24.5 -9.2,-24.4 -8.6,-24.4C-8.0,-24.3 -7.4,-24.2 -6.8,-24.1C-6.3,-24.0 -5.8,-23.9 -5.3,-23.9C-4.6,-23.9 -4.1,-24.0 -3.6,-24.1C-3.1,-24.2 -2.5,-24.4 -2.0,-24.7C-1.5,-24.9 -1.0,-25.2 -0.4,-25.4C0.1,-25.7 0.7,-26.0 1.3,-26.2C1.9,-26.4 2.5,-26.6 3.1,-26.6C3.7,-26.7 4.3,-26.7 4.9,-26.6C5.4,-26.4 6.0,-26.2 6.5,-25.9C7.0,-25.6 7.5,-25.2 8.0,-24.8C8.4,-24.4 8.9,-23.9 9.3,-23.5C9.7,-23.0 10.1,-22.5 10.5,-22.1C10.9,-21.7 11.2,-21.3 11.7,-21.0C12.1,-20.7 12.6,-20.5 13.1,-20.2C13.6,-20.0 14.1,-19.9 14.7,-19.7C15.2,-19.6 15.9,-19.5 16.4,-19.3C17.0,-19.1 17.7,-18.9 18.2,-18.7C18.8,-18.4 19.3,-18.1 19.8,-17.8C20.2,-17.4 20.6,-16.9 21.0,-16.4C21.3,-15.9 21.5,-15.4 21.7,-14.8C21.8,-14.2 21.9,-13.6 21.9,-13.0C22.0,-12.3 22.0,-11.7 22.0,-11.1C22.0,-10.5 22.0,-9.9 22.1,-9.4C22.2,-8.8 22.3,-8.3 22.4,-7.8C22.6,-7.3 22.8,-6.8 23.1,-6.3C23.4,-5.9 23.7,-5.4 24.1,-4.9C24.4,-4.4 24.8,-3.9 25.2,-3.4C25.5,-2.9 25.8,-2.3 26.0,-1.7C26.3,-1.2 26.4,-0.6 26.5,0.0C26.5,0.6 26.5,1.2 26.3,1.8C26.2,2.3 25.9,2.9 25.5,3.4C25.3,4.0 24.9,4.5 24.6,5.0Z';

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function estimateTextWidth(text) {
  let w = 0;
  for (const ch of String(text)) {
    if ('ilI.,:|! '.includes(ch)) w += 4.3;
    else if ('fjrt()-/'.includes(ch)) w += 5.2;
    else if ('mwMW@'.includes(ch)) w += 11.0;
    else if (ch >= 'A' && ch <= 'Z') w += 8.6;
    else if (ch >= '0' && ch <= '9') w += 7.8;
    else w += 7.5;
  }
  return Math.ceil(w);
}

function buildLiquidGlassPillSvg(cfg, mode) {
  const isDark = mode === 'dark';
  const textW = estimateTextWidth(cfg.label);
  const width = Math.max(106, 49 + textW + 20);
  const pillW = width - 4;
  const borderW = (width - 5.2).toFixed(1);
  const rimEnd = width - 25;
  const shimmerEnd = width + 116;
  const uid = `${cfg.id}_${mode}`;

  const bgUrl = isDark ? `url(#glassBg_${uid})` : `url(#glassBgLight_${uid})`;
  const borderUrl = isDark ? `url(#glassBorder_${uid})` : `url(#glassBorderLight_${uid})`;
  const topSpecStartOpacity = isDark ? '0.22' : '0.68';
  const topSpecEndOpacity = isDark ? '0.16' : '0.03';
  const orbOpacity = isDark ? '0.42' : '0.28';
  const shimmerMidOpacity = isDark ? '0.18' : '0.42';
  const shadowOpacity = isDark ? '0.50' : '0.35';
  const scallopStroke = isDark ? 'rgba(255,255,255,0.48)' : 'rgba(255,255,255,0.75)';
  const textColor = isDark ? '#f8fafc' : '#0f172a';
  const font = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="50" viewBox="0 0 ${width} 50" role="img" aria-label="${escapeXml(cfg.label)}">
  <defs>
    <style>
      @keyframes lg-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      @keyframes lg-float { 0%, 100% { transform: translateY(0px) scale(1); } 50% { transform: translateY(-1px) scale(1.04); } }
      .scallop-spin { animation: lg-spin 6s linear infinite; animation-delay: -${cfg.spinDelay}s; transform-origin: 0px 0px; }
      .icon-bob { animation: lg-float 3.2s ease-in-out infinite; animation-delay: -${cfg.bobDelay}s; transform-origin: 0px 0px; }
    </style>

    <clipPath id="pillClip_${uid}">
      <rect x="2" y="2" width="${pillW}" height="46" rx="23" ry="23"/>
    </clipPath>

    <linearGradient id="scallopGrad_${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${cfg.c1}"/>
      <stop offset="100%" stop-color="${cfg.c2}"/>
    </linearGradient>

    <linearGradient id="glassBg_${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.14"/>
      <stop offset="45%" stop-color="#141826" stop-opacity="0.62"/>
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0.06"/>
    </linearGradient>
    <linearGradient id="glassBgLight_${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.86"/>
      <stop offset="55%" stop-color="#f1f5f9" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#e2e8f0" stop-opacity="0.62"/>
    </linearGradient>

    <linearGradient id="glassBorder_${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.48"/>
      <stop offset="45%" stop-color="${cfg.c1}" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0.18"/>
    </linearGradient>
    <linearGradient id="glassBorderLight_${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.98"/>
      <stop offset="50%" stop-color="${cfg.c1}" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#94a3b8" stop-opacity="0.32"/>
    </linearGradient>

    <linearGradient id="topSpec_${uid}" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="${topSpecStartOpacity}"/>
      <stop offset="52%" stop-color="#ffffff" stop-opacity="0.02"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="${topSpecEndOpacity}"/>
    </linearGradient>

    <radialGradient id="orbGlow_${uid}" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${cfg.c1}" stop-opacity="${orbOpacity}"/>
      <stop offset="100%" stop-color="${cfg.c2}" stop-opacity="0"/>
    </radialGradient>

    <linearGradient id="shimmerGrad_${uid}" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0"/>
      <stop offset="50%" stop-color="#ffffff" stop-opacity="${shimmerMidOpacity}"/>
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
    </linearGradient>

    <filter id="badgeGlow_${uid}" x="-35%" y="-35%" width="170%" height="170%">
      <feDropShadow dx="0" dy="2" stdDeviation="2.4" flood-color="${cfg.c1}" flood-opacity="${shadowOpacity}"/>
    </filter>
  </defs>

  <g clip-path="url(#pillClip_${uid})">
    <rect x="2" y="2" width="${pillW}" height="46" rx="23" fill="${bgUrl}"/>
    <circle cx="28" cy="25" r="34" fill="url(#orbGlow_${uid})"/>
    <rect x="2" y="2" width="${pillW}" height="46" rx="23" fill="url(#topSpec_${uid})"/>
    <g opacity="0.7">
      <polygon points="-40,0 10,0 -10,50 -60,50" fill="url(#shimmerGrad_${uid})">
        <animateTransform attributeName="transform" type="translate" values="-40 0; ${shimmerEnd} 0; ${shimmerEnd} 0" keyTimes="0; 0.22; 1" dur="7s" begin="${cfg.shimmerDelay}s" repeatCount="indefinite"/>
      </polygon>
    </g>
  </g>

  <rect x="2.6" y="2.6" width="${borderW}" height="44.8" rx="22.4" fill="none" stroke="${borderUrl}" stroke-width="1.2"/>
  <path d="M 25 3.5 H ${rimEnd}" stroke="rgba(255,255,255,0.52)" stroke-width="1" stroke-linecap="round" opacity="0.85"/>

  <g transform="translate(25, 25)">
    <g class="scallop-spin" filter="url(#badgeGlow_${uid})">
      <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="360 0 0" dur="6s" repeatCount="indefinite"/>
      <path d="${SCALLOP_PATH}" fill="url(#scallopGrad_${uid})" stroke="${scallopStroke}" stroke-width="1.2" transform="scale(0.62)"/>
    </g>
    <g class="icon-bob">
      <g transform="translate(-8, -8) scale(0.6666666666666666)">${cfg.icon}</g>
    </g>
  </g>

  <text x="49" y="29.5" font-family="${font}" font-size="13.5" font-weight="600" letter-spacing="-0.15" fill="${textColor}">${escapeXml(cfg.label)}</text>
</svg>
`;
}

async function fetchJson(url) {
  const headers = {
    'User-Agent': 'NetMirror-Badge-Updater',
    Accept: 'application/vnd.github+json',
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return res.json();
}

async function fetchLiveDownloads() {
  try {
    const releases = await fetchJson(`https://api.github.com/repos/${OWNER}/${REPO}/releases?per_page=100`);
    let total = 0;
    for (const rel of releases) {
      for (const asset of rel.assets || []) {
        total += Number(asset.download_count || 0);
      }
    }
    return total;
  } catch (err) {
    console.warn('Downloads fetch fallback:', err.message);
    return null;
  }
}

async function fetchLiveVisitors() {
  try {
    const res = await fetch(
      `https://komarev.com/ghpvc/?username=${encodeURIComponent(VISITOR_KEY)}&label=Total%20Visitors&color=blueviolet&style=flat-square`,
      { headers: { 'User-Agent': 'NetMirror-Badge-Updater' } }
    );
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const svg = await res.text();
    const matches = [...svg.matchAll(/<text[^>]*>([^<]+)<\/text>/gi)].map((m) => m[1].trim());
    const count = [...matches].reverse().find((val) => /^[\d,]+$/.test(val));
    return count || null;
  } catch (err) {
    console.warn('Visitors fetch fallback:', err.message);
    return null;
  }
}

function readExistingValue(filePath, fallback) {
  try {
    const svg = fs.readFileSync(filePath, 'utf8');
    const m = svg.match(/aria-label="[^":]+:\s*([^"]+)"/i);
    if (m && m[1]) return m[1].trim();
  } catch {}
  return fallback;
}

async function main() {
  const root = path.resolve(__dirname, '..');
  const darkDir = path.join(root, 'art', 'badges', 'dark');
  const lightDir = path.join(root, 'art', 'badges', 'light');
  fs.mkdirSync(darkDir, { recursive: true });
  fs.mkdirSync(lightDir, { recursive: true });

  const liveDownloads = await fetchLiveDownloads();
  const liveVisitors = await fetchLiveVisitors();

  const downloadsText =
    liveDownloads !== null
      ? liveDownloads.toLocaleString('en-US')
      : readExistingValue(path.join(darkDir, 'pill-downloads.svg'), '66');

  const visitorsText =
    liveVisitors !== null
      ? liveVisitors
      : readExistingValue(path.join(darkDir, 'pill-visitors.svg'), '4');

  const badges = [
    {
      id: 'platform',
      file: 'pill-platform.svg',
      label: 'Android',
      c1: '#3ddc84',
      c2: '#15803d',
      spinDelay: '0.40',
      bobDelay: '0.20',
      icon: '<path d="M17.6 9.48l1.84-3.18c.16-.31.04-.69-.26-.85-.29-.15-.65-.06-.83.22l-1.88 3.24a11.46 11.46 0 0 0-8.94 0L5.65 5.67c-.19-.29-.54-.38-.83-.22-.3.16-.42.54-.26.85L6.4 9.48C3.3 11.25 1.28 14.44 1 18h22c-.28-3.56-2.3-6.75-5.4-8.52zM7 15.25a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5zm10 0a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5z" fill="#FFFFFF"/>',
    },
    {
      id: 'version',
      file: 'pill-version.svg',
      label: 'v3.5.5 (Beta 2)',
      c1: '#3b82f6',
      c2: '#1d4ed8',
      spinDelay: '1.05',
      bobDelay: '0.65',
      icon: '<path d="M12 2l2.4 5.2 5.6.8-4 3.9.9 5.6L12 14.8 7.1 17.5l.9-5.6-4-3.9 5.6-.8L12 2zm0 16.5l5 2.5-1.2-3.5L12 15.8l-3.8 1.7L7 21l5-2.5z" fill="#FFFFFF"/>',
    },
    {
      id: 'sdk',
      file: 'pill-sdk.svg',
      label: 'Target SDK 35',
      c1: '#06b6d4',
      c2: '#0e7490',
      spinDelay: '1.75',
      bobDelay: '1.15',
      icon: '<path d="M12 2L2 7l10 5 10-5-10-5zm0 11.5L3.6 9.3 2 10.1l10 5 10-5-1.6-.8L12 13.5zm0 4.5l-8.4-4.2L2 14.6l10 5 10-5-1.6-.8L12 18z" fill="#FFFFFF"/>',
    },
    {
      id: 'adfree',
      file: 'pill-adfree.svg',
      label: 'Ad-Free',
      c1: '#10b981',
      c2: '#047857',
      spinDelay: '2.35',
      bobDelay: '1.50',
      icon: '<path d="M12 2L4 5.5v6c0 5.2 3.4 10 8 11.5 4.6-1.5 8-6.3 8-11.5v-6L12 2zm-1.2 13.4l-3.5-3.5 1.4-1.4 2.1 2.1 4.9-4.9 1.4 1.4-6.3 6.3z" fill="#FFFFFF"/>',
    },
    {
      id: 'display',
      file: 'pill-display.svg',
      label: '120Hz / VRR',
      c1: '#a855f7',
      c2: '#6b21a8',
      spinDelay: '2.95',
      bobDelay: '1.90',
      icon: '<path d="M13 2L4 14h7l-1 8 10-12h-7l0-8z" fill="#FFFFFF"/>',
    },
    {
      id: 'tablet',
      file: 'pill-tablet.svg',
      label: 'Tablet Optimized',
      c1: '#6366f1',
      c2: '#4338ca',
      spinDelay: '3.55',
      bobDelay: '2.25',
      icon: '<path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-1 14H6V7h12v10zm-6 2.25a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5z" fill="#FFFFFF"/>',
    },
    {
      id: 'downloads',
      file: 'pill-downloads.svg',
      label: `Downloads: ${downloadsText}`,
      c1: '#ef4444',
      c2: '#b91c1c',
      spinDelay: '4.15',
      bobDelay: '2.65',
      icon: '<path d="M12 3v10.2l3.6-3.6 1.4 1.4-6 6-6-6 1.4-1.4L10 13.2V3h2zm-7 15h14v3H5v-3z" fill="#FFFFFF"/>',
    },
    {
      id: 'visitors',
      file: 'pill-visitors.svg',
      label: `Total Visitors: ${visitorsText}`,
      c1: '#ec4899',
      c2: '#9d174d',
      spinDelay: '4.75',
      bobDelay: '3.05',
      icon: '<path d="M12 5C6.5 5 2 9 1 12c1 3 5.5 7 11 7s10-4 11-7c-1-3-5.5-7-11-7zm0 11a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm0-6.2a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4z" fill="#FFFFFF"/>',
    },
  ];

  badges.forEach((b, idx) => {
    b.shimmerDelay = (0.4 + idx * 0.65).toFixed(2);
    fs.writeFileSync(path.join(darkDir, b.file), buildLiquidGlassPillSvg(b, 'dark'));
    fs.writeFileSync(path.join(lightDir, b.file), buildLiquidGlassPillSvg(b, 'light'));
  });

  console.log('Generated Liquid Glass pills:', {
    count: badges.length * 2,
    downloads: downloadsText,
    visitors: visitorsText,
  });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
