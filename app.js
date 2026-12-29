'use strict';

// ── DOM References ───────────────────────────────────────────────────
const desktop = document.getElementById('desktop');
const desktopSurface = document.getElementById('desktopSurface');
const desktopIcons = document.getElementById('desktopIcons');
const selectionBox = document.getElementById('selectionBox');
const windows = document.getElementById('windows');
const snapPreview = document.getElementById('snapPreview');
const dock = document.getElementById('dock');
const spotlight = document.getElementById('spotlight');
const spotlightInput = document.getElementById('spotlightInput');
const spotlightResults = document.getElementById('spotlightResults');
const contextMenu = document.getElementById('contextMenu');
const controlCenter = document.getElementById('controlCenter');
const notificationCenter = document.getElementById('notificationCenter');
const missionControl = document.getElementById('missionControl');
const lockScreen = document.getElementById('lockScreen');
const appleMenu = document.getElementById('appleMenu');
const appName = document.getElementById('appName');
const appleMenuButton = document.getElementById('appleMenuButton');
const controlButton = document.getElementById('controlButton');
const clockButton = document.getElementById('clockButton');
const spotlightButton = document.getElementById('spotlightButton');
const missionControlButton = document.getElementById('missionControlButton');
const windowMenuList = document.getElementById('windowMenuList');

// ── Constants & Metadata ─────────────────────────────────────────────
const OS_VERSION = '2.0.0';
const OS_CODENAME = 'Sequoia Web';
const HOME_PATH = '/Users/prashanth';
const TRASH_PATH = '/Users/prashanth/.Trash';
const DESKTOP_PATH = '/Users/prashanth/Desktop';

const WALLPAPERS = [
  { id: 'sonoma', name: 'Sonoma' },
  { id: 'ventura', name: 'Ventura' },
  { id: 'monterey', name: 'Monterey' },
  { id: 'sequoia', name: 'Sequoia' },
  { id: 'aurora', name: 'Aurora' },
  { id: 'graphite', name: 'Graphite' }
];

const ACCENTS = [
  { id: 'blue', name: 'Blue', hex: '#0a84ff', soft: 'rgba(10, 132, 255, 0.16)' },
  { id: 'purple', name: 'Purple', hex: '#a855f7', soft: 'rgba(168, 85, 247, 0.18)' },
  { id: 'pink', name: 'Pink', hex: '#ec4899', soft: 'rgba(236, 72, 153, 0.18)' },
  { id: 'orange', name: 'Orange', hex: '#f97316', soft: 'rgba(249, 115, 22, 0.18)' },
  { id: 'green', name: 'Green', hex: '#22c55e', soft: 'rgba(34, 197, 94, 0.18)' },
  { id: 'teal', name: 'Teal', hex: '#14b8a6', soft: 'rgba(20, 184, 166, 0.18)' }
];

const APP_INFO = {
  finder: { title: 'Finder', width: 760, height: 470 },
  notes: { title: 'Notes', width: 720, height: 470 },
  terminal: { title: 'Terminal', width: 680, height: 420 },
  calculator: { title: 'Calculator', width: 310, height: 460 },
  settings: { title: 'System Settings', width: 720, height: 490 },
  about: { title: 'About This Mac', width: 520, height: 400 }
};

const BAR_MENUS = [
  { buttonId: 'fileMenuButton', menuId: 'fileMenu' },
  { buttonId: 'editMenuButton', menuId: 'editMenu' },
  { buttonId: 'viewMenuButton', menuId: 'viewMenu' },
  { buttonId: 'goMenuButton', menuId: 'goMenu' },
  { buttonId: 'windowMenuButton', menuId: 'windowMenu' },
  { buttonId: 'helpMenuButton', menuId: 'helpMenu' }
];

// ── Inline SVG Icons (Cross-Platform) ────────────────────────────────
const ICONS = {
  apple: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.36 1.43c0 1.14-.42 2.2-1.15 3-.81.89-2.06 1.58-3.17 1.49-.14-1.1.4-2.25 1.12-3.02.8-.87 2.13-1.51 3.2-1.47zm4.32 15.65c-.38.88-.83 1.7-1.36 2.47-.72 1.02-1.31 1.73-1.76 2.12-.7.65-1.46.98-2.26 1-.58 0-1.28-.17-2.09-.5-.82-.34-1.57-.5-2.26-.5-.72 0-1.49.16-2.32.5-.83.33-1.5.51-2 .53-.77.03-1.54-.31-2.31-1.03-.49-.43-1.1-1.16-1.84-2.19-.79-1.1-1.44-2.38-1.95-3.83-.54-1.57-.81-3.09-.81-4.56 0-1.69.42-3.14 1.27-4.37.84-1.21 1.96-1.83 3.36-1.85.66 0 1.52.2 2.59.6 1.06.4 1.75.6 2.05.6.22 0 .97-.24 2.26-.71 1.22-.44 2.25-.62 3.1-.55 2.29.18 4.01 1.09 5.16 2.71-2.05 1.24-3.06 2.98-3.04 5.21.02 1.74.65 3.18 1.89 4.33.56.53 1.19.95 1.88 1.24-.15.44-.31.86-.48 1.27z"/></svg>',
  finder: '<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="fiBg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#38bdf8"/><stop offset="1" stop-color="#1d4ed8"/></linearGradient></defs><rect width="64" height="64" rx="14" fill="url(#fiBg)"/><path d="M32 0h18a14 14 0 0 1 14 14v36a14 14 0 0 1-14 14H32c-5-14-5-34 0-64z" fill="#e0f2fe"/><rect x="19" y="21" width="4" height="9" rx="2" fill="#0f172a"/><rect x="41" y="21" width="4" height="9" rx="2" fill="#0f172a"/><path d="M32 18c-3 10-3 16 1 19h5" fill="none" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round"/><path d="M18 42c8 7 20 7 28 0" fill="none" stroke="#0f172a" stroke-width="2.8" stroke-linecap="round"/></svg>',
  notes: '<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#fffdf5"/><rect width="64" height="17" rx="14" fill="#fbbf24"/><rect y="10" width="64" height="7" fill="#f59e0b"/><path d="M12 28h40M12 38h40M12 48h28" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round"/></svg>',
  terminal: '<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="tmBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#334155"/><stop offset="1" stop-color="#0f172a"/></linearGradient></defs><rect width="64" height="64" rx="14" fill="url(#tmBg)"/><rect x="3" y="3" width="58" height="58" rx="11" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="1.5"/><path d="M16 23l11 9-11 9M31 41h16" fill="none" stroke="#56d364" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  calculator: '<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#27272a"/><rect x="10" y="9" width="44" height="13" rx="4" fill="#a1a1aa"/><rect x="10" y="27" width="12" height="12" rx="3" fill="#52525b"/><rect x="26" y="27" width="12" height="12" rx="3" fill="#52525b"/><rect x="42" y="27" width="12" height="12" rx="3" fill="#f97316"/><rect x="10" y="43" width="12" height="12" rx="3" fill="#52525b"/><rect x="26" y="43" width="12" height="12" rx="3" fill="#52525b"/><rect x="42" y="43" width="12" height="12" rx="3" fill="#f97316"/></svg>',
  settings: '<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="stBg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#94a3b8"/><stop offset="1" stop-color="#475569"/></linearGradient></defs><rect width="64" height="64" rx="14" fill="url(#stBg)"/><circle cx="32" cy="32" r="14" fill="none" stroke="#f8fafc" stroke-width="6" stroke-dasharray="6 4.8"/><circle cx="32" cy="32" r="9" fill="#1e293b"/><circle cx="32" cy="32" r="4" fill="#cbd5e1"/></svg>',
  about: '<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="abBg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e2e8f0"/><stop offset="1" stop-color="#94a3b8"/></linearGradient></defs><rect width="64" height="64" rx="14" fill="url(#abBg)"/><path fill="#334155" d="M39.5 19.2c1.5-1.8 2.5-4.3 2.2-6.8-2.2.1-4.8 1.5-6.4 3.3-1.4 1.6-2.6 4.2-2.3 6.6 2.5.2 5-1.2 6.5-3.1zm4.8 15.6c0-4.4 3.6-6.5 3.8-6.6-2.1-3-5.3-3.4-6.4-3.5-2.7-.3-5.3 1.6-6.7 1.6-1.4 0-3.5-1.6-5.8-1.5-3 0-5.7 1.7-7.2 4.4-3.1 5.3-.8 13.2 2.2 17.5 1.5 2.1 3.2 4.5 5.5 4.4 2.2-.1 3-1.4 5.7-1.4 2.6 0 3.4 1.4 5.7 1.4 2.4 0 3.9-2.1 5.3-4.2 1.7-2.4 2.4-4.8 2.4-4.9-.1-.1-4.5-1.7-4.5-7.2z"/></svg>',
  trashEmpty: '<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="trBg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e2e8f0"/><stop offset="1" stop-color="#94a3b8"/></linearGradient></defs><rect width="64" height="64" rx="14" fill="url(#trBg)"/><path d="M18 22h28l-3 30a4 4 0 0 1-4 3.6H25a4 4 0 0 1-4-3.6L18 22z" fill="rgba(255,255,255,0.65)" stroke="#475569" stroke-width="2.5"/><path d="M15 18h34M26 14h12" stroke="#475569" stroke-width="3" stroke-linecap="round"/><path d="M27 28v19M32 28v19M37 28v19" stroke="#64748b" stroke-width="2.2" stroke-linecap="round"/></svg>',
  trashFull: '<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="trfBg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#cbd5e1"/><stop offset="1" stop-color="#64748b"/></linearGradient></defs><rect width="64" height="64" rx="14" fill="url(#trfBg)"/><path d="M21 20l5-7 7 5 6-4 5 7" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/><path d="M18 22h28l-3 30a4 4 0 0 1-4 3.6H25a4 4 0 0 1-4-3.6L18 22z" fill="rgba(255,255,255,0.82)" stroke="#334155" stroke-width="2.5"/><path d="M15 20h34" stroke="#334155" stroke-width="3" stroke-linecap="round"/><path d="M25 32h14l-1 13H26z" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/></svg>',
  folder: '<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="fdG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#60a5fa"/><stop offset="1" stop-color="#2563eb"/></linearGradient></defs><path d="M6 16a5 5 0 0 1 5-5h14l5 6h23a5 5 0 0 1 5 5v26a6 6 0 0 1-6 6H12a6 6 0 0 1-6-6V16z" fill="url(#fdG)"/><rect x="6" y="21" width="52" height="5" fill="rgba(255,255,255,0.22)"/></svg>',
  file: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M14 6h24l14 14v34a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4V10a4 4 0 0 1 4-4z" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/><path d="M38 6v14h14" fill="#e2e8f0"/><path d="M18 30h24M18 38h24M18 46h16" stroke="#94a3b8" stroke-width="2.6" stroke-linecap="round"/></svg>',
  pdf: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M14 6h24l14 14v34a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4V10a4 4 0 0 1 4-4z" fill="#fff1f2" stroke="#fda4af" stroke-width="2"/><path d="M38 6v14h14" fill="#fecdd3"/><rect x="16" y="32" width="32" height="14" rx="3" fill="#e11d48"/><text x="32" y="42.5" text-anchor="middle" fill="#fff" font-size="10" font-weight="700" font-family="sans-serif">PDF</text></svg>',
  theme: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor"/></svg>',
  wallpaper: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M4 17l5-5 4 4 3-3 4 4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
  math: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4" fill="#f97316"/><path d="M7 9h6M10 6v6M7 16h10M7 19h10" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>'
};

// ── State & Persistence ──────────────────────────────────────────────
let zTop = 100;
let windowCounter = 0;
let spotlightSelectedIndex = 0;
let spotlightReturnFocus = null;
let contextMenuReturnFocus = null;
let settingsActiveTab = 'appearance';
let notifications = [];
let vfs = null;
let finderInstances = [];

function getStoredValue(key) {
  try {
    return localStorage.getItem(key);
  } catch (error) {
    console.warn(`Unable to read "${key}" from browser storage.`, error);
    return null;
  }
}

function setStoredValue(key, value) {
  try {
    localStorage.setItem(key, value);
    return true;
  } catch (error) {
    console.warn(`Unable to save "${key}" to browser storage.`, error);
    return false;
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>'"]/g, char => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char]
  ));
}

function genId(prefix) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

// ── Settings Manager ─────────────────────────────────────────────────
const DEFAULT_SETTINGS = {
  themeMode: 'light', // light | dark | auto
  accent: 'blue',
  wallpaper: 'sonoma',
  dockSize: 52,
  dockMagnify: true,
  dockBounce: true,
  brightness: 100,
  wifi: true,
  bluetooth: true,
  dnd: false
};

function loadSettings() {
  const raw = getStoredValue('mac-settings-v1');
  const merged = { ...DEFAULT_SETTINGS };
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') Object.assign(merged, parsed);
    } catch (error) {
      console.warn('Invalid settings JSON, resetting defaults.', error);
    }
  } else {
    const oldTheme = getStoredValue('mac-theme');
    if (oldTheme === 'dark' || oldTheme === 'light') merged.themeMode = oldTheme;
    const oldWp = getStoredValue('mac-wallpaper');
    if (WALLPAPERS.some(w => w.id === oldWp)) merged.wallpaper = oldWp;
  }
  return merged;
}

const settings = loadSettings();

function saveSettings() {
  setStoredValue('mac-settings-v1', JSON.stringify(settings));
}

const darkMediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

function isEffectiveDark() {
  if (settings.themeMode === 'auto') return darkMediaQuery.matches;
  return settings.themeMode === 'dark';
}

function applyTheme() {
  const dark = isEffectiveDark();
  document.body.classList.toggle('dark', dark);
  const label = settings.themeMode === 'auto' ? `Auto (${dark ? 'Dark' : 'Light'})` : (dark ? 'Dark' : 'Light');
  const appearanceLabel = document.getElementById('appearanceLabel');
  if (appearanceLabel) appearanceLabel.textContent = label;
  // Live-update About This Mac appearance field
  document.querySelectorAll('.about-appearance-value').forEach(el => {
    el.textContent = label;
  });
}

function applyAccent() {
  const accent = ACCENTS.find(a => a.id === settings.accent) || ACCENTS[0];
  document.documentElement.style.setProperty('--accent', accent.hex);
  document.documentElement.style.setProperty('--accent-soft', accent.soft);
}

function applyWallpaper() {
  WALLPAPERS.forEach(wp => desktop.classList.remove(`wallpaper-${wp.id}`));
  const current = WALLPAPERS.find(w => w.id === settings.wallpaper) || WALLPAPERS[0];
  settings.wallpaper = current.id;
  desktop.classList.add(`wallpaper-${current.id}`);
  const nameLabel = document.getElementById('wallpaperNameLabel');
  if (nameLabel) nameLabel.textContent = current.name;
  document.querySelectorAll('.wp-swatch, .wp-card').forEach(el => {
    el.classList.toggle('active', el.dataset.wp === current.id);
  });
}

function applyDockSettings() {
  const size = Math.max(40, Math.min(68, Number(settings.dockSize) || 52));
  settings.dockSize = size;
  document.documentElement.style.setProperty('--dock-size', `${size}px`);
}

function applyBrightness() {
  const val = Math.max(45, Math.min(100, Number(settings.brightness) || 100));
  settings.brightness = val;
  const dim = ((100 - val) / 100) * 0.85;
  document.documentElement.style.setProperty('--brightness-dim', String(dim.toFixed(3)));
  const slider = document.getElementById('brightnessSlider');
  if (slider) slider.value = String(val);
  const label = document.getElementById('brightnessValue');
  if (label) label.textContent = `${val}%`;
}

function applyConnectivity() {
  const wifiToggle = document.getElementById('wifiToggle');
  const btToggle = document.getElementById('btToggle');
  const dndToggle = document.getElementById('dndToggle');
  if (wifiToggle) {
    wifiToggle.classList.toggle('active', settings.wifi);
    wifiToggle.setAttribute('aria-pressed', String(settings.wifi));
    document.getElementById('wifiLabel').textContent = settings.wifi ? 'Home Network' : 'Off';
  }
  if (btToggle) {
    btToggle.classList.toggle('active', settings.bluetooth);
    btToggle.setAttribute('aria-pressed', String(settings.bluetooth));
    document.getElementById('btLabel').textContent = settings.bluetooth ? 'On' : 'Off';
  }
  if (dndToggle) {
    dndToggle.classList.toggle('active', settings.dnd);
    dndToggle.setAttribute('aria-pressed', String(settings.dnd));
    document.getElementById('dndLabel').textContent = settings.dnd ? 'Do Not Disturb' : 'Off';
  }
}

function setThemeMode(mode) {
  settings.themeMode = mode;
  saveSettings();
  applyTheme();
}

function toggleTheme() {
  const next = isEffectiveDark() ? 'light' : 'dark';
  setThemeMode(next);
  pushNotification('Appearance', `Switched to ${next === 'dark' ? 'Dark' : 'Light'} Mode`);
}

function setWallpaper(id) {
  if (!WALLPAPERS.some(w => w.id === id)) return;
  settings.wallpaper = id;
  saveSettings();
  applyWallpaper();
  const wp = WALLPAPERS.find(w => w.id === id);
  showToast(`Wallpaper changed to ${wp.name}`);
}

function cycleWallpaper() {
  const idx = WALLPAPERS.findIndex(w => w.id === settings.wallpaper);
  const next = WALLPAPERS[(idx + 1) % WALLPAPERS.length];
  setWallpaper(next.id);
}

darkMediaQuery.addEventListener('change', () => {
  if (settings.themeMode === 'auto') applyTheme();
});

// ── Notifications & Toast ────────────────────────────────────────────
function showToast(message) {
  if (settings.dnd) return;
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove('show'), 2100);
}

function pushNotification(title, message) {
  notifications.unshift({
    id: genId('n'),
    title,
    message,
    time: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
  });
  notifications = notifications.slice(0, 20);
  renderNotificationCenter();
  showToast(`${title} — ${message}`);
}

// ── Shared Virtual Filesystem (VFS) ──────────────────────────────────
function createDefaultVfs() {
  const now = new Date().toISOString();
  const nodes = {
    root: { id: 'root', name: '', type: 'folder', parentId: null, createdAt: now, updatedAt: now },
    users: { id: 'users', name: 'Users', type: 'folder', parentId: 'root', createdAt: now, updatedAt: now },
    home: { id: 'home', name: 'prashanth', type: 'folder', parentId: 'users', createdAt: now, updatedAt: now },
    desktop: { id: 'desktop', name: 'Desktop', type: 'folder', parentId: 'home', createdAt: now, updatedAt: now },
    documents: { id: 'documents', name: 'Documents', type: 'folder', parentId: 'home', createdAt: now, updatedAt: now },
    downloads: { id: 'downloads', name: 'Downloads', type: 'folder', parentId: 'home', createdAt: now, updatedAt: now },
    projects: { id: 'projects', name: 'Projects', type: 'folder', parentId: 'home', createdAt: now, updatedAt: now },
    trash: { id: 'trash', name: '.Trash', type: 'folder', parentId: 'home', createdAt: now, updatedAt: now },
    f_welcome: {
      id: 'f_welcome',
      name: 'Welcome.txt',
      type: 'file',
      parentId: 'documents',
      content: 'Welcome to macOS Desktop 2.0!\n\nThis file lives inside a shared Virtual Filesystem persisted in localStorage.\nTry editing it in Notes or reading it from Terminal with:\n  cat ~/Documents/Welcome.txt',
      createdAt: now,
      updatedAt: now
    },
    f_readme: {
      id: 'f_readme',
      name: 'Read me.pdf',
      type: 'file',
      parentId: 'documents',
      content: 'macOS Web 2.0 Quick Guide\n\nShortcuts:\n- Cmd/Ctrl+K: Spotlight Search (supports math!)\n- Cmd/Ctrl+D: Toggle Dark Mode\n- Cmd/Ctrl+W: Close Window\n- Cmd/Ctrl+M: Minimize Window\n- F3: Mission Control\n- Ctrl+Cmd+L: Lock Screen',
      createdAt: now,
      updatedAt: now
    },
    f_notes_md: {
      id: 'f_notes_md',
      name: 'Roadmap.md',
      type: 'file',
      parentId: 'projects',
      content: '# macOS Web Roadmap\n\n- **Shared VFS** across Finder, Desktop & Terminal\n- **Window Resizing & Edge Snapping**\n- **Dock Magnification**\n- **System Settings & Software Update**\n\nRun `neofetch` in Terminal to inspect system stats!',
      createdAt: now,
      updatedAt: now
    },
    d_portfolio: { id: 'd_portfolio', name: 'Portfolio', type: 'folder', parentId: 'projects', createdAt: now, updatedAt: now },
    d_experiments: { id: 'd_experiments', name: 'Experiments', type: 'folder', parentId: 'projects', createdAt: now, updatedAt: now },
    d_archive: { id: 'd_archive', name: 'Archive', type: 'folder', parentId: 'downloads', createdAt: now, updatedAt: now }
  };
  return { nodes };
}

function loadVfs() {
  const raw = getStoredValue('mac-vfs-v1');
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.nodes && parsed.nodes.root && parsed.nodes.home && parsed.nodes.desktop && parsed.nodes.trash) {
        return parsed;
      }
    } catch (error) {
      console.warn('Invalid VFS in storage, recreating default.', error);
    }
  }
  const fresh = createDefaultVfs();
  setStoredValue('mac-vfs-v1', JSON.stringify(fresh));
  return fresh;
}

vfs = loadVfs();

function saveVfs() {
  setStoredValue('mac-vfs-v1', JSON.stringify(vfs));
  renderDesktopIcons();
  updateTrashIcon();
  finderInstances.forEach(fn => fn());
  updateNcStats();
}

function vfsChildren(folderId) {
  return Object.values(vfs.nodes)
    .filter(n => n.parentId === folderId)
    .sort((a, b) => {
      if (a.type !== b.type) return a.type === 'folder' ? -1 : 1;
      return a.name.localeCompare(b.name);
    });
}

function vfsGetPath(nodeId) {
  if (!nodeId || !vfs.nodes[nodeId]) return '/';
  if (nodeId === 'root') return '/';
  const parts = [];
  let cur = vfs.nodes[nodeId];
  while (cur && cur.id !== 'root') {
    parts.unshift(cur.name);
    cur = cur.parentId ? vfs.nodes[cur.parentId] : null;
  }
  return `/${parts.join('/')}`;
}

function vfsResolvePath(inputPath, cwdId = 'home') {
  const raw = String(inputPath || '').trim();
  if (!raw) return vfs.nodes[cwdId] || vfs.nodes.home;
  let pathStr = raw;
  if (pathStr === '~' || pathStr.startsWith('~/')) {
    pathStr = HOME_PATH + pathStr.slice(1);
  }
  let cur = pathStr.startsWith('/') ? vfs.nodes.root : (vfs.nodes[cwdId] || vfs.nodes.home);
  const parts = pathStr.split('/').filter(Boolean);
  for (const part of parts) {
    if (part === '.') continue;
    if (part === '..') {
      cur = cur.parentId ? vfs.nodes[cur.parentId] : cur;
      continue;
    }
    const next = Object.values(vfs.nodes).find(n => n.parentId === cur.id && n.name === part);
    if (!next) return null;
    cur = next;
  }
  return cur;
}

function vfsUniqueName(parentId, desired) {
  const existing = new Set(vfsChildren(parentId).map(n => n.name));
  if (!existing.has(desired)) return desired;
  const dot = desired.lastIndexOf('.');
  const base = dot > 0 ? desired.slice(0, dot) : desired;
  const ext = dot > 0 ? desired.slice(dot) : '';
  let i = 2;
  while (existing.has(`${base} ${i}${ext}`)) i++;
  return `${base} ${i}${ext}`;
}

function vfsCreateFolder(parentId, name = 'Untitled Folder') {
  const finalName = vfsUniqueName(parentId, name.trim() || 'Untitled Folder');
  const now = new Date().toISOString();
  const node = { id: genId('d'), name: finalName, type: 'folder', parentId, createdAt: now, updatedAt: now };
  vfs.nodes[node.id] = node;
  saveVfs();
  return node;
}

function vfsCreateFile(parentId, name = 'Untitled.txt', content = '') {
  const finalName = vfsUniqueName(parentId, name.trim() || 'Untitled.txt');
  const now = new Date().toISOString();
  const node = { id: genId('f'), name: finalName, type: 'file', parentId, content, createdAt: now, updatedAt: now };
  vfs.nodes[node.id] = node;
  saveVfs();
  return node;
}

function vfsRename(nodeId, newName) {
  const node = vfs.nodes[nodeId];
  if (!node || !newName.trim() || newName.includes('/')) return false;
  const clean = newName.trim();
  const clash = vfsChildren(node.parentId).some(n => n.name === clean && n.id !== nodeId);
  if (clash) return false;
  node.name = clean;
  node.updatedAt = new Date().toISOString();
  saveVfs();
  return true;
}

function vfsTrash(nodeId) {
  const node = vfs.nodes[nodeId];
  if (!node || ['root', 'users', 'home', 'desktop', 'documents', 'downloads', 'projects', 'trash'].includes(nodeId)) return false;
  node.trashedFrom = node.parentId;
  node.parentId = 'trash';
  node.updatedAt = new Date().toISOString();
  saveVfs();
  return true;
}

function vfsRestore(nodeId) {
  const node = vfs.nodes[nodeId];
  if (!node || node.parentId !== 'trash') return false;
  const dest = node.trashedFrom && vfs.nodes[node.trashedFrom] ? node.trashedFrom : 'desktop';
  node.name = vfsUniqueName(dest, node.name);
  node.parentId = dest;
  delete node.trashedFrom;
  node.updatedAt = new Date().toISOString();
  saveVfs();
  return true;
}

function vfsDeleteForever(nodeId) {
  const node = vfs.nodes[nodeId];
  if (!node) return;
  if (node.type === 'folder') {
    vfsChildren(nodeId).forEach(child => vfsDeleteForever(child.id));
  }
  delete vfs.nodes[nodeId];
}

function vfsEmptyTrash() {
  vfsChildren('trash').forEach(child => vfsDeleteForever(child.id));
  saveVfs();
}

function isTrashEmpty() {
  return vfsChildren('trash').length === 0;
}

function fileIconSvg(node) {
  if (node.type === 'folder') return ICONS.folder;
  if (node.name.toLowerCase().endsWith('.pdf')) return ICONS.pdf;
  return ICONS.file;
}

// ── Safe Math Evaluator (No eval / Function) ─────────────────────────
function safeEvalMath(expr) {
  const cleaned = String(expr || '').trim();
  if (!/^[0-9+\-*/().^%\s]+$/.test(cleaned) || !/[0-9]/.test(cleaned)) return null;
  if (!/[+\-*/^%]/.test(cleaned)) return null;
  const tokens = cleaned.match(/\d*\.?\d+|[+\-*/().^%]/g);
  if (!tokens || !tokens.length) return null;
  let pos = 0;

  function peek() { return tokens[pos]; }
  function consume() { return tokens[pos++]; }

  function parseExpression() {
    let val = parseTerm();
    while (peek() === '+' || peek() === '-') {
      const op = consume();
      const right = parseTerm();
      val = op === '+' ? val + right : val - right;
    }
    return val;
  }

  function parseTerm() {
    let val = parsePower();
    while (peek() === '*' || peek() === '/' || peek() === '%') {
      const op = consume();
      const right = parsePower();
      if (op === '*') val *= right;
      else if (op === '/') {
        if (right === 0) return NaN;
        val /= right;
      } else {
        if (right === 0) return NaN;
        val %= right;
      }
    }
    return val;
  }

  function parsePower() {
    let val = parseUnary();
    if (peek() === '^') {
      consume();
      val = Math.pow(val, parsePower());
    }
    return val;
  }

  function parseUnary() {
    if (peek() === '-') { consume(); return -parseUnary(); }
    if (peek() === '+') { consume(); return parseUnary(); }
    return parsePrimary();
  }

  function parsePrimary() {
    const tok = peek();
    if (tok === '(') {
      consume();
      const val = parseExpression();
      if (consume() !== ')') return NaN;
      return val;
    }
    if (tok !== undefined && /^\d*\.?\d+$/.test(tok)) {
      consume();
      return Number(tok);
    }
    return NaN;
  }

  const result = parseExpression();
  if (pos !== tokens.length || !Number.isFinite(result)) return null;
  return Number(result.toPrecision(10));
}

// ── Clock & Notification Center ──────────────────────────────────────
function updateClock() {
  const now = new Date();
  document.getElementById('clock').textContent = now.toLocaleString([], {
    weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit'
  }).replace(',', '');
  const lockClock = document.getElementById('lockClock');
  const lockDate = document.getElementById('lockDate');
  if (lockClock) lockClock.textContent = now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', hour12: false });
  if (lockDate) lockDate.textContent = now.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' });
}
updateClock();
setInterval(updateClock, 1000);

function renderCalendarWidget() {
  const now = new Date();
  document.getElementById('ncWeekday').textContent = now.toLocaleDateString([], { weekday: 'long' });
  document.getElementById('ncDate').textContent = now.toLocaleDateString([], { month: 'long', day: 'numeric' });
  const year = now.getFullYear();
  const month = now.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = now.getDate();
  const dows = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
  const cells = dows.map(d => `<div class="cal-dow">${d}</div>`);
  for (let i = 0; i < firstDay; i++) cells.push('<div class="cal-day empty">0</div>');
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push(`<div class="cal-day${d === today ? ' today' : ''}">${d}</div>`);
  }
  document.getElementById('ncCalendar').innerHTML =
    `<div class="cal-title">${escapeHtml(now.toLocaleDateString([], { month: 'long', year: 'numeric' }))}</div><div class="cal-grid">${cells.join('')}</div>`;
}

function updateNcStats() {
  const statsEl = document.getElementById('ncStats');
  if (!statsEl) return;
  const openCount = document.querySelectorAll('.window').length;
  const vfsCount = Object.keys(vfs.nodes).length - 8;
  statsEl.innerHTML = `
    <div class="nc-stat-card"><strong>${openCount}</strong><small>Open Windows</small></div>
    <div class="nc-stat-card"><strong>${Math.max(0, vfsCount)}</strong><small>Saved Files/Folders</small></div>`;
}

function renderNotificationCenter() {
  renderCalendarWidget();
  updateNcStats();
  const listEl = document.getElementById('ncList');
  if (!notifications.length) {
    listEl.innerHTML = '<div class="nc-empty">No new notifications</div>';
    return;
  }
  listEl.innerHTML = notifications.map(n => `
    <div class="nc-item">
      <div class="nc-item-top"><strong>${escapeHtml(n.title)}</strong><time>${escapeHtml(n.time)}</time></div>
      <p>${escapeHtml(n.message)}</p>
    </div>`).join('');
}

// ── Dock Manager (SVG Icons + Magnification + Bounce + Trash) ────────
const DOCK_APPS = [
  { id: 'finder', label: 'Finder' },
  { id: 'notes', label: 'Notes' },
  { id: 'terminal', label: 'Terminal' },
  { id: 'calculator', label: 'Calculator' },
  { id: 'settings', label: 'System Settings' },
  { id: 'about', label: 'About This Mac' }
];

function renderDock() {
  dock.innerHTML = DOCK_APPS.map(app => `
    <button class="dock-item" data-app="${app.id}" data-label="${app.label}" aria-label="${app.label}">
      <span class="dock-icon">${ICONS[app.id]}</span>
      <span class="dock-dot"></span>
    </button>`).join('')
    + '<div class="dock-divider" aria-hidden="true"></div>'
    + `<button class="dock-item" data-app="trash" data-label="Trash" aria-label="Trash">
        <span class="dock-icon" id="trashDockIcon">${isTrashEmpty() ? ICONS.trashEmpty : ICONS.trashFull}</span>
        <span class="dock-dot"></span>
       </button>`;

  dock.querySelectorAll('.dock-item').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.app;
      if (id === 'trash') {
        openFinderAt(TRASH_PATH);
        return;
      }
      if (settings.dockBounce) {
        btn.classList.remove('bouncing');
        void btn.offsetWidth;
        btn.classList.add('bouncing');
      }
      openApp(id);
    });
  });

  dock.addEventListener('pointermove', event => {
    if (!settings.dockMagnify) return;
    const items = dock.querySelectorAll('.dock-item');
    items.forEach(item => {
      const rect = item.getBoundingClientRect();
      const center = rect.left + rect.width / 2;
      const dist = Math.abs(event.clientX - center);
      const scale = Math.max(1, 1.48 - dist / 150);
      const lift = (scale - 1) * 26;
      item.style.transform = `translateY(${-lift.toFixed(1)}px) scale(${scale.toFixed(3)})`;
    });
  });

  dock.addEventListener('pointerleave', () => {
    dock.querySelectorAll('.dock-item').forEach(item => {
      item.style.transform = '';
    });
  });
}

function updateTrashIcon() {
  const el = document.getElementById('trashDockIcon');
  if (el) el.innerHTML = isTrashEmpty() ? ICONS.trashEmpty : ICONS.trashFull;
}

// ── Desktop Icons & Marquee Selection ────────────────────────────────
function renderDesktopIcons() {
  const pinned = [
    { kind: 'app', app: 'finder', label: 'Macintosh HD', icon: ICONS.finder },
    { kind: 'app', app: 'notes', label: 'Quick Note', icon: ICONS.notes },
    { kind: 'app', app: 'terminal', label: 'Terminal', icon: ICONS.terminal }
  ];
  const vfsItems = vfsChildren('desktop').map(node => ({
    kind: 'vfs',
    nodeId: node.id,
    label: node.name,
    icon: fileIconSvg(node)
  }));
  const all = [...pinned, ...vfsItems];
  desktopIcons.innerHTML = all.map(item => `
    <button class="desktop-icon" ${item.kind === 'app' ? `data-app="${item.app}"` : `data-node-id="${item.nodeId}"`}>
      <span class="icon">${item.icon}</span>
      <span>${escapeHtml(item.label)}</span>
    </button>`).join('');

  desktopIcons.querySelectorAll('.desktop-icon').forEach(el => {
    el.addEventListener('click', event => {
      event.stopPropagation();
      if (!event.shiftKey) desktopIcons.querySelectorAll('.desktop-icon').forEach(x => x.classList.remove('selected'));
      el.classList.add('selected');
      if (event.detail === 0) activateDesktopIcon(el);
    });
    el.addEventListener('dblclick', () => activateDesktopIcon(el));
  });
}

function activateDesktopIcon(el) {
  if (el.dataset.app) {
    openApp(el.dataset.app);
    return;
  }
  const node = vfs.nodes[el.dataset.nodeId];
  if (!node) return;
  if (node.type === 'folder') openFinderAt(vfsGetPath(node.id));
  else openVfsFile(node.id);
}

let marqueeState = null;
desktopSurface.addEventListener('pointerdown', event => {
  if (event.button !== 0 || event.target.closest('.desktop-icon')) return;
  desktopIcons.querySelectorAll('.desktop-icon').forEach(x => x.classList.remove('selected'));
  const rect = desktopSurface.getBoundingClientRect();
  marqueeState = {
    startX: event.clientX - rect.left,
    startY: event.clientY - rect.top
  };
  selectionBox.style.display = 'block';
  selectionBox.style.left = `${marqueeState.startX}px`;
  selectionBox.style.top = `${marqueeState.startY}px`;
  selectionBox.style.width = '0px';
  selectionBox.style.height = '0px';
});

window.addEventListener('pointermove', event => {
  if (!marqueeState) return;
  const rect = desktopSurface.getBoundingClientRect();
  const x = Math.max(0, Math.min(rect.width, event.clientX - rect.left));
  const y = Math.max(0, Math.min(rect.height, event.clientY - rect.top));
  const left = Math.min(x, marqueeState.startX);
  const top = Math.min(y, marqueeState.startY);
  const width = Math.abs(x - marqueeState.startX);
  const height = Math.abs(y - marqueeState.startY);
  selectionBox.style.left = `${left}px`;
  selectionBox.style.top = `${top}px`;
  selectionBox.style.width = `${width}px`;
  selectionBox.style.height = `${height}px`;
  const boxRect = selectionBox.getBoundingClientRect();
  desktopIcons.querySelectorAll('.desktop-icon').forEach(icon => {
    const ir = icon.getBoundingClientRect();
    const hit = !(ir.right < boxRect.left || ir.left > boxRect.right || ir.bottom < boxRect.top || ir.top > boxRect.bottom);
    icon.classList.toggle('selected', hit);
  });
});

window.addEventListener('pointerup', () => {
  if (!marqueeState) return;
  marqueeState = null;
  selectionBox.style.display = 'none';
});

// ── Menus, Control Center, Notification Center ───────────────────────
function closeBarMenus(except) {
  BAR_MENUS.forEach(({ buttonId, menuId }) => {
    const btn = document.getElementById(buttonId);
    const menu = document.getElementById(menuId);
    if (menu === except) return;
    menu.classList.remove('open');
    menu.setAttribute('aria-hidden', 'true');
    btn.setAttribute('aria-expanded', 'false');
  });
}

function closeNotificationCenter() {
  notificationCenter.classList.remove('open');
  notificationCenter.setAttribute('aria-hidden', 'true');
  notificationCenter.inert = true;
  clockButton.setAttribute('aria-expanded', 'false');
}

function closeMenus() {
  const activeMenu = [appleMenu, controlCenter, contextMenu].find(menu => menu.contains(document.activeElement));
  if (activeMenu) {
    const focusTarget = activeMenu === appleMenu ? appleMenuButton
      : activeMenu === controlCenter ? controlButton : contextMenuReturnFocus;
    focusTarget?.focus();
  }
  appleMenu.classList.remove('open');
  appleMenu.setAttribute('aria-hidden', 'true');
  appleMenuButton.setAttribute('aria-expanded', 'false');
  controlCenter.classList.remove('open');
  controlCenter.setAttribute('aria-hidden', 'true');
  controlButton.setAttribute('aria-expanded', 'false');
  contextMenu.classList.remove('open');
  contextMenu.setAttribute('aria-hidden', 'true');
  closeBarMenus(null);
  closeNotificationCenter();
}

appleMenuButton.addEventListener('click', event => {
  event.stopPropagation();
  const isOpen = appleMenu.classList.contains('open');
  closeMenus();
  if (!isOpen) {
    appleMenu.classList.add('open');
    appleMenu.setAttribute('aria-hidden', 'false');
    appleMenuButton.setAttribute('aria-expanded', 'true');
  }
});

controlButton.addEventListener('click', event => {
  event.stopPropagation();
  const isOpen = controlCenter.classList.contains('open');
  closeMenus();
  if (!isOpen) {
    controlCenter.classList.add('open');
    controlCenter.setAttribute('aria-hidden', 'false');
    controlButton.setAttribute('aria-expanded', 'true');
  }
});

clockButton.addEventListener('click', event => {
  event.stopPropagation();
  const isOpen = notificationCenter.classList.contains('open');
  closeMenus();
  if (!isOpen) {
    renderNotificationCenter();
    notificationCenter.inert = false;
    notificationCenter.classList.add('open');
    notificationCenter.setAttribute('aria-hidden', 'false');
    clockButton.setAttribute('aria-expanded', 'true');
  }
});

document.getElementById('clearNotificationsBtn').addEventListener('click', () => {
  notifications = [];
  renderNotificationCenter();
});

missionControlButton.addEventListener('click', event => {
  event.stopPropagation();
  toggleMissionControl();
});

desktop.addEventListener('click', event => {
  if (!event.target.closest('.menu-dropdown, .control-center, .notification-center, .context-menu, .spotlight, .menu-bar')) {
    closeMenus();
  }
  if (!event.target.closest('.spotlight, #spotlightButton') && spotlight.classList.contains('open')) {
    closeSpotlight();
  }
});

// Control Center wiring
document.getElementById('themeButton').addEventListener('click', toggleTheme);
document.getElementById('appearanceToggle').addEventListener('click', toggleTheme);
document.getElementById('wallpaperToggle').addEventListener('click', cycleWallpaper);
document.getElementById('wifiToggle').addEventListener('click', () => {
  settings.wifi = !settings.wifi;
  saveSettings();
  applyConnectivity();
});
document.getElementById('btToggle').addEventListener('click', () => {
  settings.bluetooth = !settings.bluetooth;
  saveSettings();
  applyConnectivity();
});
document.getElementById('dndToggle').addEventListener('click', () => {
  settings.dnd = !settings.dnd;
  saveSettings();
  applyConnectivity();
  if (!settings.dnd) showToast('Focus turned off');
});
document.getElementById('brightnessSlider').addEventListener('input', event => {
  settings.brightness = Number(event.target.value);
  saveSettings();
  applyBrightness();
});

function renderControlWallpapers() {
  const wrap = document.getElementById('controlWallpapers');
  wrap.innerHTML = WALLPAPERS.map(wp =>
    `<button class="wp-swatch wp-${wp.id}${settings.wallpaper === wp.id ? ' active' : ''}" data-wp="${wp.id}" title="${wp.name}" aria-label="${wp.name} wallpaper"></button>`
  ).join('');
  wrap.addEventListener('click', event => {
    const btn = event.target.closest('[data-wp]');
    if (btn) setWallpaper(btn.dataset.wp);
  });
}

// ── Lock Screen ──────────────────────────────────────────────────────
function lockDesktop() {
  closeMenus();
  closeSpotlight();
  closeMissionControl();
  updateClock();
  lockScreen.inert = false;
  lockScreen.classList.add('open');
  lockScreen.setAttribute('aria-hidden', 'false');
  setTimeout(() => document.getElementById('unlockButton').focus(), 60);
}

function unlockDesktop() {
  lockScreen.classList.remove('open');
  lockScreen.setAttribute('aria-hidden', 'true');
  lockScreen.inert = true;
}

document.getElementById('unlockButton').addEventListener('click', unlockDesktop);
lockScreen.addEventListener('keydown', event => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    unlockDesktop();
  }
});

// ── Window Manager (Resize + Snap + Focus + Mission Control) ─────────
function topWindow() {
  return Array.from(document.querySelectorAll('.window:not(.minimized)'))
    .sort((a, b) => Number(b.style.zIndex) - Number(a.style.zIndex))[0] || null;
}

function updateWindowFocusState() {
  const top = topWindow();
  document.querySelectorAll('.window').forEach(w => w.classList.toggle('focused', w === top));
  appName.textContent = top ? (APP_INFO[top.dataset.app]?.title || 'Finder') : 'Finder';
  updateWindowMenuList();
  updateNcStats();
}

function updateWindowMenuList() {
  const list = Array.from(document.querySelectorAll('.window'));
  if (!list.length) {
    windowMenuList.innerHTML = '<div class="window-menu-empty">No open windows</div>';
    return;
  }
  windowMenuList.innerHTML = list.map(w => {
    const title = w.querySelector('.window-title')?.textContent || APP_INFO[w.dataset.app]?.title || 'Window';
    const min = w.classList.contains('minimized') ? ' (minimized)' : '';
    return `<button data-win-id="${w.dataset.winId}">${escapeHtml(title + min)}</button>`;
  }).join('');
  windowMenuList.querySelectorAll('[data-win-id]').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = document.querySelector(`.window[data-win-id="${btn.dataset.winId}"]`);
      if (target) restoreWindow(target);
      closeMenus();
    });
  });
}

function restoreWindow(windowEl) {
  windowEl.classList.remove('hidden', 'minimized');
  windowEl.inert = false;
  windowEl.setAttribute('aria-hidden', 'false');
  focusWindow(windowEl);
  windowEl.focus();
}

function focusWindow(windowEl) {
  windowEl.style.zIndex = ++zTop;
  updateWindowFocusState();
}

function openApp(appId, options = {}) {
  if (!APP_INFO[appId]) return null;
  if (appId === 'settings' && options.tab) settingsActiveTab = options.tab;
  const existing = document.querySelector(`.window[data-app="${appId}"]`);
  if (existing && !options.allowMultiple) {
    restoreWindow(existing);
    if (appId === 'settings' && options.tab) {
      const tabBtn = existing.querySelector(`.settings-sidebar [data-tab="${options.tab}"]`);
      tabBtn?.click();
    }
    if (appId === 'notes' && options.fileId && existing._openVfsFile) {
      existing._openVfsFile(options.fileId);
    }
    if (appId === 'finder' && options.path && existing._navigateTo) {
      existing._navigateTo(options.path);
    }
    closeMenus();
    closeSpotlight();
    return existing;
  }
  const win = createWindow(appId, options);
  closeMenus();
  closeSpotlight();
  return win;
}

function openFinderAt(path) {
  const existing = document.querySelector('.window[data-app="finder"]');
  if (existing && existing._navigateTo) {
    restoreWindow(existing);
    existing._navigateTo(path);
    closeMenus();
    return;
  }
  openApp('finder', { path });
}

function openVfsFile(nodeId) {
  const node = vfs.nodes[nodeId];
  if (!node || node.type !== 'file') return;
  openApp('notes', { fileId: nodeId });
}

function createWindow(appId, options = {}) {
  const info = APP_INFO[appId];
  if (!info) return null;
  const winId = `win-${++windowCounter}`;
  const windowEl = document.createElement('article');
  windowEl.className = 'window';
  windowEl.dataset.app = appId;
  windowEl.dataset.winId = winId;
  windowEl.setAttribute('role', 'dialog');
  windowEl.setAttribute('aria-modal', 'false');
  windowEl.setAttribute('aria-labelledby', `window-title-${winId}`);
  windowEl.tabIndex = -1;
  windowEl.style.zIndex = ++zTop;

  const w = Math.min(info.width, Math.max(310, windows.clientWidth - 28));
  const h = Math.min(info.height, Math.max(220, windows.clientHeight - 28));
  const offset = (document.querySelectorAll('.window').length % 7) * 24;
  const left = Math.max(10, Math.min(windows.clientWidth - w - 10, (windows.clientWidth - w) / 2 + offset - 36));
  const top = Math.max(10, Math.min(windows.clientHeight - h - 10, 26 + offset));
  windowEl.style.width = `${w}px`;
  windowEl.style.height = `${h}px`;
  windowEl.style.left = `${left}px`;
  windowEl.style.top = `${top}px`;

  const handles = ['n', 's', 'e', 'w', 'nw', 'ne', 'sw', 'se']
    .map(dir => `<div class="resize-handle ${dir}" data-dir="${dir}" aria-hidden="true"></div>`).join('');

  windowEl.innerHTML = `
    <header class="titlebar">
      <div class="traffic-lights">
        <button class="close-light" aria-label="Close ${info.title} window">×</button>
        <button class="minimize-light" aria-label="Minimize ${info.title} window">−</button>
        <button class="zoom-light" aria-label="Zoom ${info.title} window" aria-pressed="false">+</button>
      </div>
      <span class="window-title" id="window-title-${winId}">${escapeHtml(info.title)}</span>
    </header>
    <div class="window-content"></div>
    ${handles}`;

  windows.appendChild(windowEl);
  windowEl.focus();

  windowEl.querySelector('.close-light').addEventListener('click', () => closeWindow(windowEl));
  windowEl.querySelector('.minimize-light').addEventListener('click', () => minimizeWindow(windowEl));
  windowEl.querySelector('.zoom-light').addEventListener('click', () => toggleZoom(windowEl));
  windowEl.querySelector('.titlebar').addEventListener('dblclick', event => {
    if (!event.target.closest('button')) toggleZoom(windowEl);
  });
  windowEl.addEventListener('pointerdown', () => focusWindow(windowEl));

  makeDraggable(windowEl);
  makeResizable(windowEl);
  renderApp(windowEl.querySelector('.window-content'), appId, windowEl, options);
  dock.querySelector(`.dock-item[data-app="${appId}"]`)?.classList.add('open');
  updateWindowFocusState();
  return windowEl;
}

function toggleZoom(windowEl) {
  windowEl.classList.remove('snap-left', 'snap-right');
  const zoomed = windowEl.classList.toggle('zoomed');
  windowEl.querySelector('.zoom-light')?.setAttribute('aria-pressed', String(zoomed));
}

function snapWindow(windowEl, side) {
  windowEl.classList.remove('zoomed', 'snap-left', 'snap-right');
  if (side === 'left') windowEl.classList.add('snap-left');
  if (side === 'right') windowEl.classList.add('snap-right');
  if (side === 'top') windowEl.classList.add('zoomed');
}

function closeWindow(windowEl) {
  const appId = windowEl.dataset.app;
  if (windowEl._cleanup) windowEl._cleanup();
  windowEl.remove();
  if (!document.querySelector(`.window[data-app="${appId}"]`)) {
    const dockItem = dock.querySelector(`.dock-item[data-app="${appId}"]`);
    dockItem?.classList.remove('open');
    (dockItem || desktopIcons).focus();
  }
  updateWindowFocusState();
}

function minimizeWindow(windowEl) {
  dock.querySelector(`.dock-item[data-app="${windowEl.dataset.app}"]`)?.focus();
  windowEl.classList.add('minimized');
  windowEl.inert = true;
  windowEl.setAttribute('aria-hidden', 'true');
  updateWindowFocusState();
}

function makeDraggable(windowEl) {
  const titlebar = windowEl.querySelector('.titlebar');
  let dragState = null;
  let pendingSnap = null;

  function showSnap(side) {
    pendingSnap = side;
    if (!side) {
      snapPreview.classList.remove('show');
      return;
    }
    const bounds = windows.getBoundingClientRect();
    snapPreview.style.top = `${bounds.top + 6}px`;
    snapPreview.style.height = `${bounds.height - 12}px`;
    if (side === 'left') {
      snapPreview.style.left = `${bounds.left + 6}px`;
      snapPreview.style.width = `${bounds.width / 2 - 9}px`;
    } else if (side === 'right') {
      snapPreview.style.left = `${bounds.left + bounds.width / 2 + 3}px`;
      snapPreview.style.width = `${bounds.width / 2 - 9}px`;
    } else {
      snapPreview.style.left = `${bounds.left + 8}px`;
      snapPreview.style.width = `${bounds.width - 16}px`;
    }
    snapPreview.classList.add('show');
  }

  titlebar.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0 || event.target.closest('button')) return;
    if (windowEl.classList.contains('zoomed') || windowEl.classList.contains('snap-left') || windowEl.classList.contains('snap-right')) {
      const rect = windowEl.getBoundingClientRect();
      const bounds = windows.getBoundingClientRect();
      windowEl.classList.remove('zoomed', 'snap-left', 'snap-right');
      windowEl.style.left = `${Math.max(0, rect.left - bounds.left)}px`;
      windowEl.style.top = `${Math.max(0, rect.top - bounds.top)}px`;
    }
    const bounds = windows.getBoundingClientRect();
    const rect = windowEl.getBoundingClientRect();
    dragState = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      originX: rect.left - bounds.left,
      originY: rect.top - bounds.top
    };
    titlebar.setPointerCapture(event.pointerId);
  });

  titlebar.addEventListener('pointermove', event => {
    if (!dragState || dragState.pointerId !== event.pointerId) return;
    const maxLeft = Math.max(0, windows.clientWidth - windowEl.offsetWidth);
    const maxTop = Math.max(0, windows.clientHeight - windowEl.offsetHeight);
    windowEl.style.left = `${Math.max(0, Math.min(maxLeft, dragState.originX + event.clientX - dragState.startX))}px`;
    windowEl.style.top = `${Math.max(0, Math.min(maxTop, dragState.originY + event.clientY - dragState.startY))}px`;

    const edge = 14;
    if (event.clientX <= edge) showSnap('left');
    else if (event.clientX >= window.innerWidth - edge) showSnap('right');
    else if (event.clientY <= 36) showSnap('top');
    else showSnap(null);
  });

  function stopDragging(event) {
    if (!dragState || dragState.pointerId !== event.pointerId) return;
    if (pendingSnap) snapWindow(windowEl, pendingSnap);
    showSnap(null);
    dragState = null;
  }

  titlebar.addEventListener('pointerup', stopDragging);
  titlebar.addEventListener('pointercancel', stopDragging);
  titlebar.addEventListener('lostpointercapture', stopDragging);
}

function makeResizable(windowEl) {
  let state = null;
  const minW = 310;
  const minH = 220;

  windowEl.querySelectorAll('.resize-handle').forEach(handle => {
    handle.addEventListener('pointerdown', event => {
      if (!event.isPrimary || event.button !== 0 || windowEl.classList.contains('zoomed')) return;
      event.stopPropagation();
      const bounds = windows.getBoundingClientRect();
      const rect = windowEl.getBoundingClientRect();
      windowEl.classList.remove('snap-left', 'snap-right');
      state = {
        dir: handle.dataset.dir,
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        left: rect.left - bounds.left,
        top: rect.top - bounds.top,
        width: rect.width,
        height: rect.height
      };
      handle.setPointerCapture(event.pointerId);
    });

    handle.addEventListener('pointermove', event => {
      if (!state || state.pointerId !== event.pointerId) return;
      const dx = event.clientX - state.startX;
      const dy = event.clientY - state.startY;
      let { left, top, width, height } = state;

      if (state.dir.includes('e')) width = Math.max(minW, Math.min(windows.clientWidth - left, state.width + dx));
      if (state.dir.includes('s')) height = Math.max(minH, Math.min(windows.clientHeight - top, state.height + dy));
      if (state.dir.includes('w')) {
        const nextLeft = Math.max(0, Math.min(state.left + state.width - minW, state.left + dx));
        width = state.width + (state.left - nextLeft);
        left = nextLeft;
      }
      if (state.dir.includes('n')) {
        const nextTop = Math.max(0, Math.min(state.top + state.height - minH, state.top + dy));
        height = state.height + (state.top - nextTop);
        top = nextTop;
      }

      windowEl.style.left = `${left}px`;
      windowEl.style.top = `${top}px`;
      windowEl.style.width = `${width}px`;
      windowEl.style.height = `${height}px`;
    });

    const end = event => {
      if (state && state.pointerId === event.pointerId) state = null;
    };
    handle.addEventListener('pointerup', end);
    handle.addEventListener('pointercancel', end);
    handle.addEventListener('lostpointercapture', end);
  });
}

function toggleMissionControl() {
  if (missionControl.classList.contains('open')) closeMissionControl();
  else openMissionControl();
}

function openMissionControl() {
  closeMenus();
  closeSpotlight();
  const grid = document.getElementById('mcGrid');
  const allWins = Array.from(document.querySelectorAll('.window'));
  if (!allWins.length) {
    grid.innerHTML = '<div class="mc-empty">No open windows — open an app from the Dock or press ⌘K</div>';
  } else {
    grid.innerHTML = allWins.map(w => {
      const appId = w.dataset.app;
      const title = w.querySelector('.window-title')?.textContent || APP_INFO[appId]?.title || 'Window';
      const stateText = w.classList.contains('minimized') ? 'Minimized' : 'Open';
      return `<button class="mc-card" data-win-id="${w.dataset.winId}">
        <span class="dock-icon">${ICONS[appId] || ICONS.finder}</span>
        <strong>${escapeHtml(title)}</strong>
        <small>${stateText}</small>
      </button>`;
    }).join('');
    grid.querySelectorAll('[data-win-id]').forEach(card => {
      card.addEventListener('click', () => {
        const target = document.querySelector(`.window[data-win-id="${card.dataset.winId}"]`);
        if (target) restoreWindow(target);
        closeMissionControl();
      });
    });
  }
  missionControl.inert = false;
  missionControl.classList.add('open');
  missionControl.setAttribute('aria-hidden', 'false');
}

function closeMissionControl() {
  missionControl.classList.remove('open');
  missionControl.setAttribute('aria-hidden', 'true');
  missionControl.inert = true;
}

document.getElementById('mcCloseBtn').addEventListener('click', closeMissionControl);

// ── App Dispatcher ───────────────────────────────────────────────────
function renderApp(container, appId, windowEl, options) {
  if (appId === 'finder') renderFinder(container, windowEl, options);
  if (appId === 'notes') renderNotes(container, windowEl, options);
  if (appId === 'terminal') renderTerminal(container);
  if (appId === 'calculator') renderCalculator(container, windowEl);
  if (appId === 'settings') renderSettings(container);
  if (appId === 'about') renderAbout(container);
}

// ── Finder (Live VFS Browser + Trash) ────────────────────────────────
function renderFinder(container, windowEl, options = {}) {
  let currentId = vfsResolvePath(options.path || DESKTOP_PATH)?.id || 'desktop';
  let history = [currentId];
  let historyPos = 0;
  let selectedId = null;
  let viewMode = 'icons';

  const favorites = [
    { id: 'desktop', label: 'Desktop' },
    { id: 'documents', label: 'Documents' },
    { id: 'downloads', label: 'Downloads' },
    { id: 'projects', label: 'Projects' },
    { id: 'trash', label: 'Trash' }
  ];

  container.innerHTML = `
    <div class="finder">
      <aside class="sidebar">
        <h4>Favorites</h4>
        ${favorites.map(f => `<button data-folder-id="${f.id}"><span>${f.label}</span><small data-count-for="${f.id}"></small></button>`).join('')}
      </aside>
      <div class="finder-main">
        <div class="finder-toolbar">
          <button class="finder-btn" data-f-act="back" title="Back">‹</button>
          <button class="finder-btn" data-f-act="forward" title="Forward">›</button>
          <span class="finder-breadcrumb"></span>
          <button class="finder-btn" data-f-act="newFolder">+ Folder</button>
          <button class="finder-btn" data-f-act="newFile">+ File</button>
          <button class="finder-btn" data-f-act="rename" disabled>Rename</button>
          <button class="finder-btn" data-f-act="restore" hidden>Restore</button>
          <button class="finder-btn danger" data-f-act="trash" disabled>Trash</button>
          <button class="finder-btn danger" data-f-act="emptyTrash" hidden>Empty Trash</button>
          <button class="finder-btn" data-f-act="toggleView">List</button>
        </div>
        <div class="finder-browser"></div>
        <div class="finder-status"><span class="f-item-count"></span><span class="f-path-hint"></span></div>
      </div>
    </div>`;

  const browser = container.querySelector('.finder-browser');
  const breadcrumb = container.querySelector('.finder-breadcrumb');
  const btnBack = container.querySelector('[data-f-act="back"]');
  const btnFwd = container.querySelector('[data-f-act="forward"]');
  const btnRename = container.querySelector('[data-f-act="rename"]');
  const btnRestore = container.querySelector('[data-f-act="restore"]');
  const btnTrash = container.querySelector('[data-f-act="trash"]');
  const btnEmpty = container.querySelector('[data-f-act="emptyTrash"]');
  const btnView = container.querySelector('[data-f-act="toggleView"]');

  function navigateTo(nodeId, recordHistory = true) {
    if (!vfs.nodes[nodeId] || vfs.nodes[nodeId].type !== 'folder') return;
    currentId = nodeId;
    selectedId = null;
    if (recordHistory) {
      history = history.slice(0, historyPos + 1);
      history.push(nodeId);
      historyPos = history.length - 1;
    }
    draw();
  }

  function updateToolbar() {
    const inTrash = currentId === 'trash';
    btnBack.disabled = historyPos <= 0;
    btnFwd.disabled = historyPos >= history.length - 1;
    btnRename.disabled = !selectedId || inTrash;
    btnTrash.disabled = !selectedId;
    btnTrash.textContent = inTrash ? 'Delete' : 'Trash';
    btnRestore.hidden = !inTrash;
    btnRestore.disabled = !selectedId;
    btnEmpty.hidden = !inTrash;
    btnEmpty.disabled = isTrashEmpty();
    btnView.textContent = viewMode === 'icons' ? 'List' : 'Icons';
    container.querySelectorAll('.sidebar button').forEach(b => {
      b.classList.toggle('active', b.dataset.folderId === currentId);
    });
    favorites.forEach(f => {
      const c = container.querySelector(`[data-count-for="${f.id}"]`);
      if (c) c.textContent = f.id === 'trash' && !isTrashEmpty() ? String(vfsChildren('trash').length) : '';
    });
    const path = vfsGetPath(currentId).replace(HOME_PATH, '~');
    breadcrumb.textContent = currentId === 'trash' ? 'Trash' : path;
    container.querySelector('.f-path-hint').textContent = path;
    const titleEl = windowEl.querySelector('.window-title');
    if (titleEl) titleEl.textContent = currentId === 'trash' ? 'Trash' : (vfs.nodes[currentId]?.name || 'Finder');
  }

  function draw() {
    const items = vfsChildren(currentId);
    updateToolbar();
    container.querySelector('.f-item-count').textContent = `${items.length} item${items.length === 1 ? '' : 's'}`;
    if (!items.length) {
      browser.innerHTML = `<div class="finder-empty">${currentId === 'trash' ? 'Trash is empty' : 'This folder is empty'}</div>`;
      return;
    }
    if (viewMode === 'icons') {
      browser.innerHTML = `<div class="file-grid">${items.map(item => `
        <button class="file-item${item.id === selectedId ? ' selected' : ''}" data-node-id="${item.id}">
          ${fileIconSvg(item)}
          <span>${escapeHtml(item.name)}</span>
        </button>`).join('')}</div>`;
    } else {
      browser.innerHTML = `<table class="file-list">
        <thead><tr><th>Name</th><th>Kind</th><th>Modified</th></tr></thead>
        <tbody>${items.map(item => `
          <tr class="${item.id === selectedId ? 'selected' : ''}" data-node-id="${item.id}">
            <td>${escapeHtml(item.name)}</td>
            <td>${item.type === 'folder' ? 'Folder' : 'File'}</td>
            <td>${escapeHtml(new Date(item.updatedAt).toLocaleDateString())}</td>
          </tr>`).join('')}</tbody>
      </table>`;
    }

    browser.querySelectorAll('[data-node-id]').forEach(el => {
      el.addEventListener('click', event => {
        event.stopPropagation();
        selectedId = el.dataset.nodeId;
        browser.querySelectorAll('[data-node-id]').forEach(x => x.classList.toggle('selected', x.dataset.nodeId === selectedId));
        updateToolbar();
      });
      el.addEventListener('dblclick', () => {
        const node = vfs.nodes[el.dataset.nodeId];
        if (!node) return;
        if (node.type === 'folder') navigateTo(node.id);
        else if (currentId !== 'trash') openVfsFile(node.id);
      });
    });
  }

  browser.addEventListener('click', () => {
    selectedId = null;
    draw();
  });

  container.querySelector('.sidebar').addEventListener('click', event => {
    const btn = event.target.closest('[data-folder-id]');
    if (btn) navigateTo(btn.dataset.folderId);
  });

  container.querySelector('.finder-toolbar').addEventListener('click', event => {
    const btn = event.target.closest('[data-f-act]');
    if (!btn || btn.disabled) return;
    const act = btn.dataset.fAct;
    if (act === 'back' && historyPos > 0) { historyPos--; navigateTo(history[historyPos], false); }
    else if (act === 'forward' && historyPos < history.length - 1) { historyPos++; navigateTo(history[historyPos], false); }
    else if (act === 'newFolder') {
      const node = vfsCreateFolder(currentId, 'Untitled Folder');
      selectedId = node.id;
      draw();
    } else if (act === 'newFile') {
      const node = vfsCreateFile(currentId, 'Untitled.txt', '');
      selectedId = node.id;
      draw();
    } else if (act === 'rename' && selectedId && vfs.nodes[selectedId]) {
      const current = vfs.nodes[selectedId];
      const next = window.prompt('Rename item:', current.name);
      if (next && !vfsRename(selectedId, next)) showToast('Name already exists or is invalid');
    } else if (act === 'restore' && selectedId) {
      vfsRestore(selectedId);
      selectedId = null;
      showToast('Item restored');
    } else if (act === 'trash' && selectedId) {
      if (currentId === 'trash') {
        vfsDeleteForever(selectedId);
        selectedId = null;
        saveVfs();
      } else {
        vfsTrash(selectedId);
        selectedId = null;
        showToast('Moved to Trash');
      }
    } else if (act === 'emptyTrash') {
      vfsEmptyTrash();
      selectedId = null;
      showToast('Trash emptied');
    } else if (act === 'toggleView') {
      viewMode = viewMode === 'icons' ? 'list' : 'icons';
      draw();
    }
  });

  windowEl._navigateTo = path => {
    const target = vfsResolvePath(path);
    if (target && target.type === 'folder') navigateTo(target.id);
  };
  windowEl._setViewMode = mode => {
    viewMode = mode === 'list' ? 'list' : 'icons';
    draw();
  };

  finderInstances.push(draw);
  windowEl._cleanup = () => {
    finderInstances = finderInstances.filter(fn => fn !== draw);
  };

  draw();
}

// ── Notes 2.0 (Search, Pin, Delete, Word Count, Markdown, VFS files) ─
function renderMarkdownSafe(text) {
  return escapeHtml(text || '')
    .split(/\r?\n/)
    .map(line => {
      let formatted = line
        .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
        .replace(/`([^`]+)`/g, '<code>$1</code>');
      if (line.startsWith('### ')) return `<h3>${formatted.slice(4)}</h3>`;
      if (line.startsWith('## ')) return `<h2>${formatted.slice(3)}</h2>`;
      if (line.startsWith('# ')) return `<h1>${formatted.slice(2)}</h1>`;
      if (line.startsWith('- ')) return `<li>${formatted.slice(2)}</li>`;
      if (!line.trim()) return '<br>';
      return `<p>${formatted}</p>`;
    })
    .join('')
    .replace(/(<li>.*<\/li>)+/g, match => `<ul>${match}</ul>`);
}

function renderNotes(container, windowEl, options = {}) {
  let notes = [];
  const stored = getStoredValue('mac-notes');
  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed)) {
        notes = parsed
          .filter(n => n && typeof n === 'object')
          .map(n => ({
            id: typeof n.id === 'string' ? n.id : genId('note'),
            title: typeof n.title === 'string' ? n.title : 'Untitled',
            body: typeof n.body === 'string' ? n.body : '',
            pinned: Boolean(n.pinned),
            updatedAt: typeof n.updatedAt === 'string' ? n.updatedAt : new Date().toISOString()
          }));
      }
    } catch (error) {
      console.warn('Invalid saved notes.', error);
    }
  }
  if (!notes.length) {
    notes = [{
      id: genId('note'),
      title: 'Welcome',
      body: '# Welcome to Notes 2.0\n\n- **Search**, pin, and delete notes\n- Switch to **Preview** for Markdown rendering\n- Open `.txt` / `.md` files directly from **Finder**!',
      pinned: true,
      updatedAt: new Date().toISOString()
    }];
  }

  let activeId = notes[0].id;
  let activeVfsId = null;
  let previewMode = false;
  let query = '';

  container.innerHTML = `
    <div class="notes-app">
      <aside class="notes-sidebar">
        <div class="notes-search-wrap"><input class="notes-search" type="search" placeholder="Search notes…" aria-label="Search notes"></div>
        <div class="notes-list"></div>
      </aside>
      <section class="notes-editor">
        <div class="notes-toolbar">
          <button data-n-act="add" title="New note">＋ New</button>
          <button data-n-act="pin" title="Pin note">Pin</button>
          <button data-n-act="delete" title="Delete note">Delete</button>
          <span class="spacer"></span>
          <span class="notes-source-badge" hidden>VFS File</span>
          <button data-n-act="preview">Preview</button>
        </div>
        <input class="note-title" aria-label="Note title">
        <textarea class="note-body" aria-label="Note body"></textarea>
        <div class="notes-preview" hidden></div>
        <div class="notes-footer"><span class="note-words"></span><span class="note-updated"></span></div>
      </section>
    </div>`;

  const searchInput = container.querySelector('.notes-search');
  const listEl = container.querySelector('.notes-list');
  const titleEl = container.querySelector('.note-title');
  const bodyEl = container.querySelector('.note-body');
  const previewEl = container.querySelector('.notes-preview');
  const previewBtn = container.querySelector('[data-n-act="preview"]');
  const pinBtn = container.querySelector('[data-n-act="pin"]');
  const sourceBadge = container.querySelector('.notes-source-badge');

  function saveNotes() {
    setStoredValue('mac-notes', JSON.stringify(notes));
  }

  function currentNote() {
    if (activeVfsId && vfs.nodes[activeVfsId]) return null;
    return notes.find(n => n.id === activeId) || notes[0] || null;
  }

  function updateFooter(text, updatedAt) {
    const words = String(text || '').trim() ? String(text).trim().split(/\s+/).length : 0;
    container.querySelector('.note-words').textContent = `${words} word${words === 1 ? '' : 's'} · ${String(text || '').length} chars`;
    container.querySelector('.note-updated').textContent = updatedAt ? `Updated ${new Date(updatedAt).toLocaleString()}` : '';
  }

  function drawList() {
    const q = query.trim().toLowerCase();
    const filtered = notes
      .filter(n => !q || `${n.title} ${n.body}`.toLowerCase().includes(q))
      .sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)));

    listEl.innerHTML = filtered.map(n => `
      <button class="note-item${!activeVfsId && n.id === activeId ? ' active' : ''}" data-note-id="${n.id}">
        <strong>${n.pinned ? '📌 ' : ''}${escapeHtml(n.title || 'Untitled')}</strong>
        <small>${escapeHtml((n.body || 'Empty note').split('\n')[0].slice(0, 48))}</small>
      </button>`).join('') || '<div class="nc-empty">No matching notes</div>';
  }

  function drawEditor() {
    drawList();
    if (activeVfsId && vfs.nodes[activeVfsId]) {
      const node = vfs.nodes[activeVfsId];
      sourceBadge.hidden = false;
      sourceBadge.textContent = vfsGetPath(node.id).replace(HOME_PATH, '~');
      pinBtn.hidden = true;
      titleEl.value = node.name;
      bodyEl.value = node.content || '';
      previewEl.innerHTML = renderMarkdownSafe(node.content || '');
      updateFooter(node.content || '', node.updatedAt);
    } else {
      sourceBadge.hidden = true;
      pinBtn.hidden = false;
      const n = currentNote();
      if (!n) return;
      activeId = n.id;
      pinBtn.classList.toggle('active', Boolean(n.pinned));
      titleEl.value = n.title;
      bodyEl.value = n.body;
      previewEl.innerHTML = renderMarkdownSafe(n.body);
      updateFooter(n.body, n.updatedAt);
    }
    bodyEl.hidden = previewMode;
    previewEl.hidden = !previewMode;
    previewBtn.classList.toggle('active', previewMode);
    previewBtn.textContent = previewMode ? 'Edit' : 'Preview';
  }

  titleEl.addEventListener('input', () => {
    if (activeVfsId && vfs.nodes[activeVfsId]) {
      vfsRename(activeVfsId, titleEl.value);
      sourceBadge.textContent = vfsGetPath(activeVfsId).replace(HOME_PATH, '~');
      return;
    }
    const n = currentNote();
    if (!n) return;
    n.title = titleEl.value;
    n.updatedAt = new Date().toISOString();
    saveNotes();
    drawList();
  });

  bodyEl.addEventListener('input', () => {
    if (activeVfsId && vfs.nodes[activeVfsId]) {
      vfs.nodes[activeVfsId].content = bodyEl.value;
      vfs.nodes[activeVfsId].updatedAt = new Date().toISOString();
      saveVfs();
      updateFooter(bodyEl.value, vfs.nodes[activeVfsId].updatedAt);
      return;
    }
    const n = currentNote();
    if (!n) return;
    n.body = bodyEl.value;
    n.updatedAt = new Date().toISOString();
    saveNotes();
    updateFooter(n.body, n.updatedAt);
    drawList();
  });

  searchInput.addEventListener('input', () => {
    query = searchInput.value;
    drawList();
  });

  listEl.addEventListener('click', event => {
    const btn = event.target.closest('[data-note-id]');
    if (!btn) return;
    activeVfsId = null;
    activeId = btn.dataset.noteId;
    drawEditor();
  });

  container.querySelector('.notes-toolbar').addEventListener('click', event => {
    const btn = event.target.closest('[data-n-act]');
    if (!btn) return;
    const act = btn.dataset.nAct;
    if (act === 'add') {
      activeVfsId = null;
      const fresh = { id: genId('note'), title: 'Untitled', body: '', pinned: false, updatedAt: new Date().toISOString() };
      notes.unshift(fresh);
      activeId = fresh.id;
      previewMode = false;
      saveNotes();
      drawEditor();
      titleEl.select();
    } else if (act === 'pin' && !activeVfsId) {
      const n = currentNote();
      if (n) {
        n.pinned = !n.pinned;
        saveNotes();
        drawEditor();
      }
    } else if (act === 'delete') {
      if (activeVfsId && vfs.nodes[activeVfsId]) {
        vfsTrash(activeVfsId);
        activeVfsId = null;
        showToast('File moved to Trash');
      } else {
        notes = notes.filter(n => n.id !== activeId);
        if (!notes.length) {
          notes = [{ id: genId('note'), title: 'Untitled', body: '', pinned: false, updatedAt: new Date().toISOString() }];
        }
        activeId = notes[0].id;
        saveNotes();
      }
      drawEditor();
    } else if (act === 'preview') {
      previewMode = !previewMode;
      drawEditor();
    }
  });

  windowEl._openVfsFile = fileId => {
    if (vfs.nodes[fileId] && vfs.nodes[fileId].type === 'file') {
      activeVfsId = fileId;
      previewMode = false;
      drawEditor();
    }
  };

  if (options.fileId && vfs.nodes[options.fileId]) activeVfsId = options.fileId;
  drawEditor();
}

// ── Terminal 2.0 (Live VFS, History, Tab Complete, Neofetch) ─────────
function renderTerminal(container) {
  let cwdId = 'home';
  const cmdHistory = [];
  let histIdx = 0;

  container.innerHTML = `
    <div class="terminal-app">
      <div class="terminal-output">Last login: ${new Date().toDateString()} on ttys000\nType 'help' for commands, 'neofetch' for system info.</div>
      <div class="terminal-line"><span class="prompt"></span><input class="terminal-input" autocomplete="off" spellcheck="false" aria-label="Terminal input"></div>
    </div>`;

  const term = container.querySelector('.terminal-app');
  const output = container.querySelector('.terminal-output');
  const promptEl = container.querySelector('.prompt');
  const input = container.querySelector('.terminal-input');

  function updatePrompt() {
    const p = vfsGetPath(cwdId).replace(HOME_PATH, '~');
    promptEl.textContent = `prashanth@mac ${p === '~' ? '~' : p.split('/').pop()} %`;
  }

  function print(line) {
    output.textContent += (output.textContent ? '\n' : '') + line;
    term.scrollTop = term.scrollHeight;
  }

  function formatTree(folderId, prefix = '') {
    const items = vfsChildren(folderId);
    return items.map((item, i) => {
      const last = i === items.length - 1;
      const line = `${prefix}${last ? '└── ' : '├── '}${item.name}${item.type === 'folder' ? '/' : ''}`;
      if (item.type === 'folder') {
        const sub = formatTree(item.id, prefix + (last ? '    ' : '│   '));
        return sub ? `${line}\n${sub}` : line;
      }
      return line;
    }).join('\n');
  }

  function runCommand(raw) {
    const command = raw.trim();
    print(`${promptEl.textContent} ${command}`);
    if (!command) return;
    cmdHistory.push(command);
    histIdx = cmdHistory.length;

    // Handle echo redirection: echo text > file  or  >> file
    const redirMatch = command.match(/^echo\s+(.*?)\s*(>>?)\s*(\S+)$/);
    if (redirMatch) {
      const text = redirMatch[1].replace(/^["']|["']$/g, '');
      const append = redirMatch[2] === '>>';
      const targetPath = redirMatch[3];
      const existing = vfsResolvePath(targetPath, cwdId);
      if (existing && existing.type === 'file') {
        existing.content = append && existing.content ? `${existing.content}\n${text}` : text;
        existing.updatedAt = new Date().toISOString();
        saveVfs();
      } else if (!existing) {
        const parts = targetPath.split('/');
        const name = parts.pop();
        const dir = parts.length ? vfsResolvePath(parts.join('/') || '/', cwdId) : vfs.nodes[cwdId];
        if (!dir || dir.type !== 'folder') {
          print(`zsh: no such directory: ${targetPath}`);
          return;
        }
        vfsCreateFile(dir.id, name, text);
      } else {
        print(`zsh: is a directory: ${targetPath}`);
      }
      return;
    }

    const parts = command.split(/\s+/);
    const name = parts[0];
    const args = parts.slice(1);

    if (name === 'help') {
      print('Commands: help, ls, cd, pwd, mkdir, touch, cat, echo, rm, mv, tree, open, wallpaper, theme, neofetch, whoami, date, uname, history, clear');
    } else if (name === 'pwd') {
      print(vfsGetPath(cwdId));
    } else if (name === 'ls') {
      const showAll = args.includes('-a') || args.includes('-la');
      const long = args.includes('-l') || args.includes('-la');
      const pathArg = args.find(a => !a.startsWith('-'));
      const target = pathArg ? vfsResolvePath(pathArg, cwdId) : vfs.nodes[cwdId];
      if (!target) { print(`ls: ${pathArg}: No such file or directory`); return; }
      if (target.type === 'file') { print(target.name); return; }
      const list = vfsChildren(target.id).filter(n => showAll || !n.name.startsWith('.'));
      if (!list.length) return;
      if (long) {
        print(list.map(n => `${n.type === 'folder' ? 'd' : '-'}rwxr-xr-x  prashanth  ${new Date(n.updatedAt).toLocaleDateString()}  ${n.name}${n.type === 'folder' ? '/' : ''}`).join('\n'));
      } else {
        print(list.map(n => (n.type === 'folder' ? `${n.name}/` : n.name)).join('  '));
      }
    } else if (name === 'cd') {
      const target = vfsResolvePath(args[0] || '~', cwdId);
      if (!target || target.type !== 'folder') print(`cd: no such directory: ${args[0] || ''}`);
      else { cwdId = target.id; updatePrompt(); }
    } else if (name === 'mkdir') {
      if (!args[0]) { print('usage: mkdir <name>'); return; }
      vfsCreateFolder(cwdId, args.join(' '));
    } else if (name === 'touch') {
      if (!args[0]) { print('usage: touch <filename>'); return; }
      const exists = vfsResolvePath(args[0], cwdId);
      if (exists) { exists.updatedAt = new Date().toISOString(); saveVfs(); }
      else vfsCreateFile(cwdId, args[0], '');
    } else if (name === 'cat') {
      if (!args[0]) { print('usage: cat <file>'); return; }
      const target = vfsResolvePath(args[0], cwdId);
      if (!target) print(`cat: ${args[0]}: No such file or directory`);
      else if (target.type === 'folder') print(`cat: ${args[0]}: Is a directory`);
      else print(target.content || '');
    } else if (name === 'rm') {
      const target = vfsResolvePath(args[0], cwdId);
      if (!target) print(`rm: ${args[0] || ''}: No such file or directory`);
      else if (!vfsTrash(target.id)) print(`rm: cannot remove ${args[0]}`);
      else print(`Moved '${target.name}' to Trash`);
    } else if (name === 'mv') {
      if (args.length < 2) { print('usage: mv <source> <newname>'); return; }
      const src = vfsResolvePath(args[0], cwdId);
      if (!src) print(`mv: ${args[0]}: No such file or directory`);
      else if (!vfsRename(src.id, args[1])) print(`mv: failed to rename to ${args[1]}`);
    } else if (name === 'tree') {
      print(`${vfs.nodes[cwdId].name || '/'}/\n${formatTree(cwdId)}`);
    } else if (name === 'open') {
      const targetName = args[0]?.toLowerCase();
      if (!targetName) { print('usage: open <app|file|folder>'); return; }
      if (APP_INFO[targetName]) { openApp(targetName); print(`Opened ${APP_INFO[targetName].title}`); return; }
      if (targetName === 'trash') { openFinderAt(TRASH_PATH); print('Opened Trash'); return; }
      const node = vfsResolvePath(args.join(' '), cwdId);
      if (!node) print(`open: ${args.join(' ')}: No such app or file`);
      else if (node.type === 'folder') { openFinderAt(vfsGetPath(node.id)); print(`Opened ${node.name}/`); }
      else { openVfsFile(node.id); print(`Opened ${node.name} in Notes`); }
    } else if (name === 'wallpaper') {
      if (args[0] && WALLPAPERS.some(w => w.id === args[0].toLowerCase())) setWallpaper(args[0].toLowerCase());
      else cycleWallpaper();
      print(`Wallpaper set to ${settings.wallpaper}`);
    } else if (name === 'theme') {
      if (args[0] === 'dark' || args[0] === 'light' || args[0] === 'auto') setThemeMode(args[0]);
      else toggleTheme();
      print(`Theme set to ${settings.themeMode}`);
    } else if (name === 'whoami') {
      print('prashanth');
    } else if (name === 'date') {
      print(new Date().toString());
    } else if (name === 'uname') {
      print(`Darwin mac.local 25.0.0 ${OS_CODENAME} ${OS_VERSION}`);
    } else if (name === 'echo') {
      print(args.join(' '));
    } else if (name === 'history') {
      print(cmdHistory.map((c, i) => `  ${i + 1}  ${c}`).join('\n'));
    } else if (name === 'neofetch') {
      const lines = [
        '        .:/         prashanth@mac',
        '     .-/+++/-       -------------',
        '   -+oooooooo+-     OS: macOS ' + OS_CODENAME + ' ' + OS_VERSION,
        '  /oooooooooooo/    Host: Browser WebOS',
        ' .oooooooooooooo.   Theme: ' + (isEffectiveDark() ? 'Dark' : 'Light') + ' (' + settings.accent + ')',
        '  \\oooooooooooo/    Wallpaper: ' + settings.wallpaper,
        '   -+oooooooo+-     Display: ' + window.innerWidth + 'x' + window.innerHeight,
        '     .-/+++/-       VFS Items: ' + Math.max(0, Object.keys(vfs.nodes).length - 8)
      ];
      print(lines.join('\n'));
    } else if (name === 'clear') {
      output.textContent = '';
    } else {
      print(`zsh: command not found: ${name}`);
    }
  }

  updatePrompt();
  input.focus();
  container.addEventListener('click', () => input.focus());

  input.addEventListener('keydown', event => {
    if (event.key === 'Enter') {
      runCommand(input.value);
      input.value = '';
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (histIdx > 0) { histIdx--; input.value = cmdHistory[histIdx] || ''; }
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (histIdx < cmdHistory.length - 1) { histIdx++; input.value = cmdHistory[histIdx]; }
      else { histIdx = cmdHistory.length; input.value = ''; }
    } else if (event.key === 'Tab') {
      event.preventDefault();
      const val = input.value;
      const parts = val.split(/\s+/);
      const token = parts[parts.length - 1];
      const allCmds = ['help', 'ls', 'cd', 'pwd', 'mkdir', 'touch', 'cat', 'echo', 'rm', 'mv', 'tree', 'open', 'wallpaper', 'theme', 'neofetch', 'whoami', 'date', 'uname', 'history', 'clear'];
      const candidates = parts.length === 1
        ? allCmds
        : vfsChildren(cwdId).map(n => n.name).concat(Object.keys(APP_INFO));
      const match = candidates.find(c => c.toLowerCase().startsWith(token.toLowerCase()));
      if (match) {
        parts[parts.length - 1] = match;
        input.value = parts.join(' ');
      }
    }
  });
}

// ── Calculator 2.0 (Keyboard + Scientific + History Tape) ────────────
function renderCalculator(container, windowEl) {
  let displayValue = '0';
  let exprLabel = '';
  let storedValue = null;
  let pendingOperator = null;
  let waitingForOperand = false;
  let scientific = false;
  let showHistory = false;
  const history = [];

  container.innerHTML = `
    <div class="calculator-app">
      <div class="calc-topbar">
        <button class="calc-mode-btn" data-c-mode="sci">Scientific</button>
        <button class="calc-mode-btn" data-c-mode="hist">History</button>
      </div>
      <div class="calc-display"><div class="calc-expr"></div><div class="calc-value">0</div></div>
      <div class="calc-body">
        <div class="calc-grid"></div>
        <div class="calc-history" hidden></div>
      </div>
    </div>`;

  const gridEl = container.querySelector('.calc-grid');
  const histEl = container.querySelector('.calc-history');
  const exprEl = container.querySelector('.calc-expr');
  const valEl = container.querySelector('.calc-value');

  function formatResult(value) {
    if (!Number.isFinite(value)) return 'Error';
    return String(Number(value.toPrecision(10)));
  }

  function updateDisplay() {
    valEl.textContent = displayValue;
    exprEl.textContent = exprLabel;
    histEl.hidden = !showHistory;
    container.querySelector('[data-c-mode="sci"]').classList.toggle('active', scientific);
    container.querySelector('[data-c-mode="hist"]').classList.toggle('active', showHistory);
    histEl.innerHTML = history.length
      ? history.map(h => `<div class="calc-history-item"><small>${escapeHtml(h.expr)}</small><strong>${escapeHtml(h.result)}</strong></div>`).join('')
      : '<div class="nc-empty">Empty</div>';
  }

  function renderButtons() {
    const basic = [
      ['AC', 'function'], ['+/−', 'function'], ['%', 'function'], ['÷', 'operator'],
      ['7', ''], ['8', ''], ['9', ''], ['×', 'operator'],
      ['4', ''], ['5', ''], ['6', ''], ['−', 'operator'],
      ['1', ''], ['2', ''], ['3', ''], ['＋', 'operator'],
      ['0', 'zero'], ['.', ''], ['=', 'operator']
    ];
    const sci = [
      ['sin', 'function'], ['AC', 'function'], ['+/−', 'function'], ['%', 'function'], ['÷', 'operator'],
      ['cos', 'function'], ['7', ''], ['8', ''], ['9', ''], ['×', 'operator'],
      ['tan', 'function'], ['4', ''], ['5', ''], ['6', ''], ['−', 'operator'],
      ['√', 'function'], ['1', ''], ['2', ''], ['3', ''], ['＋', 'operator'],
      ['x²', 'function'], ['π', 'function'], ['0', ''], ['.', ''], ['=', 'operator']
    ];
    const keys = scientific ? sci : basic;
    gridEl.classList.toggle('sci', scientific);
    gridEl.innerHTML = keys.map(([label, cls]) => `<button class="${cls}" data-key="${label}">${label}</button>`).join('');
  }

  function calculate(left, right, operator) {
    if (operator === '＋') return left + right;
    if (operator === '−') return left - right;
    if (operator === '×') return left * right;
    if (operator === '÷') return right === 0 ? null : left / right;
    return right;
  }

  function pressKey(key) {
    if (/^\d$/.test(key)) {
      displayValue = waitingForOperand || displayValue === '0' ? key : displayValue + key;
      waitingForOperand = false;
    } else if (key === '.') {
      if (waitingForOperand) { displayValue = '0.'; waitingForOperand = false; }
      else if (!displayValue.includes('.')) displayValue += '.';
    } else if (key === 'AC') {
      displayValue = '0'; exprLabel = ''; storedValue = null; pendingOperator = null; waitingForOperand = false;
    } else if (key === '+/−') {
      displayValue = formatResult(Number(displayValue) * -1);
    } else if (key === '%') {
      displayValue = formatResult(Number(displayValue) / 100);
    } else if (key === 'π') {
      displayValue = formatResult(Math.PI); waitingForOperand = false;
    } else if (key === '√') {
      const n = Number(displayValue);
      const r = n < 0 ? 'Error' : formatResult(Math.sqrt(n));
      history.unshift({ expr: `√(${displayValue})`, result: r });
      displayValue = r; waitingForOperand = true;
    } else if (key === 'x²') {
      const n = Number(displayValue);
      const r = formatResult(n * n);
      history.unshift({ expr: `(${displayValue})²`, result: r });
      displayValue = r; waitingForOperand = true;
    } else if (['sin', 'cos', 'tan'].includes(key)) {
      const rad = (Number(displayValue) * Math.PI) / 180;
      const val = key === 'sin' ? Math.sin(rad) : key === 'cos' ? Math.cos(rad) : Math.tan(rad);
      const r = formatResult(val);
      history.unshift({ expr: `${key}(${displayValue}°)`, result: r });
      displayValue = r; waitingForOperand = true;
    } else if (key === '=') {
      if (pendingOperator && storedValue !== null) {
        const expr = `${storedValue} ${pendingOperator} ${displayValue}`;
        const result = calculate(storedValue, Number(displayValue), pendingOperator);
        displayValue = result === null ? 'Error' : formatResult(result);
        exprLabel = `${expr} =`;
        history.unshift({ expr, result: displayValue });
        storedValue = null; pendingOperator = null; waitingForOperand = true;
        if (result === null) showToast('Cannot divide by zero.');
      }
    } else if (['＋', '−', '×', '÷'].includes(key)) {
      const inputValue = Number(displayValue);
      if (pendingOperator && !waitingForOperand && storedValue !== null) {
        const result = calculate(storedValue, inputValue, pendingOperator);
        if (result === null) {
          displayValue = 'Error'; storedValue = null; pendingOperator = null; waitingForOperand = true;
          updateDisplay(); return;
        }
        displayValue = formatResult(result);
      }
      storedValue = Number(displayValue);
      pendingOperator = key;
      exprLabel = `${storedValue} ${key}`;
      waitingForOperand = true;
    }
    updateDisplay();
  }

  gridEl.addEventListener('click', event => {
    const btn = event.target.closest('[data-key]');
    if (btn) pressKey(btn.dataset.key);
  });

  container.querySelector('.calc-topbar').addEventListener('click', event => {
    const btn = event.target.closest('[data-c-mode]');
    if (!btn) return;
    if (btn.dataset.cMode === 'sci') {
      scientific = !scientific;
      if (scientific && windowEl.offsetWidth < 380) windowEl.style.width = '400px';
      renderButtons();
    } else {
      showHistory = !showHistory;
      if (showHistory && windowEl.offsetWidth < 430) windowEl.style.width = '440px';
    }
    updateDisplay();
  });

  const keyHandler = event => {
    if (!windowEl.classList.contains('focused') || event.ctrlKey || event.metaKey || event.altKey) return;
    const map = { '+': '＋', '-': '−', '*': '×', '/': '÷', Enter: '=', Escape: 'AC', c: 'AC' };
    if (/^[0-9.]$/.test(event.key)) { event.preventDefault(); pressKey(event.key); }
    else if (map[event.key]) { event.preventDefault(); pressKey(map[event.key]); }
    else if (event.key === 'Backspace') {
      event.preventDefault();
      displayValue = displayValue.length > 1 ? displayValue.slice(0, -1) : '0';
      updateDisplay();
    }
  };
  document.addEventListener('keydown', keyHandler);
  windowEl._cleanup = () => document.removeEventListener('keydown', keyHandler);

  renderButtons();
  updateDisplay();
}

// ── System Settings (Appearance, Wallpaper, Dock, Software Update) ───
function renderSettings(container) {
  const tabs = [
    { id: 'appearance', label: 'Appearance' },
    { id: 'wallpaper', label: 'Wallpaper' },
    { id: 'dock', label: 'Dock & Controls' },
    { id: 'update', label: 'Software Update' }
  ];

  container.innerHTML = `
    <div class="settings-app">
      <aside class="settings-sidebar">
        ${tabs.map(t => `<button data-tab="${t.id}" class="${t.id === settingsActiveTab ? 'active' : ''}">${t.label}</button>`).join('')}
      </aside>
      <div class="settings-pane"></div>
    </div>`;

  const pane = container.querySelector('.settings-pane');

  function drawPane() {
    container.querySelectorAll('.settings-sidebar button').forEach(b => {
      b.classList.toggle('active', b.dataset.tab === settingsActiveTab);
    });

    if (settingsActiveTab === 'appearance') {
      pane.innerHTML = `
        <h2>Appearance</h2>
        <div class="settings-group">
          <div class="settings-row">
            <span>Theme</span>
            <div class="segmented">
              ${['light', 'dark', 'auto'].map(m => `<button data-theme-mode="${m}" class="${settings.themeMode === m ? 'active' : ''}">${m[0].toUpperCase() + m.slice(1)}</button>`).join('')}
            </div>
          </div>
          <div class="settings-row">
            <span>Accent Color</span>
            <div class="accent-picker">
              ${ACCENTS.map(a => `<button class="accent-dot accent-${a.id}${settings.accent === a.id ? ' active' : ''}" data-accent="${a.id}" title="${a.name}" aria-label="${a.name} accent"></button>`).join('')}
            </div>
          </div>
        </div>`;
      pane.querySelectorAll('[data-theme-mode]').forEach(btn => {
        btn.addEventListener('click', () => { setThemeMode(btn.dataset.themeMode); drawPane(); });
      });
      pane.querySelectorAll('[data-accent]').forEach(btn => {
        btn.addEventListener('click', () => {
          settings.accent = btn.dataset.accent;
          saveSettings();
          applyAccent();
          drawPane();
        });
      });
    } else if (settingsActiveTab === 'wallpaper') {
      pane.innerHTML = `
        <h2>Wallpaper</h2>
        <div class="settings-group">
          <h3>Gallery (Sonoma–Monterey + offline gradients)</h3>
          <div class="wp-grid">
            ${WALLPAPERS.map(wp => `<button class="wp-card${settings.wallpaper === wp.id ? ' active' : ''}" data-wp="${wp.id}"><div class="wp-thumb wp-${wp.id}"></div><span>${wp.name}</span></button>`).join('')}
          </div>
        </div>`;
      pane.querySelectorAll('[data-wp]').forEach(btn => {
        btn.addEventListener('click', () => { setWallpaper(btn.dataset.wp); drawPane(); });
      });
    } else if (settingsActiveTab === 'dock') {
      pane.innerHTML = `
        <h2>Dock &amp; Controls</h2>
        <div class="settings-group">
          <div class="settings-row">
            <span>Dock Icon Size (<span id="setDockSizeVal">${settings.dockSize}px</span>)</span>
            <input type="range" id="setDockSize" min="40" max="68" value="${settings.dockSize}" aria-label="Dock icon size">
          </div>
          <div class="settings-row">
            <span>Dock Magnification</span>
            <button class="toggle-switch${settings.dockMagnify ? ' on' : ''}" id="setDockMag" aria-label="Toggle Dock magnification"></button>
          </div>
          <div class="settings-row">
            <span>Launch Bounce Animation</span>
            <button class="toggle-switch${settings.dockBounce ? ' on' : ''}" id="setDockBounce" aria-label="Toggle Dock bounce"></button>
          </div>
          <div class="settings-row">
            <span>Focus (Do Not Disturb)</span>
            <button class="toggle-switch${settings.dnd ? ' on' : ''}" id="setDnd" aria-label="Toggle Focus"></button>
          </div>
        </div>`;
      pane.querySelector('#setDockSize').addEventListener('input', event => {
        settings.dockSize = Number(event.target.value);
        pane.querySelector('#setDockSizeVal').textContent = `${settings.dockSize}px`;
        saveSettings();
        applyDockSettings();
      });
      pane.querySelector('#setDockMag').addEventListener('click', () => {
        settings.dockMagnify = !settings.dockMagnify; saveSettings(); drawPane();
      });
      pane.querySelector('#setDockBounce').addEventListener('click', () => {
        settings.dockBounce = !settings.dockBounce; saveSettings(); drawPane();
      });
      pane.querySelector('#setDnd').addEventListener('click', () => {
        settings.dnd = !settings.dnd; saveSettings(); applyConnectivity(); drawPane();
      });
    } else if (settingsActiveTab === 'update') {
      pane.innerHTML = `
        <h2>Software Update</h2>
        <div class="settings-group">
          <div class="update-hero">
            <div class="update-badge">2.0</div>
            <div>
              <strong>macOS ${OS_CODENAME} ${OS_VERSION}</strong><br>
              <small id="updateStatus">Up to date · Running on Alpine 3.25 / nginx</small>
            </div>
          </div>
          <div class="update-actions"><button class="update-btn" id="checkUpdateBtn">Check for Updates</button></div>
          <div class="update-progress" id="updateProgressWrap" hidden><div class="update-progress-bar" id="updateProgressBar"></div></div>
        </div>
        <div class="settings-group">
          <h3>What's New in 2.0</h3>
          <ul class="changelog">
            <li>Shared Virtual Filesystem across Finder, Desktop, Terminal &amp; Notes</li>
            <li>8-edge window resizing, edge snapping &amp; Mission Control (F3)</li>
            <li>Cross-platform SVG icons, Dock magnification &amp; working Trash</li>
            <li>System Settings, Lock Screen, Notification Center &amp; Control Center 2.0</li>
            <li>Notes 2.0 (Markdown preview, search, pin) &amp; Calculator 2.0 (Scientific + history)</li>
            <li>Spotlight 2.0 (inline math, file &amp; note search)</li>
          </ul>
        </div>`;
      pane.querySelector('#checkUpdateBtn').addEventListener('click', () => {
        const status = pane.querySelector('#updateStatus');
        const wrap = pane.querySelector('#updateProgressWrap');
        const bar = pane.querySelector('#updateProgressBar');
        wrap.hidden = false;
        bar.style.width = '18%';
        status.textContent = 'Checking for updates…';
        setTimeout(() => { bar.style.width = '68%'; }, 350);
        setTimeout(() => {
          bar.style.width = '100%';
          status.textContent = `macOS ${OS_CODENAME} ${OS_VERSION} is up to date (0 CVEs in container)`;
          pushNotification('Software Update', `macOS ${OS_CODENAME} ${OS_VERSION} is up to date`);
        }, 850);
      });
    }
  }

  container.querySelector('.settings-sidebar').addEventListener('click', event => {
    const btn = event.target.closest('[data-tab]');
    if (!btn) return;
    settingsActiveTab = btn.dataset.tab;
    drawPane();
  });

  drawPane();
}

// ── About This Mac (Live Specs) ──────────────────────────────────────
function renderAbout(container) {
  const cores = navigator.hardwareConcurrency ? `${navigator.hardwareConcurrency} cores` : 'Browser CPU';
  const mem = navigator.deviceMemory ? `${navigator.deviceMemory} GB` : '16 GB (simulated)';
  const label = settings.themeMode === 'auto'
    ? `Auto (${isEffectiveDark() ? 'Dark' : 'Light'})`
    : (isEffectiveDark() ? 'Dark' : 'Light');
  container.innerHTML = `
    <div class="about-app">
      <div class="about-logo">${ICONS.about}</div>
      <h2>macOS ${OS_CODENAME}</h2>
      <p>Version ${OS_VERSION} · WebOS Edition</p>
      <div class="about-specs">
        <div><strong>Processor</strong>${escapeHtml(cores)}</div>
        <div><strong>Memory</strong>${escapeHtml(mem)}</div>
        <div><strong>Display</strong>${window.innerWidth} × ${window.innerHeight}</div>
        <div><strong>Appearance</strong><span class="about-appearance-value">${escapeHtml(label)}</span></div>
        <div><strong>Wallpaper</strong>${escapeHtml(settings.wallpaper)}</div>
        <div><strong>VFS Items</strong>${Math.max(0, Object.keys(vfs.nodes).length - 8)} items</div>
      </div>
    </div>`;
}

// ── Spotlight 2.0 (Apps + Actions + VFS + Notes + Safe Math) ─────────
function renderSpotlight(query = '') {
  const q = query.trim();
  const ql = q.toLowerCase();
  const results = [];

  const mathVal = safeEvalMath(q);
  if (mathVal !== null) {
    results.push({ type: 'math', name: `= ${mathVal}`, detail: `${q} (Calculator)`, icon: ICONS.math, value: String(mathVal) });
  }

  const apps = [
    { name: 'Finder', detail: 'Application', app: 'finder', icon: ICONS.finder },
    { name: 'Notes', detail: 'Application', app: 'notes', icon: ICONS.notes },
    { name: 'Terminal', detail: 'Application', app: 'terminal', icon: ICONS.terminal },
    { name: 'Calculator', detail: 'Application', app: 'calculator', icon: ICONS.calculator },
    { name: 'System Settings', detail: 'Preferences', app: 'settings', icon: ICONS.settings },
    { name: 'Software Update', detail: 'System Settings', action: 'update', icon: ICONS.settings },
    { name: 'About This Mac', detail: 'System Info', app: 'about', icon: ICONS.about },
    { name: 'Mission Control', detail: 'System Action', action: 'missionControl', icon: ICONS.finder },
    { name: 'Change Wallpaper', detail: 'System Action', action: 'wallpaper', icon: ICONS.wallpaper },
    { name: 'Toggle Dark Mode', detail: 'System Action', action: 'theme', icon: ICONS.theme },
    { name: 'Lock Screen', detail: 'System Action', action: 'lock', icon: ICONS.about }
  ];

  apps.forEach(item => {
    if (!ql || `${item.name} ${item.detail}`.toLowerCase().includes(ql)) results.push({ type: 'app', ...item });
  });

  if (ql) {
    Object.values(vfs.nodes).forEach(node => {
      if (!node.name || node.parentId === 'trash') return;
      if (node.name.toLowerCase().includes(ql) || (node.content && node.content.toLowerCase().includes(ql))) {
        results.push({
          type: 'vfs',
          nodeId: node.id,
          isFolder: node.type === 'folder',
          name: node.name,
          detail: vfsGetPath(node.id).replace(HOME_PATH, '~'),
          icon: fileIconSvg(node)
        });
      }
    });

    try {
      const savedNotes = JSON.parse(getStoredValue('mac-notes') || '[]');
      if (Array.isArray(savedNotes)) {
        savedNotes.forEach(n => {
          if (`${n.title} ${n.body}`.toLowerCase().includes(ql)) {
            results.push({ type: 'note', name: n.title || 'Untitled', detail: 'Note', icon: ICONS.notes });
          }
        });
      }
    } catch (error) {
      console.warn('Spotlight note search failed.', error);
    }
  }

  const shown = results.slice(0, 12);
  spotlightSelectedIndex = shown.length ? 0 : -1;
  spotlightResults.innerHTML = shown.length
    ? shown.map((item, i) => `
      <button class="spotlight-result${item.type === 'math' ? ' spotlight-math' : ''}${i === 0 ? ' selected' : ''}"
        id="spotlight-result-${i}" role="option" aria-selected="${i === 0}"
        data-kind="${item.type}"
        data-app="${item.app || ''}"
        data-action="${item.action || ''}"
        data-node-id="${item.nodeId || ''}"
        data-is-folder="${item.isFolder ? '1' : '0'}"
        data-math-val="${item.value || ''}">
        <span class="result-icon">${item.icon}</span>
        <span><strong>${escapeHtml(item.name)}</strong><small>${escapeHtml(item.detail)}</small></span>
      </button>`).join('')
    : '<div class="spotlight-result"><span>No Results</span></div>';
  updateSpotlightSelection();
}

function updateSpotlightSelection() {
  const items = spotlightResults.querySelectorAll('[role="option"]');
  items.forEach((result, index) => {
    const selected = index === spotlightSelectedIndex;
    result.classList.toggle('selected', selected);
    result.setAttribute('aria-selected', String(selected));
  });
  if (spotlightSelectedIndex >= 0 && items[spotlightSelectedIndex]) {
    spotlightInput.setAttribute('aria-activedescendant', items[spotlightSelectedIndex].id);
  } else {
    spotlightInput.removeAttribute('aria-activedescendant');
  }
}

function openSpotlight(returnFocus = document.activeElement) {
  closeMenus();
  closeMissionControl();
  spotlightReturnFocus = returnFocus;
  spotlight.inert = false;
  spotlight.classList.add('open');
  spotlight.setAttribute('aria-hidden', 'false');
  spotlightButton.setAttribute('aria-expanded', 'true');
  spotlightInput.setAttribute('aria-expanded', 'true');
  spotlightInput.value = '';
  renderSpotlight();
  setTimeout(() => { if (spotlight.classList.contains('open')) spotlightInput.focus(); }, 40);
}

function closeSpotlight(restoreFocus = false) {
  if (restoreFocus || spotlight.contains(document.activeElement)) {
    const focusTarget = spotlightReturnFocus?.isConnected && !spotlight.contains(spotlightReturnFocus)
      ? spotlightReturnFocus : spotlightButton;
    focusTarget.focus();
  }
  spotlight.classList.remove('open');
  spotlight.inert = true;
  spotlight.setAttribute('aria-hidden', 'true');
  spotlightButton.setAttribute('aria-expanded', 'false');
  spotlightInput.setAttribute('aria-expanded', 'false');
}

spotlightButton.addEventListener('click', () => openSpotlight());
spotlightInput.addEventListener('input', () => renderSpotlight(spotlightInput.value));
spotlightResults.addEventListener('click', event => {
  const result = event.target.closest('[role="option"]');
  if (!result) return;
  const kind = result.dataset.kind;
  if (kind === 'math') {
    navigator.clipboard?.writeText(result.dataset.mathVal).catch(() => {});
    showToast(`Copied ${result.dataset.mathVal}`);
    closeSpotlight(true);
    return;
  }
  if (kind === 'vfs') {
    if (result.dataset.isFolder === '1') openFinderAt(vfsGetPath(result.dataset.nodeId));
    else openVfsFile(result.dataset.nodeId);
    return;
  }
  if (kind === 'note') { openApp('notes'); return; }
  if (result.dataset.app) { openApp(result.dataset.app); return; }
  if (result.dataset.action === 'update') { openApp('settings', { tab: 'update' }); return; }
  if (result.dataset.action === 'missionControl') { openMissionControl(); return; }
  if (result.dataset.action === 'wallpaper') cycleWallpaper();
  if (result.dataset.action === 'theme') toggleTheme();
  if (result.dataset.action === 'lock') lockDesktop();
  closeSpotlight(true);
});

// ── Context Menu & Apple Menu & Bar Menus ────────────────────────────
function showContextMenu(x, y, invoker) {
  closeMenus();
  contextMenuReturnFocus = invoker;
  contextMenu.style.left = `${Math.max(0, Math.min(x, window.innerWidth - 220))}px`;
  contextMenu.style.top = `${Math.max(30, Math.min(y, window.innerHeight - 260))}px`;
  contextMenu.classList.add('open');
  contextMenu.setAttribute('aria-hidden', 'false');
  contextMenu.querySelector('button')?.focus();
}

desktop.addEventListener('contextmenu', event => {
  if (event.target.closest('.window, .dock, .menu-bar, .spotlight, .lock-screen')) return;
  event.preventDefault();
  showContextMenu(event.clientX, event.clientY, event.target.closest('.desktop-icon') || desktopIcons);
});

contextMenu.addEventListener('click', event => {
  const action = event.target.closest('[data-context]')?.dataset.context;
  if (!action) return;
  if (action === 'spotlight') openSpotlight(contextMenuReturnFocus);
  else if (action === 'wallpaper') cycleWallpaper();
  else if (action === 'darkMode') toggleTheme();
  else if (action === 'settings') openApp('settings');
  else if (action === 'desktopInfo') {
    const count = vfsChildren('desktop').length;
    showToast(`Macintosh HD · ${count} custom Desktop item${count === 1 ? '' : 's'}`);
  } else if (action === 'newFolder') {
    const node = vfsCreateFolder('desktop', 'Untitled Folder');
    pushNotification('Finder', `Created "${node.name}" on Desktop`);
  } else if (action === 'newFile') {
    const node = vfsCreateFile('desktop', 'Untitled.txt', '');
    pushNotification('Finder', `Created "${node.name}" on Desktop`);
  }
  closeMenus();
});

appleMenu.addEventListener('click', event => {
  const action = event.target.closest('[data-action]')?.dataset.action;
  if (!action) return;
  closeMenus();
  if (action === 'about') openApp('about');
  else if (action === 'systemSettings') openApp('settings');
  else if (action === 'softwareUpdate') openApp('settings', { tab: 'update' });
  else if (action === 'missionControl') openMissionControl();
  else if (action === 'lock') lockDesktop();
});

BAR_MENUS.forEach(({ buttonId, menuId }) => {
  const btn = document.getElementById(buttonId);
  const menu = document.getElementById(menuId);

  btn.addEventListener('click', event => {
    event.stopPropagation();
    const isOpen = menu.classList.contains('open');
    closeMenus();
    if (!isOpen) {
      if (menuId === 'windowMenu') updateWindowMenuList();
      menu.style.left = `${btn.getBoundingClientRect().left}px`;
      menu.classList.add('open');
      menu.setAttribute('aria-hidden', 'false');
      btn.setAttribute('aria-expanded', 'true');
      menu.querySelector('button')?.focus();
    }
  });

  btn.addEventListener('mouseenter', () => {
    const anyOpen = BAR_MENUS.some(m => document.getElementById(m.menuId).classList.contains('open'));
    if (anyOpen && !menu.classList.contains('open')) btn.click();
  });

  menu.addEventListener('click', event => {
    const target = event.target.closest('[data-action]');
    if (!target) return;
    const action = target.dataset.action;
    closeMenus();
    if (action === 'openApp' && target.dataset.app) openApp(target.dataset.app);
    else if (action === 'openFolder' && target.dataset.path) openFinderAt(target.dataset.path);
    else if (action === 'newFolder') {
      const node = vfsCreateFolder('desktop', 'Untitled Folder');
      pushNotification('Finder', `Created "${node.name}" on Desktop`);
    } else if (action === 'newFile') {
      const node = vfsCreateFile('desktop', 'Untitled.txt', '');
      pushNotification('Finder', `Created "${node.name}" on Desktop`);
    } else if (action === 'newWindow') openApp('finder', { allowMultiple: true, path: DESKTOP_PATH });
    else if (action === 'closeWindow') { const w = topWindow(); if (w) closeWindow(w); }
    else if (action === 'minimizeWindow') { const w = topWindow(); if (w) minimizeWindow(w); }
    else if (action === 'zoomWindow') { const w = topWindow(); if (w) toggleZoom(w); }
    else if (action === 'snapLeft') { const w = topWindow(); if (w) snapWindow(w, 'left'); }
    else if (action === 'snapRight') { const w = topWindow(); if (w) snapWindow(w, 'right'); }
    else if (action === 'toggleTheme') toggleTheme();
    else if (action === 'cycleWallpaper') cycleWallpaper();
    else if (action === 'missionControl') toggleMissionControl();
    else if (action === 'spotlight') openSpotlight();
    else if (action === 'softwareUpdate') openApp('settings', { tab: 'update' });
    else if (action === 'selectAllDesktop') desktopIcons.querySelectorAll('.desktop-icon').forEach(x => x.classList.add('selected'));
    else if (action === 'finderView') {
      const f = document.querySelector('.window[data-app="finder"]');
      if (f && f._setViewMode) f._setViewMode(target.dataset.mode);
      else showToast(`Switched Finder view to ${target.dataset.mode}`);
    } else if (action === 'editCmd') {
      showToast(`${target.dataset.cmd[0].toUpperCase()}${target.dataset.cmd.slice(1)} (use keyboard shortcut)`);
    }
  });
});

// ── Global Keyboard Shortcuts ────────────────────────────────────────
document.addEventListener('keydown', event => {
  if (lockScreen.classList.contains('open')) {
    if (event.key === 'Enter' || event.key === 'Escape') unlockDesktop();
    return;
  }

  const key = event.key.toLowerCase();
  const modifier = event.ctrlKey || event.metaKey;

  if (event.key === 'F3' || (event.ctrlKey && event.key === 'ArrowUp')) {
    event.preventDefault();
    toggleMissionControl();
    return;
  }
  if (modifier && event.shiftKey && key === 'l') {
    event.preventDefault();
    lockDesktop();
    return;
  }
  if (modifier && key === 'k') {
    event.preventDefault();
    openSpotlight();
    return;
  }
  if (modifier && key === 'd') {
    event.preventDefault();
    toggleTheme();
    return;
  }
  if (modifier && (key === 'w' || key === 'm')) {
    const active = topWindow();
    if (active) {
      event.preventDefault();
      if (key === 'w') closeWindow(active);
      else minimizeWindow(active);
    }
    return;
  }

  if (spotlight.classList.contains('open')) {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      const count = spotlightResults.querySelectorAll('[role="option"]').length;
      if (count) {
        event.preventDefault();
        spotlightSelectedIndex = (spotlightSelectedIndex + (event.key === 'ArrowDown' ? 1 : -1) + count) % count;
        updateSpotlightSelection();
      }
    } else if (event.key === 'Enter') {
      event.preventDefault();
      spotlightResults.querySelector('[aria-selected="true"]')?.click();
    }
  }

  if ((event.key === 'ContextMenu' || (event.shiftKey && event.key === 'F10'))
    && (event.target.closest?.('.desktop-icon') || event.target === desktopIcons)) {
    event.preventDefault();
    showContextMenu(window.innerWidth / 2, window.innerHeight / 2, event.target.closest?.('.desktop-icon') || desktopIcons);
  }

  const openMenu = desktop.querySelector('.menu-dropdown.open, .control-center.open, .context-menu.open');
  if (openMenu && ['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) {
    const items = Array.from(openMenu.querySelectorAll('button:not([disabled])'));
    if (!items.length) return;
    event.preventDefault();
    const cur = items.indexOf(document.activeElement);
    const next = event.key === 'Home' ? 0
      : event.key === 'End' ? items.length - 1
      : event.key === 'ArrowDown' ? (cur + 1 + items.length) % items.length
      : (cur <= 0 ? items.length - 1 : cur - 1);
    items[next].focus();
  }

  if (event.key === 'Escape') {
    if (missionControl.classList.contains('open')) closeMissionControl();
    if (spotlight.classList.contains('open')) closeSpotlight(true);
    closeMenus();
  }
});

// ── Boot / Init ──────────────────────────────────────────────────────
function init() {
  applyAccent();
  applyTheme();
  applyWallpaper();
  applyDockSettings();
  applyBrightness();
  applyConnectivity();
  renderControlWallpapers();
  renderDock();
  renderDesktopIcons();
  renderNotificationCenter();
  updateWindowMenuList();
  pushNotification('Welcome', `macOS ${OS_CODENAME} ${OS_VERSION} is ready`);
}

init();
