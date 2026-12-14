/**
 * Scalable GitHub Profile SVG & README Generator for Edisonkz
 * Edit `config/theme.json` (colors) or `config/profile.json` (content)
 * and run: `node scripts/build-profile.mjs`
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'assets', 'svg');
fs.mkdirSync(OUT, { recursive: true });

const theme = JSON.parse(fs.readFileSync(path.join(ROOT, 'config', 'theme.json'), 'utf8'));
const profile = JSON.parse(fs.readFileSync(path.join(ROOT, 'config', 'profile.json'), 'utf8'));
const portfolioHost = new URL(profile.portfolioUrl).host;
const C = theme.palette;

// Optional simple-icons loader (falls back gracefully to built-in crisp geometric glyphs)
let si = {};
try {
  si = await import('file:///C:/Users/Edison/Downloads/Proyectos/Portafolio/edison-portfolio/node_modules/simple-icons/index.js');
} catch {
  si = {};
}

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function siPath(key, fallback) {
  return si[key]?.path ?? fallback;
}

const ICONS = {
  globe: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm7.9 9h-3a15.4 15.4 0 0 0-1.4-5A8 8 0 0 1 19.9 11zM12 4c.8 1.2 1.5 2.5 1.9 4h-3.8C10.5 6.5 11.2 5.2 12 4zM4.1 13h3c.2 1.8.7 3.5 1.4 5A8 8 0 0 1 4.1 13zm3-2h-3a8 8 0 0 1 4.4-5 15.4 15.4 0 0 0-1.4 5zm4.9 9c-.8-1.2-1.5-2.5-1.9-4h3.8c-.4 1.5-1.1 2.8-1.9 4zm2.3-6H9.7a14 14 0 0 1 0-4h4.6a14 14 0 0 1 0 4zm1.2 4a15.4 15.4 0 0 0 1.4-5h3a8 8 0 0 1-4.4 5z',
  layers: 'M12 2 2 7l10 5 10-5-10-5zm0 8.5L4.2 6.6 2 7.7l10 5 10-5-2.2-1.1L12 10.5zm0 5L4.2 11.6 2 12.7l10 5 10-5-2.2-1.1L12 15.5z',
  linkedin: 'M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zm1.78 13.02H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z',
  mail: 'M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm0 2v.4l8 5.2 8-5.2V6H4zm16 12V8.8l-7.45 4.85a1 1 0 0 1-1.1 0L4 8.8V18h16z',
  whatsapp: 'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z',
  terminal: 'M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zm2.5 4.2 3.3 2.8-3.3 2.8 1.3 1.5 5-4.3-5-4.3-1.3 1.5zM12 15h6v-2h-6v2z',
  cpu: 'M9 2h2v3H9V2zm4 0h2v3h-2V2zM9 19h2v3H9v-3zm4 0h2v3h-2v-3zM2 9h3v2H2V9zm0 4h3v2H2v-2zm17-4h3v2h-3V9zm0 4h3v2h-3v-2zM7 5h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zm2 4v6h6V9H9z',
  cloud: 'M6.5 19h11a4.5 4.5 0 0 0 .9-8.9A6 6 0 0 0 6.7 8.4 4.5 4.5 0 0 0 6.5 19z',
  angular: siPath('siAngular', 'M12 2L3 5.2l1.4 12.1L12 22l7.6-4.7L21 5.2 12 2z'),
  flutter: siPath('siFlutter', 'M14.3 2L4 12.3l3.1 3.1L20.5 2h-6.2zm0 9.6l-5.6 5.6 5.6 5.6h6.2l-5.6-5.6 5.6-5.6h-6.2z'),
  react: siPath('siReact', 'M12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4z'),
  nextjs: siPath('siNextdotjs', 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z'),
  astro: siPath('siAstro', 'M12 2l6 18-6-3-6 3 6-18z'),
  typescript: siPath('siTypescript', 'M3 3h18v18H3V3z'),
  tailwind: siPath('siTailwindcss', 'M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3 1 1 2.1 2.2 4.6 2.2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3-1-1-2.1-2.2-4.6-2.2z'),
  android: siPath('siAndroid', 'M5 10h14v8a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-8z'),
  java: siPath('siOpenjdk', 'M12 2L4 7v10l8 5 8-5V7l-8-5z'),
  spring: siPath('siSpringboot', 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z'),
  python: siPath('siPython', 'M12 2c-4 0-4 2-4 2v3h5v1H6s-4 0-4 4 3 4 3 4h2v-2s0-3 3-3h4s3 0 3-3V4s0-2-5-2z'),
  fastapi: siPath('siFastapi', 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 4l-6 9h5l-1 5 6-9h-5l1-5z'),
  nodejs: siPath('siNodedotjs', 'M12 2l9 5v10l-9 5-9-5V7l9-5z'),
  postgres: siPath('siPostgresql', 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z'),
  sqlite: siPath('siSqlite', 'M4 4h16v16H4V4z'),
  graphql: siPath('siGraphql', 'M12 2l8.7 5v10L12 22l-8.7-5V7L12 2z'),
  pytorch: siPath('siPytorch', 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z'),
  sklearn: siPath('siScikitlearn', 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z'),
  langchain: siPath('siLangchain', 'M4 12a8 8 0 1 1 16 0 8 8 0 0 1-16 0z'),
  docker: siPath('siDocker', 'M4 11h16v5a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-5z'),
  gcp: siPath('siGooglecloud', 'M6.5 19h11a4.5 4.5 0 0 0 .9-8.9A6 6 0 0 0 6.7 8.4 4.5 4.5 0 0 0 6.5 19z'),
  oci: siPath('siOracle', 'M7 7h10a5 5 0 0 1 0 10H7A5 5 0 0 1 7 7z'),
  actions: siPath('siGithubactions', 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z'),
  git: siPath('siGit', 'M12 2l10 10-10 10L2 12 12 2z'),
};

const BLUEPRINT_GRID = `
  <pattern id="bpGrid" width="40" height="40" patternUnits="userSpaceOnUse">
    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="${C.primary}" stroke-opacity="0.08" stroke-width="0.9"/>
    <circle cx="0" cy="0" r="1.2" fill="${C.aqua}" fill-opacity="0.18"/>
  </pattern>`;

function writeSvg(name, content) {
  fs.writeFileSync(path.join(OUT, name), content.trim() + '\n', 'utf8');
}

// ============================================================================
// 1. HERO.SVG — 100% ORIGINAL: 3D Gyroscopic Orbital Core + Blueprint Telemetry
// ============================================================================
{
  const h = profile.hero;
  const metricBoxes = h.metrics.map((m, i) => {
    const x = 58 + i * 144;
    const toneColor = C[m.tone] || C.primaryBright;
    return `<g transform="translate(${x}, 434)">
      <rect width="132" height="68" rx="12" fill="${C.bgCard}" fill-opacity="0.88" stroke="${toneColor}" stroke-opacity="0.32" stroke-width="1"/>
      <rect x="0" y="14" width="2.5" height="40" rx="1.2" fill="${toneColor}"/>
      <text x="16" y="34" class="m" fill="${toneColor}" font-size="20" font-weight="800">${esc(m.value)}</text>
      <text x="16" y="54" class="m" fill="${C.textMuted}" font-size="9.5" font-weight="600" letter-spacing="0.9">${esc(m.label)}</text>
    </g>`;
  }).join('\n');

  const marqueeItems = [
    { label: 'JAVA 21 · SPRING BOOT', ic: ICONS.spring, c: '#4ade80' },
    { label: 'PYTHON · FASTAPI', ic: ICONS.fastapi, c: '#2dd4bf' },
    { label: 'FLUTTER 3 · ONE UI', ic: ICONS.flutter, c: '#38bdf8' },
    { label: 'ANGULAR 21 PWA', ic: ICONS.angular, c: '#f87171' },
    { label: 'ASTRO', ic: ICONS.astro, c: '#fb923c' },
    { label: 'RANDOMFOREST + SHAP', ic: ICONS.sklearn, c: '#fbbf24' },
    { label: 'PYTORCH & GEMINI', ic: ICONS.pytorch, c: '#fb923c' },
    { label: 'POSTGRESQL 16', ic: ICONS.postgres, c: '#60a5fa' },
    { label: 'DOCKER', ic: ICONS.docker, c: '#38bdf8' },
    { label: 'GOOGLE CLOUD RUN', ic: ICONS.gcp, c: '#60a5fa' },
    { label: 'ORACLE OCI', ic: ICONS.oci, c: '#f87171' },
  ];
  let mx = 0;
  const marqueeGroup = marqueeItems.map((it) => {
    const w = 28 + it.label.length * 7.6 + 42;
    const x = mx;
    mx += w;
    return `<g transform="translate(${x}, 554)">
      <g transform="translate(0, 2) scale(0.66)"><path d="${it.ic}" fill="${it.c}"/></g>
      <text x="22" y="14" class="m" fill="${C.textSecondary}" font-size="11" font-weight="600" letter-spacing="1.2">${esc(it.label)}</text>
      <rect x="${w - 22}" y="7" width="4" height="4" rx="1" fill="${C.aqua}" fill-opacity="0.5"/>
    </g>`;
  }).join('\n');
  const trackW = Math.ceil(mx);

  writeSvg('hero.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 594" width="1200" height="594" role="img" aria-labelledby="t d">
  <title id="t">${esc(profile.fullName)} — Backend &amp; AI Software Engineer</title>
  <desc id="d">${esc(h.subtitle1)} ${esc(h.subtitle2)}</desc>
  <defs>
    <clipPath id="card"><rect width="1200" height="594" rx="20"/></clipPath>
    <clipPath id="k1"><rect x="52" y="106" width="600" height="78"/></clipPath>
    <clipPath id="k2"><rect x="52" y="178" width="600" height="78"/></clipPath>
    <clipPath id="k3"><rect x="52" y="250" width="600" height="82"/></clipPath>
    ${BLUEPRINT_GRID}
    <linearGradient id="bgMain" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${C.bgDeep}"/><stop offset="55%" stop-color="${C.bgDeep}"/><stop offset="100%" stop-color="${C.bgSurface}"/>
    </linearGradient>
    <radialGradient id="volTL" cx="0%" cy="0%" r="48%">
      <stop offset="0%" stop-color="${C.aqua}" stop-opacity="0.34"/>
      <stop offset="45%" stop-color="${C.primary}" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="${C.bgDeep}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="volBR" cx="100%" cy="92%" r="46%">
      <stop offset="0%" stop-color="${C.aqua}" stop-opacity="0.4"/>
      <stop offset="38%" stop-color="${C.primary}" stop-opacity="0.26"/>
      <stop offset="76%" stop-color="${C.violet}" stop-opacity="0.1"/>
      <stop offset="100%" stop-color="${C.bgDeep}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="orbGlow" cx="76%" cy="46%" r="34%">
      <stop offset="0%" stop-color="${C.primary}" stop-opacity="0.36"/>
      <stop offset="48%" stop-color="${C.aqua}" stop-opacity="0.14"/>
      <stop offset="78%" stop-color="${C.violet}" stop-opacity="0.08"/>
      <stop offset="100%" stop-color="${C.bgDeep}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="leftGlow" cx="12%" cy="18%" r="40%">
      <stop offset="0%" stop-color="${C.aqua}" stop-opacity="0.14"/><stop offset="100%" stop-color="${C.aqua}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="sapphireGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${C.primary}"/><stop offset="52%" stop-color="${C.aqua}"/><stop offset="100%" stop-color="${C.ice}"/>
    </linearGradient>
    <linearGradient id="horizonWave" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${C.aqua}"/><stop offset="52%" stop-color="${C.primary}"/><stop offset="100%" stop-color="${C.violet}"/>
    </linearGradient>
    <linearGradient id="radarCone" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${C.aqua}" stop-opacity="0.35"/><stop offset="100%" stop-color="${C.primary}" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="mMaskG" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#000"/><stop offset="7%" stop-color="#fff"/><stop offset="93%" stop-color="#fff"/><stop offset="100%" stop-color="#000"/>
    </linearGradient>
    <mask id="mMask"><rect x="0" y="538" width="1200" height="56" fill="url(#mMaskG)"/></mask>
    <filter id="glow" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <!-- 3D Elliptical Orbital Paths centered at (0,0) inside orbital group at (905, 272) -->
    <path id="orbitA" d="M -205,0 A 205,74 0 1,1 205,0 A 205,74 0 1,1 -205,0"/>
    <path id="orbitB" d="M -185,0 A 185,68 0 1,1 185,0 A 185,68 0 1,1 -185,0"/>
    <path id="orbitC" d="M -165,0 A 165,62 0 1,1 165,0 A 165,62 0 1,1 -165,0"/>
  </defs>

  <style>
    .m { font-family: ui-monospace, SFMono-Regular, 'JetBrains Mono', Consolas, monospace; }
    .s { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; }
    .d { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; font-weight: 800; text-transform: uppercase; }
    .fade { opacity: 0; animation: fadeIn 0.85s ease forwards; }
    .rise { transform: translateY(112%); animation: riseUp 0.95s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
    .pulse { animation: pulse 2.6s ease-in-out infinite; }
    .float3d { animation: float3d 5s ease-in-out infinite alternate; }
    .radar { transform-origin: 0px 0px; animation: spin 9s linear infinite; }
    .coreSpin { transform-origin: 0px 0px; animation: spinRev 18s linear infinite; }
    .ringDash { stroke-dasharray: 42 180; animation: dashMove 5.5s linear infinite; }
    .cinta { animation: marqueeRun 34s linear infinite; }
    @keyframes fadeIn { to { opacity: 1; } }
    @keyframes riseUp { to { transform: translateY(0); } }
    @keyframes pulse { 0%, 100% { opacity: 0.38; } 50% { opacity: 1; } }
    @keyframes float3d { from { transform: translate(905px, 266px); } to { transform: translate(905px, 278px); } }
    @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
    @keyframes spinRev { from { transform: rotate(360deg); } to { transform: rotate(0deg); } }
    @keyframes dashMove { to { stroke-dashoffset: -222; } }
    @keyframes marqueeRun { from { transform: translateX(0); } to { transform: translateX(-${trackW}px); } }
    @media (prefers-reduced-motion: reduce) {
      .fade { animation: none; opacity: 1; }
      .rise { animation: none; transform: none; }
      .pulse, .float3d, .radar, .coreSpin, .ringDash, .cinta { animation: none; }
    }
  </style>

  <g clip-path="url(#card)">
    <rect width="1200" height="594" fill="url(#bgMain)"/>
    <rect width="1200" height="594" fill="url(#bpGrid)"/>
    <!-- Volumetric Corner Light Waves matching Deep Space Portfolio -->
    <path d="M-20 -20 L380 -20 C 250 110, 140 215, -20 340 Z" fill="url(#volTL)"/>
    <path d="M1220 320 C 1060 375, 965 480, 910 594 L1220 594 Z" fill="url(#volBR)"/>
    <path d="M-20 340 C 140 215, 250 110, 380 -20" fill="none" stroke="url(#sapphireGrad)" stroke-opacity="0.65" stroke-width="1.5"/>
    <path d="M910 594 C 965 480, 1060 375, 1220 320" fill="none" stroke="url(#horizonWave)" stroke-opacity="0.82" stroke-width="1.8"/>
    <rect width="1200" height="594" fill="url(#leftGlow)"/>
    <rect width="1200" height="594" fill="url(#orbGlow)"/>
    <rect x="1" y="1" width="1198" height="592" rx="19" fill="none" stroke="${C.primary}" stroke-opacity="0.28" stroke-width="1.2"/>

    <!-- Official EK Hex-Architectural Brand Mark -->
    <g transform="translate(56, 30) scale(0.86)">
      <path d="M20 3L35 11.5V28.5L20 37L5 28.5V11.5L20 3Z" stroke="${C.aqua}" stroke-width="2" stroke-opacity="0.55" fill="${C.bgCard}"/>
      <path d="M11 12.5H20.5V16H14.8V18.6H19.5V21.8H14.8V24.4H20.5V27.8H11V12.5Z" fill="${C.aqua}"/>
      <path d="M22.5 12.5H26V18.8L30.8 12.5H34.6L29.1 19.6L35 27.8H30.9L26 20.8V27.8H22.5V12.5Z" fill="${C.violet}"/>
    </g>
    <text x="98" y="51" class="s" fill="${C.textPrimary}" font-size="14" font-weight="700">Edison <tspan fill="${C.aqua}">Sivipaucar</tspan></text>

    <!-- Blueprint Corner Brackets -->
    <path d="M18 42 V18 H42 M1158 18 H1182 V42 M18 508 V526 H42 M1158 526 H1182 V508" fill="none" stroke="${C.aqua}" stroke-opacity="0.55" stroke-width="1.5"/>

    <!-- Vertical Sapphire Accent Rail on Left -->
    <rect x="38" y="114" width="3.5" height="210" rx="2" fill="url(#sapphireGrad)"/>

    <!-- Top Blueprint Telemetry Bar -->
    <g class="fade" style="animation-delay:0.1s">
      <circle cx="64" cy="84" r="3.5" fill="${C.emerald}" class="pulse"/>
      <text x="76" y="88" class="m" fill="${C.aqua}" font-size="11" font-weight="600" letter-spacing="1.7">${esc(h.eyebrow)}</text>
      <text x="1152" y="51" text-anchor="end" class="m" fill="${C.textMuted}" font-size="10.5" letter-spacing="1.4">LAT -12.04° · LON -77.04° · LIMA, PE · <tspan fill="${C.emerald}" font-weight="700">● ONLINE</tspan></text>
    </g>

    <!-- LEFT: Bold Architectural Typography -->
    <g class="d" letter-spacing="-2">
      <g clip-path="url(#k1)"><text x="58" y="168" class="rise" font-size="62" fill="${C.textPrimary}">${esc(h.line1)}</text></g>
      <g clip-path="url(#k2)">
        <g class="rise" style="animation-delay:0.1s">
          <clipPath id="revSol"><rect x="52" y="178" width="0" height="78"><animate attributeName="width" from="0" to="520" dur="1.5s" begin="0.65s" fill="freeze" calcMode="spline" keyTimes="0;1" keySplines="0.65 0 0.25 1"/></rect></clipPath>
          <text x="58" y="240" font-size="62" fill="none" stroke="${C.aqua}" stroke-opacity="0.72" stroke-width="1.5">${esc(h.line2)}</text>
          <text x="58" y="240" font-size="62" fill="url(#sapphireGrad)" clip-path="url(#revSol)">${esc(h.line2)}</text>
        </g>
      </g>
      <g clip-path="url(#k3)"><text x="58" y="312" class="rise" style="animation-delay:0.2s" font-size="62" fill="url(#sapphireGrad)">${esc(h.line3)}</text></g>
    </g>

    <g class="fade" style="animation-delay:0.38s">
      <text x="58" y="366" class="s" fill="${C.textSecondary}" font-size="16">${esc(h.subtitle1)}</text>
      <text x="58" y="392" class="s" fill="${C.textMuted}" font-size="16">${esc(h.subtitle2)}</text>
    </g>

    <!-- LEFT: 4-Metric Executive HUD Dock -->
    <g class="fade" style="animation-delay:0.55s">
      ${metricBoxes}
    </g>

    <!-- RIGHT: 100% ORIGINAL 3D GYROSCOPIC ORBITAL CORE -->
    <g class="float3d" transform="translate(905, 272)">
      <!-- Concentric Radar Telemetry Rings -->
      <circle r="196" fill="none" stroke="${C.primary}" stroke-opacity="0.16" stroke-dasharray="3 6"/>
      <circle r="142" fill="none" stroke="${C.aqua}" stroke-opacity="0.18"/>
      <circle r="86" fill="none" stroke="${C.primaryBright}" stroke-opacity="0.22" stroke-dasharray="2 4"/>
      <line x1="-215" y1="0" x2="215" y2="0" stroke="${C.primary}" stroke-opacity="0.14"/>
      <line x1="0" y1="-190" x2="0" y2="190" stroke="${C.primary}" stroke-opacity="0.14"/>

      <!-- Rotating Radar Sweep Cone -->
      <g class="radar">
        <path d="M 0,0 L 0,-185 A 185,185 0 0,1 130,-130 Z" fill="url(#radarCone)"/>
      </g>

      <!-- 3D Orbital Ring 1 (-24 deg) + Orbiting Satellites (Java 21 & Flutter 3) -->
      <g transform="rotate(-24)">
        <use href="#orbitA" fill="none" stroke="${C.primaryBright}" stroke-opacity="0.45" stroke-width="1.4"/>
        <use href="#orbitA" fill="none" stroke="${C.aqua}" stroke-width="2.2" stroke-linecap="round" class="ringDash" filter="url(#glow)"/>
        <g>
          <animateMotion dur="11s" repeatCount="indefinite"><mpath href="#orbitA"/></animateMotion>
          <rect x="-34" y="-13" width="68" height="26" rx="13" fill="${C.bgDeep}" stroke="${C.gold}" stroke-width="1.3"/>
          <text x="0" y="4" text-anchor="middle" class="m" fill="${C.gold}" font-size="9.5" font-weight="700">JAVA 21</text>
        </g>
        <g>
          <animateMotion dur="11s" begin="-5.5s" repeatCount="indefinite"><mpath href="#orbitA"/></animateMotion>
          <rect x="-38" y="-13" width="76" height="26" rx="13" fill="${C.bgDeep}" stroke="${C.aqua}" stroke-width="1.3"/>
          <text x="0" y="4" text-anchor="middle" class="m" fill="${C.aqua}" font-size="9.5" font-weight="700">FLUTTER 3</text>
        </g>
      </g>

      <!-- 3D Orbital Ring 2 (+28 deg) + Orbiting Satellites (FastAPI & Cloud Run) -->
      <g transform="rotate(28)">
        <use href="#orbitB" fill="none" stroke="${C.aqua}" stroke-opacity="0.42" stroke-width="1.4"/>
        <use href="#orbitB" fill="none" stroke="${C.ice}" stroke-width="2" stroke-linecap="round" class="ringDash" style="animation-delay:-2.2s"/>
        <g>
          <animateMotion dur="13s" begin="-2s" repeatCount="indefinite"><mpath href="#orbitB"/></animateMotion>
          <rect x="-36" y="-13" width="72" height="26" rx="13" fill="${C.bgDeep}" stroke="${C.emerald}" stroke-width="1.3"/>
          <text x="0" y="4" text-anchor="middle" class="m" fill="${C.emerald}" font-size="9.5" font-weight="700">FASTAPI</text>
        </g>
        <g>
          <animateMotion dur="13s" begin="-8.5s" repeatCount="indefinite"><mpath href="#orbitB"/></animateMotion>
          <rect x="-42" y="-13" width="84" height="26" rx="13" fill="${C.bgDeep}" stroke="${C.primaryBright}" stroke-width="1.3"/>
          <text x="0" y="4" text-anchor="middle" class="m" fill="${C.primaryBright}" font-size="9.5" font-weight="700">CLOUD RUN</text>
        </g>
      </g>

      <!-- 3D Orbital Ring 3 (+82 deg) + Orbiting Satellites (PyTorch & Docker) -->
      <g transform="rotate(82)">
        <use href="#orbitC" fill="none" stroke="${C.primary}" stroke-opacity="0.4" stroke-width="1.3"/>
        <g>
          <animateMotion dur="15s" begin="-4s" repeatCount="indefinite"><mpath href="#orbitC"/></animateMotion>
          <g transform="rotate(-82)">
            <rect x="-36" y="-13" width="72" height="26" rx="13" fill="${C.bgDeep}" stroke="${C.aqua}" stroke-width="1.2"/>
            <text x="0" y="4" text-anchor="middle" class="m" fill="${C.textPrimary}" font-size="9.5" font-weight="700">PYTORCH</text>
          </g>
        </g>
        <g>
          <animateMotion dur="15s" begin="-11.5s" repeatCount="indefinite"><mpath href="#orbitC"/></animateMotion>
          <g transform="rotate(-82)">
            <rect x="-34" y="-13" width="68" height="26" rx="13" fill="${C.bgDeep}" stroke="${C.primaryBright}" stroke-width="1.2"/>
            <text x="0" y="4" text-anchor="middle" class="m" fill="${C.ice}" font-size="9.5" font-weight="700">DOCKER</text>
          </g>
        </g>
      </g>

      <!-- Central 3D Wireframe Geometric Core -->
      <g class="coreSpin">
        <polygon points="0,-54 47,-27 47,27 0,54 -47,27 -47,-27" fill="${C.bgSurface}" fill-opacity="0.92" stroke="${C.aqua}" stroke-width="1.6"/>
        <polygon points="0,-54 47,27 -47,27" fill="none" stroke="${C.primaryBright}" stroke-opacity="0.55" stroke-width="1"/>
        <polygon points="0,54 47,-27 -47,-27" fill="none" stroke="${C.primaryBright}" stroke-opacity="0.55" stroke-width="1"/>
      </g>
      <circle r="30" fill="${C.bgDeep}" stroke="${C.aqua}" stroke-width="1.6" filter="url(#glow)"/>
      <text x="0" y="-2" text-anchor="middle" class="m" fill="${C.textPrimary}" font-size="13" font-weight="800">E2E</text>
      <text x="0" y="13" text-anchor="middle" class="m" fill="${C.aqua}" font-size="9.5" font-weight="700">AI CORE</text>
    </g>

    <!-- Bottom Collision-Free Marquee -->
    <rect x="0" y="538" width="1200" height="56" fill="${C.bgDeep}" fill-opacity="0.95"/>
    <line x1="0" y1="538" x2="1200" y2="538" stroke="${C.primary}" stroke-opacity="0.25"/>
    <g mask="url(#mMask)">
      <g class="cinta">
        <g transform="translate(0, 0)">${marqueeGroup}</g>
        <g transform="translate(${trackW}, 0)">${marqueeGroup}</g>
      </g>
    </g>
  </g>
</svg>`);
}

// ============================================================================
// 2. AEROSPACE CAPSULE CTA BUTTONS (Pill rx=22, crisp envelope mail icon!)
// ============================================================================
function makeCta(file, label, width, icPath, variant = 'default') {
  const isPrimary = variant === 'primary';
  const isWhatsApp = variant === 'whatsapp';
  const fill = isPrimary ? 'url(#ctaGrad)' : isWhatsApp ? '#062620' : C.bgCard;
  const stroke = isPrimary ? C.aqua : isWhatsApp ? C.emerald : C.primaryBright;
  const textFill = isPrimary ? '#ffffff' : isWhatsApp ? C.emerald : C.textPrimary;
  const iconFill = isPrimary ? '#ffffff' : isWhatsApp ? C.emerald : C.aqua;
  writeSvg(file, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} 44" width="${width}" height="44" role="img" aria-label="${esc(label)}">
  <defs>
    <linearGradient id="ctaGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${C.primary}"/><stop offset="100%" stop-color="${C.aqua}"/>
    </linearGradient>
  </defs>
  <rect x="0.75" y="0.75" width="${width - 1.5}" height="42.5" rx="21.25" fill="${fill}" stroke="${stroke}" stroke-opacity="${isPrimary ? '0.75' : isWhatsApp ? '0.68' : '0.38'}" stroke-width="1.2"/>
  <g transform="translate(18, 13) scale(0.75)"><path d="${icPath}" fill="${iconFill}"/></g>
  <text x="44" y="26.5" font-family="ui-monospace, SFMono-Regular, 'JetBrains Mono', Consolas, monospace" font-size="11.5" font-weight="700" letter-spacing="1.2" fill="${textFill}">${esc(label)}</text>
</svg>`);
}

makeCta('cta-portafolio.svg', 'VER PORTAFOLIO ↗', 206, ICONS.globe, 'primary');
makeCta('cta-sistemas.svg', 'SISTEMAS', 136, ICONS.layers, 'default');
makeCta('cta-linkedin.svg', 'LINKEDIN', 136, ICONS.linkedin, 'default');
makeCta('cta-whatsapp.svg', 'WHATSAPP', 142, ICONS.whatsapp, 'whatsapp');
makeCta('cta-email.svg', 'EMAIL', 112, ICONS.mail, 'default');
makeCta('cta-contacto.svg', 'CONTACTO', 138, ICONS.terminal, 'default');

// ============================================================================
// 3. PILLARS.SVG — Connected Architecture Pipeline Cards (Animated Signal Flow)
// ============================================================================
{
  const cards = [
    { idx: '01', title: 'Arquitectura End-to-End', ic: ICONS.layers, l1: 'Diseño e implemento sistemas completos bajo', l2: 'Clean Architecture, SOLID y ACID en Java 21', l3: 'Spring Boot, FastAPI, Angular y Flutter 3.', tag: 'JAVA 21 · FASTAPI · FLUTTER' },
    { idx: '02', title: 'IA Integrada en Producción', ic: ICONS.cpu, l1: 'Llevo modelos del notebook a APIs reales:', l2: 'RandomForest + TreeSHAP, PyTorch, RapidOCR', l3: 'y copilotos conversacionales con Gemini.', tag: 'ML · TREESHAP · OCR · GEMINI' },
    { idx: '03', title: 'Cloud, Docker & CI/CD', ic: ICONS.cloud, l1: 'Contenerización reproducible y pipelines', l2: 'automatizados con GitHub Actions, Flyway,', l3: 'Google Cloud Run, Cloud SQL y Oracle OCI.', tag: 'DOCKER · CLOUD RUN · OCI · CI' },
  ];

  const cardSvgs = cards.map((c, i) => {
    const x = 32 + i * 384;
    return `<g transform="translate(${x}, 94)">
      <rect width="368" height="202" rx="16" fill="${C.bgCard}" stroke="${C.primary}" stroke-opacity="0.32" stroke-width="1.2"/>
      <path d="M16 1 H92" stroke="${C.aqua}" stroke-width="2" stroke-linecap="round"/>
      <rect x="22" y="22" width="40" height="40" rx="12" fill="${C.bgSurface}" stroke="${C.aqua}" stroke-opacity="0.4"/>
      <g transform="translate(32, 32) scale(0.84)"><path d="${c.ic}" fill="${C.aqua}"/></g>
      <text x="346" y="40" text-anchor="end" class="m" fill="${C.primaryBright}" font-size="11.5" font-weight="700">STAGE ${c.idx}</text>
      <text x="22" y="90" class="s" fill="${C.textPrimary}" font-size="18.5" font-weight="700">${esc(c.title)}</text>
      <text x="22" y="118" class="s" fill="${C.textSecondary}" font-size="13">${esc(c.l1)}</text>
      <text x="22" y="137" class="s" fill="${C.textSecondary}" font-size="13">${esc(c.l2)}</text>
      <text x="22" y="156" class="s" fill="${C.textSecondary}" font-size="13">${esc(c.l3)}</text>
      <text x="22" y="185" class="m" fill="${C.aqua}" font-size="10.5" font-weight="700" letter-spacing="1">${esc(c.tag)}</text>
    </g>`;
  }).join('\n');

  writeSvg('pillars.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 322" width="1200" height="322" role="img" aria-label="Capacidades de Ingeniería End-to-End">
  <defs>
    ${BLUEPRINT_GRID}
    <linearGradient id="bgP" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="${C.bgDeep}"/><stop offset="100%" stop-color="${C.bgSurface}"/></linearGradient>
  </defs>
  <style>
    .m { font-family: ui-monospace, SFMono-Regular, 'JetBrains Mono', Consolas, monospace; }
    .s { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; }
    .sig { stroke-dasharray: 8 18; animation: sigFlow 1.8s linear infinite; }
    @keyframes sigFlow { to { stroke-dashoffset: -26; } }
  </style>
  <rect width="1200" height="322" rx="20" fill="url(#bgP)"/>
  <rect width="1200" height="322" rx="20" fill="url(#bpGrid)"/>
  <rect x="1" y="1" width="1198" height="320" rx="19" fill="none" stroke="${C.primary}" stroke-opacity="0.24"/>
  <text x="34" y="42" class="m" fill="${C.aqua}" font-size="11" font-weight="600" letter-spacing="2">// PIPELINE DE INGENIERÍA · DE LA ARQUITECTURA A PRODUCCIÓN</text>
  <text x="34" y="74" class="s" fill="${C.textPrimary}" font-size="25" font-weight="800">Cómo construyo <tspan fill="${C.primaryBright}">soluciones End-to-End</tspan></text>
  <!-- Animated Signal Connectors between stages -->
  <line x1="400" y1="195" x2="416" y2="195" stroke="${C.aqua}" stroke-width="2" class="sig"/>
  <line x1="784" y1="195" x2="800" y2="195" stroke="${C.aqua}" stroke-width="2" class="sig"/>
  ${cardSvgs}
</svg>`);
}

// ============================================================================
// 4. STACK-LAYERS.SVG — Blueprint Matrix: 24 Modules (3 × 8 equal-width tiles)
// ============================================================================
{
  const layers = [
    {
      num: '01', title: 'Cliente & UI', sub: 'Webs rápidas, PWAs y apps móviles', rail: C.aqua,
      items: [
        { name: 'Angular', ic: ICONS.angular, c: '#f87171' }, { name: 'Flutter 3', ic: ICONS.flutter, c: '#38bdf8' },
        { name: 'React', ic: ICONS.react, c: '#61dafb' }, { name: 'Next.js', ic: ICONS.nextjs, c: '#f8fafc' },
        { name: 'Astro', ic: ICONS.astro, c: '#fb923c' }, { name: 'TypeScript', ic: ICONS.typescript, c: '#60a5fa' },
        { name: 'Tailwind CSS', ic: ICONS.tailwind, c: '#38bdf8' }, { name: 'Android', ic: ICONS.android, c: '#34d399' },
      ],
    },
    {
      num: '02', title: 'Backend & Datos', sub: 'APIs REST, Clean Arch y persistencia ACID', rail: C.emerald,
      items: [
        { name: 'Java 21', ic: ICONS.java, c: '#fbbf24' }, { name: 'Spring Boot', ic: ICONS.spring, c: '#4ade80' },
        { name: 'Python', ic: ICONS.python, c: '#60a5fa' }, { name: 'FastAPI', ic: ICONS.fastapi, c: '#2dd4bf' },
        { name: 'Node.js', ic: ICONS.nodejs, c: '#4ade80' }, { name: 'PostgreSQL', ic: ICONS.postgres, c: '#60a5fa' },
        { name: 'SQLite', ic: ICONS.sqlite, c: '#38bdf8' }, { name: 'GraphQL', ic: ICONS.graphql, c: '#f472b6' },
      ],
    },
    {
      num: '03', title: 'IA · Cloud & DevOps', sub: 'ML explicable, contenedores y CI/CD', rail: C.primaryBright,
      items: [
        { name: 'PyTorch', ic: ICONS.pytorch, c: '#fb923c' }, { name: 'Scikit-Learn', ic: ICONS.sklearn, c: '#fbbf24' },
        { name: 'LangChain', ic: ICONS.langchain, c: '#34d399' }, { name: 'Docker', ic: ICONS.docker, c: '#38bdf8' },
        { name: 'Cloud Run', ic: ICONS.gcp, c: '#60a5fa' }, { name: 'Oracle OCI', ic: ICONS.oci, c: '#f87171' },
        { name: 'GH Actions', ic: ICONS.actions, c: '#38bdf8' }, { name: 'Git', ic: ICONS.git, c: '#fb923c' },
      ],
    },
  ];

  const blocks = layers.map((layer, idx) => {
    const y = 104 + idx * 136;
    const pills = layer.items.map((it, i) => {
      const col = i % 4;
      const row = Math.floor(i / 4);
      const px = 310 + col * 212;
      const py = 18 + row * 48;
      return `<g transform="translate(${px}, ${py})">
        <rect width="198" height="38" rx="9" fill="${C.bgCardAlt}" stroke="${C.primary}" stroke-opacity="0.28" stroke-width="1"/>
        <g transform="translate(13, 10) scale(0.74)"><path d="${it.ic}" fill="${it.c}"/></g>
        <text x="40" y="23.5" class="m" fill="${C.textPrimary}" font-size="12" font-weight="600">${esc(it.name)}</text>
      </g>`;
    }).join('\n');
    return `<g transform="translate(32, ${y})">
      <rect width="1136" height="122" rx="14" fill="${C.bgCard}" stroke="${C.primary}" stroke-opacity="0.22" stroke-width="1"/>
      <rect x="0" y="18" width="3.5" height="86" rx="2" fill="${layer.rail}"/>
      <text x="24" y="34" class="m" fill="${layer.rail}" font-size="11" font-weight="700" letter-spacing="1.4">CAPA ${layer.num} · 08 MÓDULOS</text>
      <text x="24" y="64" class="s" fill="${C.textPrimary}" font-size="19" font-weight="700">${esc(layer.title)}</text>
      <text x="24" y="88" class="s" fill="${C.textMuted}" font-size="12.5">${esc(layer.sub)}</text>
      ${pills}
    </g>`;
  }).join('\n');

  writeSvg('stack-layers.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 534" width="1200" height="534" role="img" aria-label="Matriz de Stack — 24 módulos en 3 capas">
  <defs>
    ${BLUEPRINT_GRID}
    <linearGradient id="bgS" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="${C.bgDeep}"/><stop offset="100%" stop-color="${C.bgSurface}"/></linearGradient>
  </defs>
  <style>
    .m { font-family: ui-monospace, SFMono-Regular, 'JetBrains Mono', Consolas, monospace; }
    .s { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; }
  </style>
  <rect width="1200" height="534" rx="20" fill="url(#bgS)"/>
  <rect width="1200" height="534" rx="20" fill="url(#bpGrid)"/>
  <rect x="1" y="1" width="1198" height="532" rx="19" fill="none" stroke="${C.primary}" stroke-opacity="0.24"/>
  <text x="34" y="42" class="m" fill="${C.aqua}" font-size="11" font-weight="600" letter-spacing="2">// MATRIZ TECNOLÓGICA · ARQUITECTURA EN 3 CAPAS</text>
  <text x="34" y="74" class="s" fill="${C.textPrimary}" font-size="25" font-weight="800">Stack de Producción <tspan fill="${C.primaryBright}">· 24 módulos</tspan></text>
  <text x="1166" y="72" text-anchor="end" class="m" fill="${C.textMuted}" font-size="11.5" font-weight="600">03 CAPAS × 08 MÓDULOS</text>
  ${blocks}
</svg>`);
}

// ============================================================================
// 5. SYSTEMS-HEADER.SVG + FLAGSHIP SPOTLIGHT (GlucoVision AI) + 2×3 BLUEPRINT GRID
// ============================================================================
writeSvg('systems-header.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 116" width="1200" height="116" role="img" aria-label="07 Sistemas End-to-End en Producción">
  <defs>
    ${BLUEPRINT_GRID}
    <linearGradient id="bgSH" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="${C.bgDeep}"/><stop offset="100%" stop-color="${C.bgCard}"/></linearGradient>
  </defs>
  <style>
    .m { font-family: ui-monospace, SFMono-Regular, 'JetBrains Mono', Consolas, monospace; }
    .s { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; }
  </style>
  <rect width="1200" height="116" rx="18" fill="url(#bgSH)"/>
  <rect width="1200" height="116" rx="18" fill="url(#bpGrid)"/>
  <rect x="1" y="1" width="1198" height="114" rx="17" fill="none" stroke="${C.primary}" stroke-opacity="0.28"/>
  <text x="34" y="38" class="m" fill="${C.aqua}" font-size="11" font-weight="600" letter-spacing="2">// PORTAFOLIO DE ARQUITECTURAS · 07 SISTEMAS END-TO-END</text>
  <text x="34" y="74" class="s" fill="${C.textPrimary}" font-size="27" font-weight="800">Proyectos y <tspan fill="${C.primaryBright}">Sistemas Desplegados</tspan></text>
  <rect x="962" y="36" width="204" height="44" rx="22" fill="${C.bgSurface}" stroke="${C.aqua}" stroke-opacity="0.5"/>
  <text x="1064" y="62.5" text-anchor="middle" class="m" fill="${C.aqua}" font-size="11.5" font-weight="700" letter-spacing="1.2">VER CATÁLOGO 07 ↗</text>
</svg>`);

function renderPills(tags, startX, y, borderHex = C.primaryBright) {
  let x = startX;
  return tags.map((tag) => {
    const w = Math.round(tag.length * 7.1 + 22);
    const out = `<g transform="translate(${x}, ${y})">
      <rect width="${w}" height="27" rx="13.5" fill="${C.bgSurface}" stroke="${borderHex}" stroke-opacity="0.35" stroke-width="1"/>
      <text x="${w / 2}" y="17.5" text-anchor="middle" class="m" fill="${C.textSecondary}" font-size="10.5" font-weight="600">${esc(tag)}</text>
    </g>`;
    x += w + 8;
    return out;
  }).join('\n');
}

// Flagship Panoramic Spotlight Card for GlucoVision AI (with animated 4-stage pipeline!)
{
  const f = profile.flagship;
  const pipeNodes = f.pipeline.map((p, i) => {
    const x = 676 + i * 124;
    return `<g transform="translate(${x}, 94)">
      <rect width="110" height="66" rx="12" fill="${C.bgDeep}" stroke="${i === 3 ? C.gold : C.aqua}" stroke-opacity="0.55" stroke-width="1.2"/>
      <text x="55" y="30" text-anchor="middle" class="m" fill="${C.textPrimary}" font-size="11" font-weight="700">${esc(p.node)}</text>
      <text x="55" y="49" text-anchor="middle" class="m" fill="${i === 3 ? C.gold : C.aqua}" font-size="9.5">${esc(p.sub)}</text>
    </g>`;
  }).join('\n');

  writeSvg('sys-flagship.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 264" width="1200" height="264" role="img" aria-label="${esc(f.title)}">
  <defs>
    ${BLUEPRINT_GRID}
    <linearGradient id="fgBg" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="${C.bgDeep}"/><stop offset="60%" stop-color="${C.bgCard}"/><stop offset="100%" stop-color="${C.bgCardAlt}"/></linearGradient>
    <radialGradient id="fgGold" cx="90%" cy="15%" r="55%"><stop offset="0%" stop-color="${C.gold}" stop-opacity="0.18"/><stop offset="100%" stop-color="${C.gold}" stop-opacity="0"/></radialGradient>
  </defs>
  <style>
    .m { font-family: ui-monospace, SFMono-Regular, 'JetBrains Mono', Consolas, monospace; }
    .s { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; }
    .flow { stroke-dasharray: 6 10; animation: fFlow 1.4s linear infinite; }
    @keyframes fFlow { to { stroke-dashoffset: -16; } }
  </style>
  <rect width="1200" height="264" rx="20" fill="url(#fgBg)"/>
  <rect width="1200" height="264" rx="20" fill="url(#bpGrid)"/>
  <rect width="1200" height="264" rx="20" fill="url(#fgGold)"/>
  <rect x="1" y="1" width="1198" height="262" rx="19" fill="none" stroke="${C.gold}" stroke-opacity="0.52" stroke-width="1.4"/>
  <path d="M24 1.5 H260" stroke="${C.gold}" stroke-width="2.5" stroke-linecap="round"/>

  <!-- Top Badge & Repo -->
  <rect x="30" y="24" width="388" height="26" rx="13" fill="#1e190b" stroke="${C.gold}" stroke-opacity="0.6"/>
  <text x="224" y="41" text-anchor="middle" class="m" fill="${C.gold}" font-size="10.2" font-weight="700" letter-spacing="0.9">${esc(f.badge)}</text>
  <text x="1168" y="41" text-anchor="end" class="m" fill="${C.gold}" font-size="11.5" font-weight="700">VER CASO DE ESTUDIO ↗</text>

  <!-- Title & Copy (Strictly bounded left column x=30..625) -->
  <text x="30" y="92" class="s" fill="${C.textPrimary}" font-size="24" font-weight="800">${esc(f.title)}</text>
  <text x="30" y="122" class="s" fill="${C.textSecondary}" font-size="13.5">${esc(f.desc1)}</text>
  <text x="30" y="143" class="s" fill="${C.textSecondary}" font-size="13.5">${esc(f.desc2)}</text>
  <text x="30" y="173" class="m" fill="${C.emerald}" font-size="11.5" font-weight="700">▸ ${esc(f.metric)}</text>

  <!-- Right Live Architecture Pipeline Diagram -->
  <text x="676" y="80" class="m" fill="${C.aqua}" font-size="10" font-weight="700" letter-spacing="1.4">ARQUITECTURA EN VIVO · GOOGLE CLOUD RUN</text>
  <line x1="786" y1="127" x2="800" y2="127" stroke="${C.aqua}" stroke-width="2" class="flow"/>
  <line x1="910" y1="127" x2="924" y2="127" stroke="${C.aqua}" stroke-width="2" class="flow"/>
  <line x1="1034" y1="127" x2="1048" y2="127" stroke="${C.gold}" stroke-width="2" class="flow"/>
  ${pipeNodes}

  <!-- Tags -->
  ${renderPills(f.tags, 30, 208, C.gold)}
</svg>`);
}

// 6 Clean Architectural Blueprint Cards (NO macOS dots!)
for (const s of profile.systems) {
  const badgeW = Math.round(s.badge.length * 6.8 + 22);
  writeSvg(s.file, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 588 262" width="588" height="262" role="img" aria-label="${esc(s.title)}">
  <defs>
    ${BLUEPRINT_GRID}
    <linearGradient id="cb" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="${C.bgDeep}"/><stop offset="100%" stop-color="${C.bgCard}"/></linearGradient>
    <radialGradient id="cg" cx="94%" cy="10%" r="55%"><stop offset="0%" stop-color="${C.primary}" stop-opacity="0.18"/><stop offset="100%" stop-color="${C.primary}" stop-opacity="0"/></radialGradient>
  </defs>
  <style>
    .m { font-family: ui-monospace, SFMono-Regular, 'JetBrains Mono', Consolas, monospace; }
    .s { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; }
  </style>
  <rect width="588" height="262" rx="18" fill="url(#cb)"/>
  <rect width="588" height="262" rx="18" fill="url(#cg)"/>
  <rect x="340" y="0" width="248" height="140" rx="18" fill="url(#bpGrid)" opacity="0.7"/>
  <rect x="1" y="1" width="586" height="260" rx="17" fill="none" stroke="${C.primary}" stroke-opacity="0.28" stroke-width="1.2"/>
  <!-- Blueprint Corner Accents (Distinct from macOS windows) -->
  <path d="M14 30 V14 H30 M558 14 H574 V30 M14 232 V248 H30 M558 248 H574 V232" fill="none" stroke="${C.aqua}" stroke-opacity="0.5" stroke-width="1.4"/>

  <text x="28" y="42" class="m" fill="${C.aqua}" font-size="12" font-weight="800" letter-spacing="1.4">${esc(s.code)}</text>
  <rect x="64" y="25" width="${badgeW}" height="24" rx="12" fill="${C.bgSurface}" stroke="${C.primaryBright}" stroke-opacity="0.45"/>
  <text x="${64 + badgeW / 2}" y="41" text-anchor="middle" class="m" fill="${C.ice}" font-size="9.8" font-weight="700" letter-spacing="0.8">${esc(s.badge)}</text>
  <text x="560" y="41" text-anchor="end" class="m" fill="${C.aqua}" font-size="11" font-weight="700">EXPLORAR ↗</text>

  <text x="28" y="88" class="s" fill="${C.textPrimary}" font-size="22" font-weight="800">${esc(s.title)}</text>
  <text x="28" y="118" class="s" fill="${C.textSecondary}" font-size="13.5">${esc(s.desc1)}</text>
  <text x="28" y="139" class="s" fill="${C.textSecondary}" font-size="13.5">${esc(s.desc2)}</text>
  <text x="28" y="172" class="m" fill="${C.emerald}" font-size="11.5" font-weight="600">▸ ${esc(s.metric)}</text>

  ${renderPills(s.tags, 28, 206, C.primaryBright)}
</svg>`);
}

// ============================================================================
// 6. UNIFIED GITHUB TELEMETRY DASHBOARD (1200×248, 100% self-hosted)
// ============================================================================
{
  const langs = profile.languages;
  let segX = 0;
  const totalBarW = 540;
  const segs = langs.map((l) => {
    const w = Math.round((l.pct / 100) * totalBarW);
    const x = segX;
    segX += w;
    return `<rect x="${x}" y="0" width="${Math.max(0, w - 3)}" height="12" rx="4" fill="${C[l.tone] || C.primaryBright}"/>`;
  }).join('');

  const rows = langs.map((l, i) => {
    const y = 94 + i * 26;
    const col = C[l.tone] || C.primaryBright;
    return `<g transform="translate(620, ${y})">
      <circle cx="6" cy="9" r="4" fill="${col}"/>
      <text x="20" y="13" class="m" fill="${C.textPrimary}" font-size="11.5" font-weight="600">${esc(l.name)}</text>
      <text x="540" y="13" text-anchor="end" class="m" fill="${col}" font-size="11.5" font-weight="700">${l.pct}%</text>
    </g>`;
  }).join('\n');

  writeSvg('github-telemetry.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 246" width="1200" height="246" role="img" aria-label="Telemetría de Ingeniería GitHub de Edisonkz">
  <defs>
    ${BLUEPRINT_GRID}
    <linearGradient id="gtBg" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="${C.bgDeep}"/><stop offset="100%" stop-color="${C.bgCard}"/></linearGradient>
  </defs>
  <style>
    .m { font-family: ui-monospace, SFMono-Regular, 'JetBrains Mono', Consolas, monospace; }
    .s { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; }
  </style>
  <rect width="1200" height="246" rx="20" fill="url(#gtBg)"/>
  <rect width="1200" height="246" rx="20" fill="url(#bpGrid)"/>
  <rect x="1" y="1" width="1198" height="244" rx="19" fill="none" stroke="${C.primary}" stroke-opacity="0.26"/>

  <!-- Left KPIs -->
  <text x="34" y="40" class="m" fill="${C.aqua}" font-size="11" font-weight="700" letter-spacing="1.8">// TELEMETRÍA DE INGENIERÍA · @EDISONKZ</text>
  <g transform="translate(34, 62)">
    <rect width="260" height="72" rx="14" fill="${C.bgSurface}" stroke="${C.primaryBright}" stroke-opacity="0.3"/>
    <text x="20" y="36" class="m" fill="${C.primaryBright}" font-size="25" font-weight="800">739+</text>
    <text x="20" y="57" class="s" fill="${C.textMuted}" font-size="12">Contribuciones en el último año</text>
  </g>
  <g transform="translate(308, 62)">
    <rect width="260" height="72" rx="14" fill="${C.bgSurface}" stroke="${C.emerald}" stroke-opacity="0.32"/>
    <text x="20" y="36" class="m" fill="${C.emerald}" font-size="25" font-weight="800">101+</text>
    <text x="20" y="57" class="s" fill="${C.textMuted}" font-size="12">Tests CI/CD en GlucoVision AI</text>
  </g>
  <g transform="translate(34, 148)">
    <rect width="260" height="72" rx="14" fill="${C.bgSurface}" stroke="${C.aqua}" stroke-opacity="0.3"/>
    <text x="20" y="36" class="m" fill="${C.aqua}" font-size="25" font-weight="800">07</text>
    <text x="20" y="57" class="s" fill="${C.textMuted}" font-size="12">Sistemas End-to-End documentados</text>
  </g>
  <g transform="translate(308, 148)">
    <rect width="260" height="72" rx="14" fill="${C.bgSurface}" stroke="${C.gold}" stroke-opacity="0.35"/>
    <text x="20" y="36" class="m" fill="${C.gold}" font-size="19" font-weight="800">TOP SIC 2026</text>
    <text x="20" y="57" class="s" fill="${C.textMuted}" font-size="12">Hackathon Samsung · ISIL</text>
  </g>

  <!-- Divider -->
  <line x1="594" y1="28" x2="594" y2="218" stroke="${C.primary}" stroke-opacity="0.22"/>

  <!-- Right Multi-Segment Stack Bar + Breakdown -->
  <text x="620" y="40" class="m" fill="${C.aqua}" font-size="11" font-weight="700" letter-spacing="1.8">// DISTRIBUCIÓN DE STACK EN PRODUCCIÓN</text>
  <g transform="translate(620, 62)">${segs}</g>
  ${rows}
</svg>`);
}

// ============================================================================
// 7. FOOTER.SVG (Matching Deep Space Cyan → Blue → Violet Horizon Wave)
// ============================================================================
writeSvg('footer.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 72" width="1200" height="72" role="img" aria-label="${esc(profile.fullName)} — ${esc(portfolioHost)}">
  <defs>
    <linearGradient id="ftWave" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${C.aqua}"/><stop offset="52%" stop-color="${C.primary}"/><stop offset="100%" stop-color="${C.violet}"/>
    </linearGradient>
  </defs>
  <rect y="8" width="1200" height="64" rx="16" fill="${C.bgDeep}" stroke="${C.primary}" stroke-opacity="0.26"/>
  <path d="M16 10 Q320 2 600 9 T1184 8" fill="none" stroke="url(#ftWave)" stroke-width="2.4" stroke-linecap="round"/>
  <text x="28" y="45" font-family="ui-monospace, SFMono-Regular, 'JetBrains Mono', Consolas, monospace" font-size="12" fill="${C.textMuted}">
    ${esc(profile.fullName)} · <tspan fill="${C.aqua}" font-weight="700">Backend &amp; AI Software Engineer</tspan> · ${esc(profile.location)} · <tspan fill="${C.emerald}">${esc(profile.phone)}</tspan>
  </text>
  <text x="1172" y="45" text-anchor="end" font-family="ui-monospace, SFMono-Regular, 'JetBrains Mono', Consolas, monospace" font-size="12" font-weight="700" fill="${C.aqua}">${esc(portfolioHost)} ↗</text>
</svg>`);

// ============================================================================
// 8. AUTO-GENERATE README.md (Zero stray blue underscores, balanced 1 + 2×3)
// ============================================================================
const V = '6';
const sysRows = [];
for (let i = 0; i < profile.systems.length; i += 2) {
  const a = profile.systems[i];
  const b = profile.systems[i + 1];
  const line = b
    ? `<a href="${a.url}"><img src="assets/svg/${a.file}?v=${V}" width="49%" alt="${esc(a.code + ' ' + a.title)}" /></a>&nbsp;<a href="${b.url}"><img src="assets/svg/${b.file}?v=${V}" width="49%" alt="${esc(b.code + ' ' + b.title)}" /></a>`
    : `<a href="${a.url}"><img src="assets/svg/${a.file}?v=${V}" width="100%" alt="${esc(a.code + ' ' + a.title)}" /></a>`;
  sysRows.push(line);
}

const readme = `<div align="center">

<a href="${profile.portfolioUrl}/"><img src="assets/svg/hero.svg?v=${V}" width="100%" alt="${esc(profile.fullName)} — Backend &amp; AI Software Engineer" /></a>

<br />

<a href="${profile.portfolioUrl}/"><img src="assets/svg/cta-portafolio.svg?v=${V}" height="44" alt="Ver Portafolio" /></a>&nbsp;<a href="${profile.portfolioUrl}/proyectos"><img src="assets/svg/cta-sistemas.svg?v=${V}" height="44" alt="Sistemas" /></a>&nbsp;<a href="${profile.linkedinUrl}"><img src="assets/svg/cta-linkedin.svg?v=${V}" height="44" alt="LinkedIn" /></a>&nbsp;<a href="${profile.whatsappUrl}"><img src="assets/svg/cta-whatsapp.svg?v=${V}" height="44" alt="WhatsApp" /></a>&nbsp;<a href="mailto:${profile.email}"><img src="assets/svg/cta-email.svg?v=${V}" height="44" alt="Email" /></a>&nbsp;<a href="${profile.portfolioUrl}/contacto"><img src="assets/svg/cta-contacto.svg?v=${V}" height="44" alt="Contacto" /></a>

<br /><br />

<img src="assets/svg/pillars.svg?v=${V}" width="100%" alt="Cómo construyo soluciones End-to-End" />

<br /><br />

<img src="assets/svg/stack-layers.svg?v=${V}" width="100%" alt="Stack de Producción — 24 módulos en 3 capas" />

<br /><br />

<a href="${profile.portfolioUrl}/proyectos"><img src="assets/svg/systems-header.svg?v=${V}" width="100%" alt="07 Sistemas End-to-End" /></a>

<br />

<a href="${profile.flagship.url}"><img src="assets/svg/sys-flagship.svg?v=${V}" width="100%" alt="${esc(profile.flagship.title)}" /></a>

${sysRows.join('\n\n')}

<br /><br />

<img src="assets/svg/github-telemetry.svg?v=${V}" width="100%" alt="Telemetría de Ingeniería GitHub" />

<br /><br />

<a href="${profile.portfolioUrl}/"><img src="assets/svg/footer.svg?v=${V}" width="100%" alt="${esc(profile.fullName)} — ${esc(portfolioHost)}" /></a>

</div>
`;

fs.writeFileSync(path.join(ROOT, 'README.md'), readme, 'utf8');
console.log(`PROFILE_BUILT_OK theme="${theme.name}"`);
