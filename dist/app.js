/* Кото-башня — HTML5 Canvas + TypeScript build */
(function () {
  'use strict';

  // ===== types.ts =====
// 0=none, 1=delete, 2=upgrade
const CatMood = {
  IDLE: 0,
  FALLING: 1,
  HAPPY: 2,
  SLEEPY: 3,
  WORRIED: 4,
}         ;


  // ===== data.ts =====
const TAU = Math.PI * 2;
const SAVE_KEY = 'koto_bashnya_save_v1';
const DAILY_BONUS_FISH = 25;
const START_BOOSTER_COST = 30;
const START_BOOSTER_MAX = 3;
const CAT_LEVELS                 = [
  { level: 0, name: 'Клубочек', radius: 14.0, points: 2, baseColor: '#F3DFC1', accentColor: '#D9BC96', earInner: '#F5A9B8', eyeColor: '#3B2B23', discoveryFish: 0 },
  { level: 1, name: 'Котёнок-малыш', radius: 16.0, points: 6, baseColor: '#FFC49B', accentColor: '#EA9A69', earInner: '#FF9EB5', eyeColor: '#3B2820', discoveryFish: 0 },
  { level: 2, name: 'Снежок', radius: 18.0, points: 12, baseColor: '#FAF7F2', accentColor: '#E4DDD5', earInner: '#FFA4BE', eyeColor: '#34313A', discoveryFish: 0 },
  { level: 3, name: 'Рыжик', radius: 20.5, points: 20, baseColor: '#FF9234', accentColor: '#CC580C', earInner: '#FFB6A3', eyeColor: '#2E231B', discoveryFish: 0 },
  { level: 4, name: 'Дымок', radius: 23.0, points: 32, baseColor: '#9BA6B6', accentColor: '#6F7B8E', earInner: '#E6A4B4', eyeColor: '#272B33', discoveryFish: 0 },
  { level: 5, name: 'Черныш', radius: 25.5, points: 48, baseColor: '#2D303D', accentColor: '#1B1D26', earInner: '#7A596A', eyeColor: '#FFD93D', discoveryFish: 10 },
  { level: 6, name: 'Сиамчик', radius: 28.0, points: 70, baseColor: '#F4E5C8', accentColor: '#54382E', earInner: '#8C6258', eyeColor: '#4FC3F7', discoveryFish: 15 },
  { level: 7, name: 'Мейн-кун', radius: 30.5, points: 100, baseColor: '#8E5B3A', accentColor: '#5D3820', earInner: '#D99B8C', eyeColor: '#2B1E16', discoveryFish: 20 },
  { level: 8, name: 'Толстяк-лежебока', radius: 33.0, points: 140, baseColor: '#FFF4E2', accentColor: '#EE8B3B', earInner: '#F5A6B8', eyeColor: '#35271F', discoveryFish: 25 },
  { level: 9, name: 'Принц Мур', radius: 35.5, points: 200, baseColor: '#9C6DD0', accentColor: '#F6C945', earInner: '#F3B4D4', eyeColor: '#2A1B3D', discoveryFish: 30 },
  { level: 10, name: 'Царь-Кот', radius: 38.0, points: 280, baseColor: '#FFCC38', accentColor: '#E08B14', earInner: '#FFE0A3', eyeColor: '#3D2408', discoveryFish: 40 },
  { level: 11, name: 'Мятный Пончик', radius: 40.5, points: 360, baseColor: '#B8EBD6', accentColor: '#6EC4A3', earInner: '#FFB6C8', eyeColor: '#2A423A', discoveryFish: 40 },
  { level: 12, name: 'Клубничка', radius: 43.0, points: 450, baseColor: '#FFB8C9', accentColor: '#E36D8B', earInner: '#FFE0E9', eyeColor: '#45222D', discoveryFish: 45 },
  { level: 13, name: 'Лавандик', radius: 46.0, points: 550, baseColor: '#D7C2FB', accentColor: '#9A7AE0', earInner: '#F5C2E2', eyeColor: '#31234A', discoveryFish: 45 },
  { level: 14, name: 'Медовик', radius: 48.5, points: 660, baseColor: '#F7CA74', accentColor: '#D18E2E', earInner: '#FFD6B8', eyeColor: '#422A12', discoveryFish: 50 },
  { level: 15, name: 'Пандочка', radius: 51.0, points: 780, baseColor: '#F6F7FB', accentColor: '#383D4A', earInner: '#8B8E9E', eyeColor: '#20232B', discoveryFish: 55 },
  { level: 16, name: 'Персик-Бариста', radius: 54.0, points: 920, baseColor: '#E8BC9F', accentColor: '#A96E4B', earInner: '#F6B4B0', eyeColor: '#3A2318', discoveryFish: 60 },
  { level: 17, name: 'Черничка', radius: 56.5, points: 1080, baseColor: '#A7D2F2', accentColor: '#5C90C7', earInner: '#E7BFE8', eyeColor: '#1E334D', discoveryFish: 65 },
  { level: 18, name: 'Карамелька', radius: 59.5, points: 1260, baseColor: '#EAA87C', accentColor: '#B86739', earInner: '#FFC4B8', eyeColor: '#3B2112', discoveryFish: 70 },
  { level: 19, name: 'Облачко', radius: 62.0, points: 1460, baseColor: '#EBF5FD', accentColor: '#B5D8F2', earInner: '#FFC2D6', eyeColor: '#354B66', discoveryFish: 75 },
  { level: 20, name: 'Матча-Кот', radius: 65.0, points: 1680, baseColor: '#C7E3A8', accentColor: '#7EA85B', earInner: '#F2C4C4', eyeColor: '#2C3E22', discoveryFish: 80 },
  { level: 21, name: 'Сакура', radius: 67.5, points: 1920, baseColor: '#FBDCE2', accentColor: '#E38DA3', earInner: '#FFF0F4', eyeColor: '#4A2634', discoveryFish: 85 },
  { level: 22, name: 'Звездочёт', radius: 70.5, points: 2200, baseColor: '#4E5D9E', accentColor: '#FFD66B', earInner: '#8A93C9', eyeColor: '#FFE680', discoveryFish: 95 },
  { level: 23, name: 'Пряник', radius: 73.5, points: 2500, baseColor: '#C98556', accentColor: '#FFF1DF', earInner: '#E6A492', eyeColor: '#382012', discoveryFish: 100 },
  { level: 24, name: 'Лимончик', radius: 76.0, points: 2850, baseColor: '#FFF099', accentColor: '#E5BD3E', earInner: '#FFD1B8', eyeColor: '#4A3A14', discoveryFish: 110 },
  { level: 25, name: 'Коралл', radius: 79.0, points: 3250, baseColor: '#FFA08C', accentColor: '#D96654', earInner: '#FFD5CC', eyeColor: '#42201C', discoveryFish: 120 },
  { level: 26, name: 'Лунный Мур', radius: 82.0, points: 3700, baseColor: '#CED9F0', accentColor: '#7F93BF', earInner: '#E4D4F4', eyeColor: '#243052', discoveryFish: 135 },
  { level: 27, name: 'Радужный Пух', radius: 84.5, points: 4200, baseColor: '#FFE6F2', accentColor: '#A8E6CF', earInner: '#FFD3B6', eyeColor: '#3C2D4F', discoveryFish: 150 },
  { level: 28, name: 'Космо-Кот', radius: 87.5, points: 4800, baseColor: '#5D3F99', accentColor: '#FF94D6', earInner: '#A882E0', eyeColor: '#7CE8FF', discoveryFish: 175 },
  { level: 29, name: 'Великий Мур-Император', radius: 90.0, points: 6000, baseColor: '#FFE066', accentColor: '#FF9E1C', earInner: '#FFF0B8', eyeColor: '#422406', discoveryFish: 250 },
];
const SPAWN_WEIGHTS_EARLY = [36, 30, 22, 12];
const SPAWN_WEIGHTS_MID = [27, 24, 22, 17, 10];
const SPAWN_WEIGHTS_HIGH = [21, 20, 20, 18, 13, 8];
const THEMES              = [
  {
    id: 'cafe',
    name: 'Котокафе',
    description: 'Тёплый солнечный зал с уютными полками',
    cost: 0,
    bgTop: '#FFF3DE',
    bgBottom: '#F2CFA6',
    panelBg: 'rgba(255, 249, 240, 0.91)',
    panelBorder: '#E0B282',
    textPrimary: '#4A2E1B',
    textMuted: '#875D3E',
    accent: '#E67E3C',
    jarTint: 'rgba(255, 255, 255, 0.22)',
    jarBorder: '#C98A55',
    jarHighlight: 'rgba(255, 255, 255, 0.60)',
    isDark: false,
  },
  {
    id: 'rooftop',
    name: 'Ночная крыша',
    description: 'Звёздное небо, луна и тёплые огоньки окон',
    cost: 150,
    bgTop: '#141B3A',
    bgBottom: '#2C3566',
    panelBg: 'rgba(30, 38, 76, 0.90)',
    panelBorder: '#6D7BC4',
    textPrimary: '#F5F0FF',
    textMuted: '#B6C0EA',
    accent: '#FFB84D',
    jarTint: 'rgba(184, 201, 255, 0.13)',
    jarBorder: '#8B9CE8',
    jarHighlight: 'rgba(220, 230, 255, 0.40)',
    isDark: true,
  },
  {
    id: 'cosmic',
    name: 'Космический мур',
    description: 'Лавандовая туманность и звёздные лапки',
    cost: 350,
    bgTop: '#23123D',
    bgBottom: '#54236B',
    panelBg: 'rgba(47, 24, 80, 0.90)',
    panelBorder: '#B97CEB',
    textPrimary: '#FFF2FF',
    textMuted: '#DEBBE8',
    accent: '#FF7CC3',
    jarTint: 'rgba(240, 184, 255, 0.14)',
    jarBorder: '#D994FF',
    jarHighlight: 'rgba(255, 230, 255, 0.40)',
    isDark: true,
  },
];

function safeReadStorage(key        )                {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeWriteStorage(key        , value        )       {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Ignore quota / privacy mode errors
  }
}

function finiteInt(val         , fallback        )         {
  if (typeof val === 'number' && Number.isFinite(val)) {
    return Math.trunc(val);
  }
  return fallback;
}
function clamp(v        , min        , max        )         {
  return v < min ? min : v > max ? max : v;
}
function lerp(a        , b        , t        )         {
  return a + (b - a) * t;
}
function hexToRgb(hex        )                           {
  const clean = hex.replace('#', '');
  const num = parseInt(clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean.slice(0, 6), 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}
function rgba(hex        , alpha        )         {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${clamp(alpha, 0, 1)})`;
}
function darkenHex(hex        , amount        )         {
  const [r, g, b] = hexToRgb(hex);
  const f = clamp(1 - amount, 0, 1);
  return `rgb(${Math.round(r * f)}, ${Math.round(g * f)}, ${Math.round(b * f)})`;
}
function lightenHex(hex        , amount        )         {
  const [r, g, b] = hexToRgb(hex);
  const f = clamp(amount, 0, 1);
  return `rgb(${Math.round(r + (255 - r) * f)}, ${Math.round(g + (255 - g) * f)}, ${Math.round(b + (255 - b) * f)})`;
}
function lerpHex(hexA        , hexB        , t        , alpha = 1)         {
  const [r1, g1, b1] = hexToRgb(hexA);
  const [r2, g2, b2] = hexToRgb(hexB);
  const k = clamp(t, 0, 1);
  const r = Math.round(r1 + (r2 - r1) * k);
  const g = Math.round(g1 + (g2 - g1) * k);
  const b = Math.round(b1 + (b2 - b1) * k);
  return alpha < 1 ? `rgba(${r}, ${g}, ${b}, ${alpha})` : `rgb(${r}, ${g}, ${b})`;
}
class GameDataStore {
  highScore = 0;
  fish = 0;
  unlockedThemes            = ['cafe'];
  activeTheme          = 'cafe';
  discoveredLevels           = [0, 1, 2, 3, 4];
  muted = false;
  lastDailyClaimDate = '';
  extraStartBoosters                                 = { shake: 0, delete: 0, upgrade: 0 };

          listeners                             = new Map();

  constructor() {
    this.load();
  }

  on(event        , fn          )       {
    let set = this.listeners.get(event);
    if (!set) {
      set = new Set();
      this.listeners.set(event, set);
    }
    set.add(fn);
  }

          emit(event        )       {
    const set = this.listeners.get(event);
    if (set) {
      for (const fn of set) fn();
    }
  }

  load()       {
    const rawStr = safeReadStorage(SAVE_KEY);
    if (rawStr) {
      try {
        const raw = JSON.parse(rawStr)                     ;
        this.highScore = Math.max(0, finiteInt(raw.highScore, 0));
        this.fish = Math.max(0, finiteInt(raw.fish, 0));
        this.muted = raw.muted === true;

        this.unlockedThemes = ['cafe'];
        if (Array.isArray(raw.unlockedThemes)) {
          for (const t of raw.unlockedThemes) {
            if ((t === 'cafe' || t === 'rooftop' || t === 'cosmic') && !this.unlockedThemes.includes(t)) {
              this.unlockedThemes.push(t);
            }
          }
        }
        const savedTheme = raw.activeTheme;
        if (savedTheme && this.unlockedThemes.includes(savedTheme)) {
          this.activeTheme = savedTheme;
        } else {
          this.activeTheme = 'cafe';
        }

        this.discoveredLevels = [0, 1, 2, 3, 4];
        if (Array.isArray(raw.discoveredLevels)) {
          for (const d of raw.discoveredLevels) {
            const lvl = finiteInt(d, -1);
            if (lvl >= 0 && lvl < CAT_LEVELS.length && !this.discoveredLevels.includes(lvl)) {
              this.discoveredLevels.push(lvl);
            }
          }
        }

        this.lastDailyClaimDate = typeof raw.lastDailyClaimDate === 'string' ? raw.lastDailyClaimDate : '';
        this.extraStartBoosters = { shake: 0, delete: 0, upgrade: 0 };
        if (raw.extraStartBoosters && typeof raw.extraStartBoosters === 'object') {
          for (const k of ['shake', 'delete', 'upgrade']                    ) {
            this.extraStartBoosters[k] = clamp(finiteInt(raw.extraStartBoosters[k], 0), 0, START_BOOSTER_MAX);
          }
        }
      } catch {
        // Fallback to defaults if corrupted
      }
    }
  }

  save()       {
    const payload           = {
      schemaVersion: 1,
      highScore: this.highScore,
      fish: this.fish,
      unlockedThemes: [...this.unlockedThemes],
      activeTheme: this.activeTheme,
      discoveredLevels: [...this.discoveredLevels],
      muted: this.muted,
      lastDailyClaimDate: this.lastDailyClaimDate,
      extraStartBoosters: { ...this.extraStartBoosters },
    };
    safeWriteStorage(SAVE_KEY, JSON.stringify(payload));
  }

  updateHighScore(score        )          {
    if (score > this.highScore) {
      this.highScore = score;
      this.save();
      this.emit('highScore');
      return true;
    }
    return false;
  }

  addFish(amount        )       {
    if (amount <= 0) return;
    this.fish += amount;
    this.save();
    this.emit('fish');
  }

  recordDiscoveredLevel(level        )         {
    if (level < 0 || level >= CAT_LEVELS.length) return 0;
    if (this.discoveredLevels.includes(level)) return 0;
    this.discoveredLevels.push(level);
    const bonus = CAT_LEVELS[level].discoveryFish;
    if (bonus > 0) {
      this.fish += bonus;
      this.emit('fish');
    }
    this.save();
    this.emit('discovered');
    return bonus;
  }

  isThemeUnlocked(id         )          {
    return this.unlockedThemes.includes(id);
  }

  getTheme(id          )            {
    const target = id || this.activeTheme;
    return THEMES.find((t) => t.id === target) || THEMES[0];
  }

  selectOrBuyTheme(id         )          {
    const theme = this.getTheme(id);
    if (this.isThemeUnlocked(id)) {
      this.activeTheme = id;
      this.save();
      this.emit('theme');
      return true;
    }
    if (this.fish >= theme.cost) {
      this.fish -= theme.cost;
      this.unlockedThemes.push(id);
      this.activeTheme = id;
      this.save();
      this.emit('fish');
      this.emit('theme');
      return true;
    }
    return false;
  }

  setMuted(val         )       {
    if (this.muted === val) return;
    this.muted = val;
    this.save();
    this.emit('mute');
  }

  pickSpawnLevel(currentScore = 0)         {
    let weights = SPAWN_WEIGHTS_EARLY;
    if (currentScore >= 1800) {
      weights = SPAWN_WEIGHTS_HIGH;
    } else if (currentScore >= 800) {
      weights = SPAWN_WEIGHTS_MID;
    }
    let total = 0;
    for (const w of weights) total += w;
    let roll = Math.floor(Math.random() * total) + 1;
    let acc = 0;
    for (let i = 0; i < weights.length; i++) {
      acc += weights[i];
      if (roll <= acc) return i;
    }
    return 0;
  }

  getCatInfo(level        )               {
    const idx = clamp(Math.trunc(level), 0, CAT_LEVELS.length - 1);
    return CAT_LEVELS[idx];
  }

  getTodayDateKey()         {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  canClaimDailyBonus()          {
    return this.lastDailyClaimDate !== this.getTodayDateKey();
  }

  claimDailyBonus()         {
    if (!this.canClaimDailyBonus()) return 0;
    this.lastDailyClaimDate = this.getTodayDateKey();
    this.fish += DAILY_BONUS_FISH;
    this.save();
    this.emit('fish');
    this.emit('goodies');
    return DAILY_BONUS_FISH;
  }

  getExtraStartBooster(bid                )         {
    return this.extraStartBoosters[bid] || 0;
  }

  getTotalExtraStartBoosters()         {
    return this.extraStartBoosters.shake + this.extraStartBoosters.delete + this.extraStartBoosters.upgrade;
  }

  buyStartBooster(bid                )          {
    const cur = this.extraStartBoosters[bid];
    if (cur >= START_BOOSTER_MAX || this.fish < START_BOOSTER_COST) return false;
    this.fish -= START_BOOSTER_COST;
    this.extraStartBoosters[bid] = cur + 1;
    this.save();
    this.emit('fish');
    this.emit('goodies');
    return true;
  }

  grantStartBooster(bid                )          {
    const cur = this.extraStartBoosters[bid];
    if (cur >= START_BOOSTER_MAX) return false;
    this.extraStartBoosters[bid] = cur + 1;
    this.save();
    this.emit('goodies');
    return true;
  }

  consumeExtraStartBoosters()                                 {
    const copy = { ...this.extraStartBoosters };
    const hadAny = copy.shake > 0 || copy.delete > 0 || copy.upgrade > 0;
    this.extraStartBoosters = { shake: 0, delete: 0, upgrade: 0 };
    if (hadAny) {
      this.save();
      this.emit('goodies');
    }
    return copy;
  }
}
const gameData = new GameDataStore();


  // ===== vkBridge.ts =====
const INTERSTITIAL_COOLDOWN_MS = 60000;
const INTERSTITIAL_MIN_ROUND_MS = 20000;
const SIMULATED_AD_DURATION_MS = 500;

let vkInitialized = false;
let vkAvailable = false;
function hasVKBridge()          {
  try {
    return Boolean(window.vkBridge && typeof window.vkBridge.send === 'function');
  } catch {
    return false;
  }
}
function isVKEnvironment()          {
  return vkAvailable && hasVKBridge();
}
async function initVKBridge()                   {
  if (vkInitialized) return vkAvailable;
  vkInitialized = true;

  // Wait briefly if async script is still loading inside VK iframe
  const deadline = performance.now() + 1500;
  while (!hasVKBridge() && performance.now() < deadline) {
    // If not in an iframe and no vk_app_id query param, don't stall startup
    const inVKHint = window.location.search.includes('vk_') || window.self !== window.top;
    if (!inVKHint) break;
    await new Promise((r) => setTimeout(r, 60));
  }

  if (!hasVKBridge()) {
    vkAvailable = false;
    return false;
  }

  try {
    const initPromise = window.vkBridge .send('VKWebAppInit');
    const timeoutPromise = new Promise       ((_, reject) =>
      setTimeout(() => reject(new Error('VKWebAppInit timeout')), 1500)
    );
    await Promise.race([initPromise, timeoutPromise]);
    vkAvailable = true;
    return true;
  } catch {
    vkAvailable = false;
    return false;
  }
}
async function showNativeVKAd(format                           )                                                {
  if (!hasVKBridge()) {
    return { usedNative: false, ok: false };
  }
  try {
    const adPromise = window.vkBridge .send('VKWebAppShowNativeAds', { ad_format: format });
    const timeoutPromise = new Promise                         ((resolve) =>
      setTimeout(() => resolve({ result: false }), 35000)
    );
    const data = await Promise.race([adPromise, timeoutPromise]);
    const ok = format === 'interstitial' ? true : Boolean(data && data.result);
    return { usedNative: true, ok };
  } catch {
    return { usedNative: false, ok: false };
  }
}


  // ===== audio.ts =====
const MERGE_STAGGER_SEC = 0.08;
const MAX_PENDING_MERGES = 4;

// Gentle C-major pentatonic ratios around C5
const MELODIC_RATIOS = [0.749, 0.841, 0.944, 1.0, 1.122, 1.26, 1.335, 1.498];
class SoundManager {
          ctx                      = null;
          masterGain                  = null;
          bgmGain                  = null;
          sfxGain                  = null;

          pausedByAd = false;
          pausedByFocus = false;
          pausedByGame = false;

          lastMeowMs = -1000;
          lastBumpMs = -1000;
          lastPurrMs = -1000;
          lastMergeMs = -1000;
          lastFanfareMs = -1000;
          lastWarningMs = -1000;

          pendingMerges                      = [];
          mergeStaggerTimer = 0;

          bgmInterval                = null;
          bgmStep = 0;

  constructor() {
    gameData.on('mute', () => this.applyAudioState());

    document.addEventListener('visibilitychange', () => {
      this.pausedByFocus = document.hidden;
      this.applyAudioState();
    });
    window.addEventListener('blur', () => {
      this.pausedByFocus = true;
      this.applyAudioState();
    });
    window.addEventListener('focus', () => {
      this.pausedByFocus = false;
      this.applyAudioState();
    });
  }

  unlock()       {
    if (this.pausedByFocus) {
      this.pausedByFocus = false;
    }
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window                                                          ).webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.82;
      this.masterGain.connect(this.ctx.destination);

      this.bgmGain = this.ctx.createGain();
      this.bgmGain.gain.value = 0.14;
      this.bgmGain.connect(this.masterGain);

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = 0.55;
      this.sfxGain.connect(this.masterGain);

      this.startBgmLoop();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    this.applyAudioState();
  }

  setSystemPause(paused         )       {
    this.pausedByAd = paused;
    this.applyAudioState();
  }

  setGamePaused(paused         )       {
    this.pausedByGame = paused;
    this.applyAudioState();
  }

          isSfxSilent()          {
    return gameData.muted || this.pausedByAd || this.pausedByFocus;
  }

          isBgmSilent()          {
    return gameData.muted || this.pausedByAd || this.pausedByFocus || this.pausedByGame;
  }

          applyAudioState()       {
    if (!this.ctx || !this.bgmGain || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    const bgmTarget = this.isBgmSilent() ? 0 : 0.14;
    const sfxTarget = this.isSfxSilent() ? 0 : 0.55;
    this.bgmGain.gain.setTargetAtTime(bgmTarget, now, 0.05);
    this.sfxGain.gain.setTargetAtTime(sfxTarget, now, 0.03);
    if (this.isSfxSilent()) {
      this.pendingMerges.length = 0;
      this.mergeStaggerTimer = 0;
    }
  }

  update(dt        )       {
    if (this.pendingMerges.length === 0) {
      this.mergeStaggerTimer = 0;
      return;
    }
    if (this.isSfxSilent()) {
      this.pendingMerges.length = 0;
      this.mergeStaggerTimer = 0;
      return;
    }
    this.mergeStaggerTimer -= dt;
    if (this.mergeStaggerTimer <= 0) {
      const item = this.pendingMerges.shift();
      if (item) this.fireMergeSound(item.level, item.combo);
      this.mergeStaggerTimer = MERGE_STAGGER_SEC;
    }
  }

          startBgmLoop()       {
    if (this.bgmInterval !== null) return;
    // Cozy lo-fi cafe progression: Cmaj7 -> Am7 -> Fmaj7 -> G6
    const chords             = [
      [261.63, 329.63, 392.0, 493.88],
      [220.0, 261.63, 329.63, 392.0],
      [174.61, 220.0, 261.63, 329.63],
      [196.0, 246.94, 293.66, 329.63],
    ];
    const melody           = [
      523.25, 0, 659.25, 587.33, 523.25, 0, 440.0, 0,
      392.0, 440.0, 523.25, 0, 493.88, 0, 392.0, 0,
    ];
    const stepMs = 420; // ~71 BPM eighth notes, super cozy & relaxed

    this.bgmInterval = window.setInterval(() => {
      if (!this.ctx || !this.bgmGain || this.ctx.state !== 'running' || this.isBgmSilent()) return;
      const now = this.ctx.currentTime;
      const step = this.bgmStep % 16;
      const chordIdx = Math.floor(step / 4);
      const chord = chords[chordIdx];

      // Soft warm pad chord on beat 0 of each bar
      if (step % 4 === 0) {
        for (const freq of chord) {
          this.playBgmTone(freq, now, 1.55, 0.085, 'sine');
        }
      } else if (step % 4 === 2) {
        // Gentle bass/mid pulse
        this.playBgmTone(chord[0] * 0.5, now, 0.65, 0.09, 'triangle');
      }

      // Delicate music-box melody note
      const melFreq = melody[step];
      if (melFreq > 0) {
        this.playBgmTone(melFreq, now, 0.55, 0.075, 'sine');
      }

      this.bgmStep = (this.bgmStep + 1) % 16;
    }, stepMs);
  }

          playBgmTone(freq        , startTime        , duration        , peak        , type                )       {
    if (!this.ctx || !this.bgmGain) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peak, startTime + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
    osc.connect(gain);
    gain.connect(this.bgmGain);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

          levelRatio(catLevel        )         {
    return clamp(catLevel / Math.max(1, CAT_LEVELS.length - 1), 0, 1);
  }

          playTone(
    freqStart        ,
    freqEnd        ,
    duration        ,
    vol        ,
    type                 = 'sine',
    delay = 0
  )       {
    if (this.isSfxSilent() || !this.ctx || !this.sfxGain || this.ctx.state !== 'running') return;
    const t0 = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, t0);
    if (freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), t0 + duration);
    }
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.linearRampToValueAtTime(vol, t0 + Math.min(0.018, duration * 0.2));
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(t0);
    osc.stop(t0 + duration + 0.02);
  }

  playClick()       {
    const pitch = 0.96 + Math.random() * 0.08;
    this.playTone(580 * pitch, 420 * pitch, 0.055, 0.16, 'sine');
  }

  playDrop(catLevel = 0)       {
    const pitch = lerp(1.08, 0.86, this.levelRatio(catLevel)) * (0.97 + Math.random() * 0.06);
    this.playTone(360 * pitch, 195 * pitch, 0.11, 0.22, 'sine');
  }

  playMeow(catLevel = 0, vol = 0.16, minGapMs = 240)       {
    const now = performance.now();
    if (minGapMs > 0 && now - this.lastMeowMs < minGapMs) return;
    this.lastMeowMs = now;
    if (this.isSfxSilent() || !this.ctx || !this.sfxGain || this.ctx.state !== 'running') return;

    const pitch = lerp(1.16, 0.78, this.levelRatio(catLevel)) * (0.97 + Math.random() * 0.06);
    const t0 = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    const base = 520 * pitch;
    osc.frequency.setValueAtTime(base * 0.85, t0);
    osc.frequency.exponentialRampToValueAtTime(base * 1.28, t0 + 0.09);
    osc.frequency.exponentialRampToValueAtTime(base * 0.76, t0 + 0.24);

    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1100 * pitch, t0);
    filter.Q.value = 1.8;

    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.linearRampToValueAtTime(vol, t0 + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.26);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(t0);
    osc.stop(t0 + 0.28);
  }

  playPurr(duration = 0.26, vol = 0.12, pitch = 1.0)       {
    if (this.isSfxSilent() || !this.ctx || !this.sfxGain || this.ctx.state !== 'running') return;
    const t0 = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(110 * pitch, t0);

    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(24, t0);
    lfoGain.gain.setValueAtTime(vol * 0.5, t0);

    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.linearRampToValueAtTime(vol, t0 + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);

    lfo.connect(lfoGain);
    lfoGain.connect(gain.gain);
    osc.connect(gain);
    gain.connect(this.sfxGain);

    osc.start(t0);
    lfo.start(t0);
    osc.stop(t0 + duration + 0.02);
    lfo.stop(t0 + duration + 0.02);
  }

  playPurrHappy()       {
    const now = performance.now();
    if (now - this.lastPurrMs < 280) return;
    this.lastPurrMs = now;
    this.playPurr(0.32, 0.16, 1.0);
    this.playTone(523.25, 659.25, 0.18, 0.14, 'sine', 0.04);
  }

  playBump(intensity        , catLevel = 0, isLanding = false)       {
    const now = performance.now();
    if (!isLanding && now - this.lastBumpMs < 85) return;
    this.lastBumpMs = now;
    const ci = clamp(intensity, 0, 1);
    const vol = lerp(0.08, 0.22, ci);
    const p = 0.9 + Math.random() * 0.18;
    this.playTone(170 * p, 95 * p, 0.075, vol, 'sine');
    if (isLanding) {
      this.playMeow(catLevel, lerp(0.11, 0.18, ci), 340);
    } else if (ci > 0.78) {
      this.playMeow(catLevel, 0.1, 650);
    }
  }

  playMerge(newLevel        , combo        )       {
    if (this.isSfxSilent()) return;
    const now = performance.now();
    if (now - this.lastMergeMs < 70 && this.pendingMerges.length < MAX_PENDING_MERGES) {
      this.pendingMerges.push({ level: newLevel, combo });
      if (this.mergeStaggerTimer <= 0) {
        this.mergeStaggerTimer = MERGE_STAGGER_SEC;
      }
      return;
    }
    this.fireMergeSound(newLevel, combo);
  }

          fireMergeSound(newLevel        , combo        )       {
    const now = performance.now();
    this.lastMergeMs = now;
    const baseStep = Math.floor(this.levelRatio(newLevel) * 4);
    const step = clamp(baseStep + Math.min(Math.max(combo - 1, 0), 3), 0, MELODIC_RATIOS.length - 1);
    const ratio = MELODIC_RATIOS[step];
    const duck = Math.max(0.55, 1 - Math.max(combo - 1, 0) * 0.08);
    const freq = 523.25 * ratio;

    this.playTone(freq * 0.75, freq, 0.16, 0.26 * duck, 'sine');
    this.playTone(freq * 1.25, freq * 1.5, 0.22, 0.15 * duck, 'triangle', 0.045);

    if (now - this.lastPurrMs >= 260) {
      this.lastPurrMs = now;
      const purrPitch = lerp(1.04, 0.88, this.levelRatio(newLevel));
      this.playPurr(0.22, 0.11, purrPitch);
    }
  }

  playFanfare()       {
    const now = performance.now();
    if (now - this.lastFanfareMs < 300) return;
    this.lastFanfareMs = now;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((f, i) => {
      this.playTone(f, f, 0.26, 0.18, 'triangle', i * 0.075);
    });
  }

  playKingMerge()       {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((f, i) => {
      this.playTone(f, f * 1.01, 0.42, 0.22, 'triangle', i * 0.07);
    });
    this.playPurrHappy();
  }

  playShake()       {
    this.playTone(150, 95, 0.14, 0.22, 'triangle', 0);
    this.playTone(185, 110, 0.14, 0.18, 'triangle', 0.11);
    this.playTone(165, 100, 0.15, 0.16, 'triangle', 0.22);
  }

  playDelete()       {
    this.playTone(460, 220, 0.16, 0.22, 'sine');
    this.playTone(320, 150, 0.12, 0.14, 'triangle', 0.04);
  }

  playUpgrade()       {
    this.playTone(440, 587.33, 0.14, 0.2, 'sine', 0);
    this.playTone(587.33, 880, 0.22, 0.2, 'triangle', 0.08);
    const now = performance.now();
    if (now - this.lastPurrMs >= 260) {
      this.lastPurrMs = now;
      this.playPurr(0.24, 0.12, 1.04);
    }
  }

  playWarning()       {
    const now = performance.now();
    if (now - this.lastWarningMs < 450) return;
    this.lastWarningMs = now;
    this.playTone(440, 392, 0.11, 0.14, 'sine');
  }

  playGameOver()       {
    const notes = [440, 392, 349.23, 293.66];
    notes.forEach((f, i) => {
      this.playTone(f, f * 0.97, 0.28, 0.18, 'sine', i * 0.11);
    });
  }
}
const soundManager = new SoundManager();


  // ===== catRenderer.ts =====
function drawCircle(ctx                          , x        , y        , r        , color        )       {
  if (r <= 0.1) return;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TAU);
  ctx.fillStyle = color;
  ctx.fill();
}

function drawArc(
  ctx                          ,
  x        ,
  y        ,
  r        ,
  a0        ,
  a1        ,
  color        ,
  width        
)       {
  if (r <= 0.1) return;
  ctx.beginPath();
  ctx.arc(x, y, r, a0, a1);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.stroke();
}

function drawLine(
  ctx                          ,
  x0        ,
  y0        ,
  x1        ,
  y1        ,
  color        ,
  width        
)       {
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(x1, y1);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.stroke();
}

function drawPolygon(ctx                          , pts                    , color        )       {
  if (pts.length < 3) return;
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) {
    ctx.lineTo(pts[i][0], pts[i][1]);
  }
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

function drawPolyline(ctx                          , pts                    , color        , width        , close = false)       {
  if (pts.length < 2) return;
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) {
    ctx.lineTo(pts[i][0], pts[i][1]);
  }
  if (close) ctx.closePath();
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.stroke();
}

function drawEllipse(
  ctx                          ,
  x        ,
  y        ,
  rx        ,
  ry        ,
  color        ,
  rot = 0
)       {
  if (rx <= 0.1 || ry <= 0.1) return;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, TAU);
  ctx.fillStyle = color;
  ctx.fill();
}
function drawPawPrint(
  ctx                          ,
  cx        ,
  cy        ,
  size        ,
  color        ,
  rot = 0
)       {
  const c = Math.cos(rot);
  const s = Math.sin(rot);
  const pt = (lx        , ly        )                   => [cx + lx * c - ly * s, cy + lx * s + ly * c];
  const [p0x, p0y] = pt(0, size * 0.18);
  drawCircle(ctx, p0x, p0y, size * 0.34, color);
  const toes                             = [
    [-0.34, -0.16, 0.15],
    [-0.12, -0.32, 0.16],
    [0.14, -0.32, 0.16],
    [0.34, -0.16, 0.15],
  ];
  for (const [tx, ty, tr] of toes) {
    const [px, py] = pt(tx * size, ty * size);
    drawCircle(ctx, px, py, size * tr, color);
  }
}
function drawStar(
  ctx                          ,
  cx        ,
  cy        ,
  radius        ,
  color        ,
  rot = 0
)       {
  const pts                     = [];
  for (let i = 0; i < 10; i++) {
    const a = rot + (i * Math.PI) / 5 - Math.PI * 0.5;
    const rr = i % 2 === 0 ? radius : radius * 0.44;
    pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]);
  }
  drawPolygon(ctx, pts, color);
}
function drawFishIcon(ctx                          , cx        , cy        , size        , color        )       {
  drawEllipse(ctx, cx - size * 0.08, cy, size * 0.54, size * 0.34, color);
  drawPolygon(
    ctx,
    [
      [cx + size * 0.34, cy],
      [cx + size * 0.72, cy - size * 0.34],
      [cx + size * 0.72, cy + size * 0.34],
    ],
    color
  );
  drawCircle(ctx, cx - size * 0.32, cy - size * 0.06, size * 0.09, '#FFFFFF');
  drawCircle(ctx, cx - size * 0.34, cy - size * 0.06, size * 0.045, '#243040');
}
function drawCrownIcon(ctx                          , cx        , cy        , size        , isImperial = false)       {
  const gold = '#FFD93D';
  const goldDark = '#B8730B';
  const pts                     = [
    [cx - size * 0.72, cy + size * 0.22],
    [cx - size * 0.85, cy - size * 0.45],
    [cx - size * 0.34, cy - size * 0.08],
    [cx, cy + (isImperial ? -size * 0.68 : -size * 0.62)],
    [cx + size * 0.34, cy - size * 0.08],
    [cx + size * 0.85, cy - size * 0.45],
    [cx + size * 0.72, cy + size * 0.22],
  ];
  drawPolygon(ctx, pts, gold);
  drawPolyline(ctx, pts, goldDark, clamp(size * 0.11, 1.4, 2.8), true);
  drawCircle(ctx, cx, cy - size * 0.02, size * 0.15, '#E53935');
  drawCircle(ctx, cx - size * 0.42, cy + size * 0.04, size * 0.11, '#29B6F6');
  drawCircle(ctx, cx + size * 0.42, cy + size * 0.04, size * 0.11, '#29B6F6');
  if (isImperial) {
    drawCircle(ctx, cx, cy - size * 0.68, size * 0.12, '#FFF7C2');
    drawCircle(ctx, cx - size * 0.85, cy - size * 0.45, size * 0.09, '#FFF7C2');
    drawCircle(ctx, cx + size * 0.85, cy - size * 0.45, size * 0.09, '#FFF7C2');
  }
}

function drawPointyEars(
  ctx                          ,
  cx        ,
  cy        ,
  r        ,
  base        ,
  earInner        ,
  outlineCol        ,
  outlineW        ,
  hasTufts         ,
  darkEars         ,
  accent        
)       {
  const earCol = darkEars ? accent : base;
  for (const side of [-1, 1]) {
    const b1x = cx + side * r * 0.22;
    const b1y = cy - r * 0.72;
    const b2x = cx + side * r * 0.76;
    const b2y = cy - r * 0.36;
    const tx = cx + side * r * 0.68;
    const ty = cy - r * 1.12;
    drawPolygon(ctx, [[b1x, b1y], [tx, ty], [b2x, b2y]], earCol);
    const mbx = (b1x + b2x) * 0.5;
    const mby = (b1y + b2y) * 0.5;
    drawPolygon(
      ctx,
      [
        [lerp(b1x, mbx, 0.28), lerp(b1y, mby, 0.28)],
        [lerp(tx, mbx, 0.26), lerp(ty, mby, 0.26)],
        [lerp(b2x, mbx, 0.28), lerp(b2y, mby, 0.28)],
      ],
      earInner
    );
    drawLine(ctx, b1x, b1y, tx, ty, outlineCol, outlineW);
    drawLine(ctx, tx, ty, b2x, b2y, outlineCol, outlineW);
    if (hasTufts) {
      drawLine(ctx, tx, ty, tx + side * r * 0.08, ty - r * 0.18, outlineCol, outlineW * 1.1);
    }
  }
}

function drawLopEars(
  ctx                          ,
  cx        ,
  cy        ,
  r        ,
  base        ,
  accent        ,
  outlineCol        ,
  outlineW        
)       {
  const col = lerpHex(accent, base, 0.45);
  for (const side of [-1, 1]) {
    const pts                     = [
      [cx + side * r * 0.32, cy - r * 0.74],
      [cx + side * r * 0.88, cy - r * 0.62],
      [cx + side * r * 0.92, cy - r * 0.24],
      [cx + side * r * 0.66, cy - r * 0.34],
    ];
    drawPolygon(ctx, pts, col);
    drawPolyline(ctx, pts, outlineCol, outlineW, false);
  }
}

function drawCheekTuft(
  ctx                          ,
  cx        ,
  cy        ,
  r        ,
  side        ,
  base        ,
  outline        
)       {
  const pts                     = [
    [cx + side * r * 0.84, cy + r * 0.05],
    [cx + side * r * 1.1, cy + r * 0.22],
    [cx + side * r * 0.88, cy + r * 0.36],
  ];
  drawPolygon(ctx, pts, base);
  drawPolyline(ctx, pts, outline, clamp(r * 0.05, 1.5, 3.0), false);
}

function drawSoftShading(ctx                          , cx        , cy        , r        , shadeHex        )       {
  const steps = 12;
  const pts                     = [];
  for (let i = 0; i <= steps; i++) {
    const a = lerp(0.15 * Math.PI, 0.92 * Math.PI, i / steps);
    pts.push([cx + Math.cos(a) * r * 0.97, cy + Math.sin(a) * r * 0.97]);
  }
  for (let i = steps; i >= 0; i--) {
    const a = lerp(0.15 * Math.PI, 0.92 * Math.PI, i / steps);
    const innerR = 0.82 + 0.12 * Math.abs(Math.cos(a - 0.55 * Math.PI));
    pts.push([cx + Math.cos(a) * r * innerR, cy + Math.sin(a) * r * innerR]);
  }
  ctx.save();
  ctx.globalAlpha = 0.36;
  drawPolygon(ctx, pts, shadeHex);
  ctx.restore();
}

function drawYarnLines(ctx                          , cx        , cy        , r        , col        )       {
  const w = clamp(r * 0.07, 1.2, 2.4);
  drawArc(ctx, cx - r * 0.25, cy - r * 0.45, r * 0.42, 0.2, 1.4, col, w);
  drawArc(ctx, cx + r * 0.3, cy - r * 0.42, r * 0.4, 1.7, 2.9, col, w);
}

function drawForeheadStripes(ctx                          , cx        , cy        , r        , col        , count        )       {
  const w = clamp(r * 0.09, 1.8, 5.2);
  if (count === 2) {
    drawLine(ctx, cx - r * 0.14, cy - r * 0.86, cx - r * 0.1, cy - r * 0.54, col, w);
    drawLine(ctx, cx + r * 0.14, cy - r * 0.86, cx + r * 0.1, cy - r * 0.54, col, w);
  } else {
    drawLine(ctx, cx, cy - r * 0.9, cx, cy - r * 0.52, col, w);
    drawLine(ctx, cx - r * 0.24, cy - r * 0.82, cx - r * 0.18, cy - r * 0.54, col, w * 0.88);
    drawLine(ctx, cx + r * 0.24, cy - r * 0.82, cx + r * 0.18, cy - r * 0.54, col, w * 0.88);
  }
}

function drawSideStripes(ctx                          , cx        , cy        , r        , col        )       {
  const w = clamp(r * 0.08, 1.8, 4.2);
  for (const side of [-1, 1]) {
    drawLine(ctx, cx + side * r * 0.9, cy - r * 0.12, cx + side * r * 0.64, cy - r * 0.06, col, w);
    drawLine(ctx, cx + side * r * 0.9, cy + r * 0.1, cx + side * r * 0.66, cy + r * 0.14, col, w);
  }
}

function drawSpots(
  ctx                          ,
  cx        ,
  cy        ,
  r        ,
  col        ,
  offsets                    ,
  ratio        
)       {
  const sr = r * ratio;
  for (const [ox, oy] of offsets) {
    drawCircle(ctx, cx + ox * r, cy + oy * r, sr, col);
  }
}

function drawFurStars(
  ctx                          ,
  cx        ,
  cy        ,
  r        ,
  col        ,
  offsets                    ,
  ratio        
)       {
  const sr = r * ratio;
  offsets.forEach(([ox, oy], i) => {
    drawStar(ctx, cx + ox * r, cy + oy * r, sr, col, i * 0.4);
  });
}

function drawBowTie(
  ctx                          ,
  cx        ,
  cy        ,
  size        ,
  bowCol = '#E84A7F',
  bowDark = '#A82452'
)       {
  const w = clamp(size * 0.12, 1.2, 2.2);
  const left                     = [
    [cx, cy],
    [cx - size, cy - size * 0.55],
    [cx - size, cy + size * 0.55],
  ];
  const right                     = [
    [cx, cy],
    [cx + size, cy - size * 0.55],
    [cx + size, cy + size * 0.55],
  ];
  drawPolygon(ctx, left, bowCol);
  drawPolygon(ctx, right, bowCol);
  drawPolyline(ctx, left, bowDark, w, true);
  drawPolyline(ctx, right, bowDark, w, true);
  drawCircle(ctx, cx, cy, size * 0.28, '#FFD54F');
  drawArc(ctx, cx, cy, size * 0.28, 0, TAU, bowDark, w);
}

function drawScarf(ctx                          , cx        , cy        , r        , mainCol        , stripeCol        )       {
  const bandW = clamp(r * 0.18, 2.6, 12.0);
  const dark = darkenHex(mainCol, 0.3);
  drawArc(ctx, cx, cy + r * 0.18, r * 0.76, Math.PI * 0.24, Math.PI * 0.76, dark, bandW + 2.2);
  drawArc(ctx, cx, cy + r * 0.18, r * 0.76, Math.PI * 0.25, Math.PI * 0.75, mainCol, bandW);
  for (const ang of [Math.PI * 0.36, Math.PI * 0.5, Math.PI * 0.64]) {
    const rIn = r * 0.76 - bandW * 0.42;
    const rOut = r * 0.76 + bandW * 0.42;
    drawLine(
      ctx,
      cx + Math.cos(ang) * rIn,
      cy + r * 0.18 + Math.sin(ang) * rIn,
      cx + Math.cos(ang) * rOut,
      cy + r * 0.18 + Math.sin(ang) * rOut,
      stripeCol,
      clamp(r * 0.06, 1.4, 4.0)
    );
  }
  const tail                     = [
    [cx + r * 0.34, cy + r * 0.66],
    [cx + r * 0.58, cy + r * 0.6],
    [cx + r * 0.66, cy + r * 0.96],
    [cx + r * 0.4, cy + r * 0.98],
  ];
  drawPolygon(ctx, tail, mainCol);
  drawPolyline(ctx, tail, dark, clamp(r * 0.035, 1.0, 2.0), true);
}

function drawGlasses(ctx                          , cx        , cy        , r        , frameCol        )       {
  const eyeDx = r * 0.27;
  const eyeY = cy - r * 0.04;
  const gr = r * 0.205;
  const w = clamp(r * 0.048, 1.3, 3.0);
  for (const side of [-1, 1]) {
    const ex = cx + side * eyeDx;
    drawCircle(ctx, ex, eyeY, gr, 'rgba(255,255,255,0.16)');
    drawArc(ctx, ex, eyeY, gr, 0, TAU, frameCol, w);
  }
  drawLine(ctx, cx - eyeDx + gr, eyeY, cx + eyeDx - gr, eyeY, frameCol, w);
}

function drawBeret(ctx                          , cx        , cy        , size        , col        , outlineCol        )       {
  const w = clamp(size * 0.07, 1.3, 2.6);
  drawEllipse(ctx, cx, cy, size * 0.82, size * 0.34, col, -0.14);
  drawLine(ctx, cx - size * 0.06, cy - size * 0.3, cx - size * 0.12, cy - size * 0.46, outlineCol, w * 1.1);
  drawArc(ctx, cx, cy + size * 0.12, size * 0.64, Math.PI * 1.08, Math.PI * 1.88, outlineCol, w);
}

function drawFlower(ctx                          , cx        , cy        , size        , petalCol        , centerCol        )       {
  const pr = size * 0.42;
  const dist = size * 0.46;
  for (let i = 0; i < 5; i++) {
    const a = (i * TAU) / 5 - Math.PI * 0.5;
    drawCircle(ctx, cx + Math.cos(a) * dist, cy + Math.sin(a) * dist, pr, petalCol);
  }
  drawCircle(ctx, cx, cy, size * 0.32, centerCol);
}

function drawSprout(ctx                          , cx        , cy        , size        )       {
  const w = clamp(size * 0.16, 1.5, 3.2);
  drawLine(ctx, cx, cy + size * 0.25, cx, cy - size * 0.38, '#5A9E47', w);
  drawEllipse(ctx, cx - size * 0.38, cy - size * 0.42, size * 0.4, size * 0.2, '#8CD46C', -0.45);
  drawEllipse(ctx, cx + size * 0.38, cy - size * 0.42, size * 0.4, size * 0.2, '#8CD46C', 0.45);
}

function drawTiara(ctx                          , cx        , cy        , size        )       {
  const col = '#FFE8F5';
  const rim = '#C97EA8';
  const w = clamp(size * 0.1, 1.3, 2.4);
  drawArc(ctx, cx, cy + size * 0.42, size * 0.84, Math.PI * 1.18, Math.PI * 1.82, rim, w);
  drawCircle(ctx, cx, cy - size * 0.36, size * 0.18, col);
  drawArc(ctx, cx, cy - size * 0.36, size * 0.18, 0, TAU, rim, w * 0.75);
  for (const side of [-1, 1]) {
    drawCircle(ctx, cx + side * size * 0.38, cy - size * 0.2, size * 0.12, col);
    drawCircle(ctx, cx + side * size * 0.66, cy + size * 0.02, size * 0.09, col);
  }
}

function drawHalo(ctx                          , cx        , cy        , size        , colHex        )       {
  const w = clamp(size * 0.14, 1.8, 4.2);
  ctx.beginPath();
  ctx.ellipse(cx, cy, size, size * 0.3, 0, 0, TAU);
  ctx.strokeStyle = rgba(colHex, 0.42);
  ctx.lineWidth = w * 2.1;
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(cx, cy, size, size * 0.3, 0, 0, TAU);
  ctx.strokeStyle = colHex;
  ctx.lineWidth = w;
  ctx.stroke();
}

function drawFace(
  ctx                          ,
  cx        ,
  cy        ,
  r        ,
  level        ,
  expr             ,
  blinkAmount        ,
  eyeCol        ,
  outlineCol        
)       {
  const isLuminous = level === 5 || level === 22 || level === 28;
  const eyeDx = r * 0.27;
  const eyeY = cy - r * 0.04;
  const eyeR = r * (isLuminous ? 0.14 : 0.115);
  const stroke = clamp(r * 0.055, 1.4, 3.4);

  let effectiveExpr              = expr;
  if (blinkAmount > 0.5 && expr === CatMood.IDLE) {
    effectiveExpr = CatMood.SLEEPY;
  }

  for (const side of [-1, 1]) {
    const ex = cx + side * eyeDx;
    if (effectiveExpr === CatMood.HAPPY) {
      drawArc(ctx, ex, eyeY + eyeR * 0.35, eyeR * 0.95, Math.PI * 1.15, Math.PI * 1.85, eyeCol, stroke);
    } else if (effectiveExpr === CatMood.SLEEPY) {
      drawArc(ctx, ex, eyeY - eyeR * 0.2, eyeR * 0.9, Math.PI * 0.15, Math.PI * 0.85, eyeCol, stroke);
    } else if (effectiveExpr === CatMood.FALLING) {
      drawCircle(ctx, ex, eyeY, eyeR * 1.25, '#FFFFFF');
      drawCircle(ctx, ex, eyeY, eyeR * 0.72, eyeCol);
      drawCircle(ctx, ex - eyeR * 0.25, eyeY - eyeR * 0.28, eyeR * 0.26, '#FFFFFF');
    } else if (effectiveExpr === CatMood.WORRIED) {
      drawCircle(ctx, ex, eyeY, eyeR * 1.12, eyeCol);
      drawCircle(ctx, ex - eyeR * 0.28, eyeY - eyeR * 0.26, eyeR * 0.34, '#FFFFFF');
      drawLine(ctx, ex - side * eyeR * 0.8, eyeY - eyeR * 1.55, ex + side * eyeR * 0.9, eyeY - eyeR * 1.15, outlineCol, stroke * 0.85);
    } else {
      if (isLuminous) {
        drawCircle(ctx, ex, eyeY, eyeR * 1.15, eyeCol);
        drawEllipse(ctx, ex, eyeY, eyeR * 0.44, eyeR * 0.82, '#181920');
        drawCircle(ctx, ex - eyeR * 0.32, eyeY - eyeR * 0.32, eyeR * 0.3, '#FFFFFF');
      } else if (level === 6) {
        drawCircle(ctx, ex, eyeY, eyeR * 1.08, eyeCol);
        drawCircle(ctx, ex, eyeY, eyeR * 0.56, '#182538');
        drawCircle(ctx, ex - eyeR * 0.28, eyeY - eyeR * 0.28, eyeR * 0.3, '#FFFFFF');
      } else if (level === 15) {
        drawCircle(ctx, ex, eyeY, eyeR * 0.96, '#181A22');
        drawCircle(ctx, ex - eyeR * 0.28, eyeY - eyeR * 0.28, eyeR * 0.36, '#FFFFFF');
        drawCircle(ctx, ex + eyeR * 0.22, eyeY + eyeR * 0.22, eyeR * 0.16, 'rgba(255,255,255,0.8)');
      } else {
        drawCircle(ctx, ex, eyeY, eyeR, eyeCol);
        drawCircle(ctx, ex - eyeR * 0.3, eyeY - eyeR * 0.3, eyeR * 0.34, '#FFFFFF');
        drawCircle(ctx, ex + eyeR * 0.24, eyeY + eyeR * 0.22, eyeR * 0.16, 'rgba(255,255,255,0.7)');
      }
    }
  }

  // Cute triangle nose
  const noseY = cy + r * 0.08;
  const nr = r * 0.068;
  const noseCol = level !== 6 ? '#FF8DA8' : '#301D18';
  drawPolygon(
    ctx,
    [
      [cx - nr, noseY - nr * 0.45],
      [cx + nr, noseY - nr * 0.45],
      [cx, noseY + nr * 0.72],
    ],
    noseCol
  );

  // Mouth
  let mouthCol = outlineCol;
  if (level === 6) mouthCol = '#E7D6C8';
  else if (isLuminous) mouthCol = '#C2CAE0';

  const my = noseY + nr * 0.72;
  if (expr === CatMood.FALLING) {
    drawCircle(ctx, cx, my + r * 0.07, r * 0.075, '#E36580');
    drawArc(ctx, cx, my + r * 0.07, r * 0.075, 0, TAU, mouthCol, stroke * 0.7);
  } else if (expr === CatMood.HAPPY) {
    drawArc(ctx, cx - r * 0.08, my + r * 0.01, r * 0.085, 0.05 * Math.PI, 0.95 * Math.PI, mouthCol, stroke * 0.85);
    drawArc(ctx, cx + r * 0.08, my + r * 0.01, r * 0.085, 0.05 * Math.PI, 0.95 * Math.PI, mouthCol, stroke * 0.85);
    drawCircle(ctx, cx, my + r * 0.1, r * 0.055, '#FF7C9C');
  } else if (expr === CatMood.WORRIED) {
    drawArc(ctx, cx, my + r * 0.13, r * 0.09, Math.PI * 1.15, Math.PI * 1.85, mouthCol, stroke * 0.8);
  } else {
    drawArc(ctx, cx - r * 0.075, my + r * 0.01, r * 0.075, 0.1 * Math.PI, 0.95 * Math.PI, mouthCol, stroke * 0.8);
    drawArc(ctx, cx + r * 0.075, my + r * 0.01, r * 0.075, 0.05 * Math.PI, 0.9 * Math.PI, mouthCol, stroke * 0.8);
  }
}
function drawCat(
  ctx                          ,
  cx        ,
  cy        ,
  r        ,
  level        ,
  expr              = CatMood.IDLE,
  blinkAmount = 0,
  drawShadow = true
)       {
  const info = gameData.getCatInfo(level);
  const base = info.baseColor;
  const accent = info.accentColor;
  const earInner = info.earInner;
  const eyeCol = info.eyeColor;

  let outlineCol = darkenHex(base, 0.36);
  const isDarkFur = level === 5 || level === 22 || level === 28;
  if (level === 5) outlineCol = '#12131A';
  else if (level === 10 || level === 29) outlineCol = '#B86B0A';
  else if (level === 22) outlineCol = '#242C59';
  else if (level === 28) outlineCol = '#311C59';

  const outlineW = clamp(r * 0.065, 1.4, 4.0);

  if (drawShadow) {
    drawCircle(ctx, cx + r * 0.06, cy + r * 0.11, r * 0.99, 'rgba(20, 13, 8, 0.18)');
  }

  // Magical auras
  if (level === 10) {
    drawCircle(ctx, cx, cy, r * 1.09, 'rgba(255, 224, 89, 0.22)');
  } else if (level === 26) {
    drawCircle(ctx, cx, cy, r * 1.08, 'rgba(209, 224, 255, 0.22)');
  } else if (level === 27) {
    drawCircle(ctx, cx, cy, r * 1.09, 'rgba(255, 214, 245, 0.22)');
  } else if (level === 28) {
    drawCircle(ctx, cx, cy, r * 1.1, 'rgba(194, 143, 255, 0.24)');
    drawArc(ctx, cx, cy, r * 1.08, -0.35, 0.95, 'rgba(255, 184, 235, 0.55)', clamp(r * 0.04, 1.2, 3.0));
  } else if (level === 29) {
    drawCircle(ctx, cx, cy, r * 1.13, 'rgba(255, 219, 87, 0.28)');
    drawCircle(ctx, cx, cy, r * 1.06, 'rgba(255, 245, 184, 0.24)');
  }

  // Fluffy cheek tufts
  if (level === 7 || level === 19 || level === 27) {
    drawCheekTuft(ctx, cx, cy, r, -1, base, outlineCol);
    drawCheekTuft(ctx, cx, cy, r, 1, base, outlineCol);
  }

  // Ears
  if (level === 4 || level === 13 || level === 19) {
    drawLopEars(ctx, cx, cy, r, base, accent, outlineCol, outlineW);
  } else {
    const hasTufts = level === 7 || level === 26 || level === 29;
    const darkEars = level === 6 || level === 15;
    drawPointyEars(ctx, cx, cy, r, base, earInner, outlineCol, outlineW, hasTufts, darkEars, accent);
  }

  // Main round body
  drawCircle(ctx, cx, cy, r, base);

  // Soft shading crescent
  drawSoftShading(ctx, cx, cy, r, darkenHex(base, 0.14));

  // Clip fur markings inside body circle cleanly
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r - 0.3, 0, TAU);
  ctx.clip();

  switch (level) {
    case 0:
      drawYarnLines(ctx, cx, cy, r, rgba(accent, 0.55));
      break;
    case 1:
      drawForeheadStripes(ctx, cx, cy, r, rgba(accent, 0.72), 2);
      break;
    case 3:
      drawForeheadStripes(ctx, cx, cy, r, rgba(accent, 0.72), 3);
      drawSideStripes(ctx, cx, cy, r, rgba(accent, 0.65));
      break;
    case 6:
      drawEllipse(ctx, cx, cy + r * 0.06, r * 0.56, r * 0.38, accent);
      break;
    case 7:
      drawForeheadStripes(ctx, cx, cy, r, rgba(accent, 0.72), 3);
      drawEllipse(ctx, cx, cy + r * 0.58, r * 0.42, r * 0.24, lightenHex(base, 0.26));
      break;
    case 8:
      drawCircle(ctx, cx - r * 0.42, cy - r * 0.26, r * 0.36, 'rgba(238, 139, 59, 0.92)');
      drawCircle(ctx, cx + r * 0.44, cy - r * 0.16, r * 0.33, 'rgba(70, 53, 44, 0.90)');
      drawCircle(ctx, cx + r * 0.26, cy + r * 0.46, r * 0.25, 'rgba(238, 139, 59, 0.85)');
      break;
    case 9:
      drawEllipse(ctx, cx, cy - r * 0.48, r * 0.22, r * 0.12, accent);
      break;
    case 10:
      drawEllipse(ctx, cx, cy + r * 0.46, r * 0.52, r * 0.28, 'rgba(255, 243, 176, 0.55)');
      break;
    case 11:
      drawEllipse(ctx, cx, cy + r * 0.44, r * 0.54, r * 0.34, 'rgba(242, 255, 248, 0.65)');
      drawForeheadStripes(ctx, cx, cy, r, rgba(accent, 0.72), 2);
      break;
    case 12:
      drawSpots(ctx, cx, cy, r, 'rgba(255, 244, 210, 0.82)', [
        [-0.48, -0.32], [0.46, -0.36], [-0.56, 0.22],
        [0.54, 0.26], [-0.22, 0.56], [0.24, 0.54],
      ], 0.055);
      break;
    case 13:
      drawEllipse(ctx, cx, cy + r * 0.36, r * 0.64, r * 0.42, 'rgba(240, 230, 255, 0.52)');
      drawEllipse(ctx, cx, cy - r * 0.54, r * 0.46, r * 0.22, rgba(accent, 0.35));
      break;
    case 14:
      drawSpots(ctx, cx, cy, r, rgba(accent, 0.55), [
        [-0.46, -0.2], [0.48, -0.18], [-0.36, 0.44],
        [0.38, 0.46], [0.0, 0.58],
      ], 0.11);
      break;
    case 15:
      drawEllipse(ctx, cx - r * 0.29, cy - r * 0.04, r * 0.22, r * 0.18, accent, -0.25);
      drawEllipse(ctx, cx + r * 0.29, cy - r * 0.04, r * 0.22, r * 0.18, accent, 0.25);
      drawEllipse(ctx, cx, cy + r * 0.62, r * 0.52, r * 0.22, rgba(accent, 0.22));
      break;
    case 16:
      drawEllipse(ctx, cx, cy + r * 0.45, r * 0.5, r * 0.32, 'rgba(255, 245, 235, 0.65)');
      drawYarnLines(ctx, cx, cy, r, 'rgba(255, 247, 238, 0.85)');
      break;
    case 17:
      drawEllipse(ctx, cx, cy + r * 0.36, r * 0.62, r * 0.4, 'rgba(216, 236, 255, 0.50)');
      drawFurStars(ctx, cx, cy, r, 'rgba(255, 246, 196, 0.85)', [
        [-0.48, -0.34], [0.5, -0.26], [0.42, 0.4],
      ], 0.09);
      break;
    case 18:
      drawForeheadStripes(ctx, cx, cy, r, rgba(accent, 0.72), 3);
      drawSideStripes(ctx, cx, cy, r, rgba(accent, 0.65));
      drawEllipse(ctx, cx, cy + r * 0.48, r * 0.44, r * 0.24, 'rgba(255, 240, 222, 0.58)');
      break;
    case 19:
      drawCircle(ctx, cx - r * 0.38, cy + r * 0.42, r * 0.24, 'rgba(255, 255, 255, 0.65)');
      drawCircle(ctx, cx, cy + r * 0.48, r * 0.28, 'rgba(255, 255, 255, 0.72)');
      drawCircle(ctx, cx + r * 0.38, cy + r * 0.42, r * 0.24, 'rgba(255, 255, 255, 0.65)');
      break;
    case 20:
      drawEllipse(ctx, cx, cy + r * 0.38, r * 0.56, r * 0.36, 'rgba(242, 250, 232, 0.62)');
      drawForeheadStripes(ctx, cx, cy, r, rgba(accent, 0.72), 2);
      break;
    case 21:
      drawEllipse(ctx, cx, cy + r * 0.4, r * 0.58, r * 0.36, 'rgba(255, 245, 248, 0.60)');
      drawSpots(ctx, cx, cy, r, 'rgba(242, 158, 181, 0.65)', [
        [-0.48, -0.26], [0.48, -0.22], [-0.44, 0.38], [0.44, 0.4],
      ], 0.09);
      break;
    case 22:
      drawEllipse(ctx, cx, cy + r * 0.34, r * 0.64, r * 0.44, 'rgba(109, 124, 196, 0.45)');
      drawFurStars(ctx, cx, cy, r, accent, [
        [-0.5, -0.34], [0.5, -0.3], [-0.42, 0.42], [0.44, 0.4], [0.0, -0.56],
      ], 0.095);
      break;
    case 23:
      drawSpots(ctx, cx, cy, r, accent, [
        [-0.5, -0.34], [0.0, -0.58], [0.5, -0.34], [-0.52, 0.32], [0.52, 0.32],
      ], 0.075);
      drawEllipse(ctx, cx, cy + r * 0.52, r * 0.44, r * 0.22, rgba(accent, 0.65));
      break;
    case 24:
      drawEllipse(ctx, cx, cy + r * 0.38, r * 0.6, r * 0.38, 'rgba(255, 252, 224, 0.72)');
      drawSideStripes(ctx, cx, cy, r, rgba(accent, 0.65));
      break;
    case 25:
      drawEllipse(ctx, cx, cy + r * 0.4, r * 0.58, r * 0.36, 'rgba(255, 228, 220, 0.58)');
      drawSpots(ctx, cx, cy, r, rgba(accent, 0.48), [
        [-0.48, -0.24], [0.48, -0.24], [-0.34, 0.46], [0.36, 0.46],
      ], 0.1);
      break;
    case 26:
      drawEllipse(ctx, cx, cy + r * 0.36, r * 0.62, r * 0.4, 'rgba(238, 243, 255, 0.58)');
      drawCircle(ctx, cx, cy - r * 0.52, r * 0.16, '#FFF2A8');
      drawCircle(ctx, cx + r * 0.16 * 0.42, cy - r * 0.52 - r * 0.16 * 0.18, r * 0.16 * 0.82, base);
      drawFurStars(ctx, cx, cy, r, 'rgba(255, 247, 194, 0.85)', [
        [-0.46, -0.3], [0.46, -0.3],
      ], 0.085);
      break;
    case 27:
      drawEllipse(ctx, cx, cy - r * 0.46, r * 0.68, r * 0.24, 'rgba(255, 209, 220, 0.65)');
      drawEllipse(ctx, cx, cy + r * 0.02, r * 0.78, r * 0.28, 'rgba(255, 243, 184, 0.52)');
      drawEllipse(ctx, cx, cy + r * 0.48, r * 0.66, r * 0.26, 'rgba(184, 235, 214, 0.65)');
      drawFurStars(ctx, cx, cy, r, 'rgba(255, 255, 255, 0.85)', [
        [-0.48, -0.26], [0.48, -0.26], [0.0, 0.54],
      ], 0.085);
      break;
    case 28:
      drawEllipse(ctx, cx - r * 0.22, cy - r * 0.18, r * 0.54, r * 0.36, 'rgba(155, 101, 216, 0.55)', -0.4);
      drawEllipse(ctx, cx + r * 0.24, cy + r * 0.28, r * 0.52, r * 0.32, 'rgba(255, 143, 212, 0.38)', 0.35);
      drawFurStars(ctx, cx, cy, r, 'rgba(255, 246, 179, 0.92)', [
        [-0.5, -0.34], [0.48, -0.28], [-0.44, 0.42], [0.42, 0.44], [0.0, -0.58],
      ], 0.095);
      break;
    case 29:
      drawEllipse(ctx, cx, cy + r * 0.44, r * 0.6, r * 0.34, 'rgba(255, 249, 214, 0.72)');
      drawEllipse(ctx, cx, cy - r * 0.46, r * 0.56, r * 0.24, 'rgba(255, 186, 66, 0.42)');
      drawFurStars(ctx, cx, cy, r, 'rgba(255, 255, 255, 0.92)', [
        [-0.52, -0.26], [0.52, -0.26], [-0.4, 0.46], [0.4, 0.46],
      ], 0.095);
      break;
  }
  ctx.restore();

  // Top-left glossy highlight
  drawEllipse(
    ctx,
    cx - r * 0.3,
    cy - r * 0.36,
    r * 0.26,
    r * 0.15,
    isDarkFur ? 'rgba(255,255,255,0.18)' : 'rgba(255,255,255,0.34)',
    -0.55
  );

  // Outer contour
  drawArc(ctx, cx, cy, r, 0, TAU, outlineCol, outlineW);

  // Rosy cheeks
  const cheekCol = isDarkFur ? 'rgba(255, 143, 168, 0.28)' : 'rgba(255, 143, 168, 0.42)';
  const cheekY = cy + r * 0.14;
  const cheekX = r * 0.42;
  drawEllipse(ctx, cx - cheekX, cheekY, r * 0.15, r * 0.09, cheekCol);
  drawEllipse(ctx, cx + cheekX, cheekY, r * 0.15, r * 0.09, cheekCol);

  // Whiskers (level >= 2)
  if (level >= 2) {
    const wCol = isDarkFur ? 'rgba(181, 189, 214, 0.78)' : outlineCol;
    const ww = clamp(r * 0.032, 1.0, 2.4);
    for (const side of [-1, 1]) {
      const wx0 = cx + side * r * 0.46;
      const wx1 = cx + side * r * 0.82;
      drawLine(ctx, wx0, cy + r * 0.06, wx1, cy + r * 0.01, wCol, ww);
      drawLine(ctx, wx0, cy + r * 0.16, wx1, cy + r * 0.21, wCol, ww);
    }
  }

  // Face
  drawFace(ctx, cx, cy, r, level, expr, blinkAmount, eyeCol, outlineCol);

  // Accessories
  switch (level) {
    case 9:
      drawBowTie(ctx, cx, cy + r * 0.74, r * 0.26, '#E84A7F', '#A82452');
      break;
    case 10:
      drawCrownIcon(ctx, cx, cy - r * 0.92, r * 0.46, false);
      break;
    case 11:
      drawScarf(ctx, cx, cy, r, '#FF7B89', '#FFF3F5');
      break;
    case 12:
      drawFlower(ctx, cx + r * 0.48, cy - r * 0.76, r * 0.22, '#FFF7FB', '#FFD54F');
      break;
    case 13:
      drawGlasses(ctx, cx, cy, r, '#5A428A');
      break;
    case 14:
      drawBeret(ctx, cx - r * 0.06, cy - r * 0.86, r * 0.56, '#C45B4D', '#873429');
      break;
    case 16:
      drawBeret(ctx, cx + r * 0.04, cy - r * 0.86, r * 0.52, '#6E4432', '#42261A');
      drawBowTie(ctx, cx, cy + r * 0.76, r * 0.24, '#7D4E38', '#472A1C');
      break;
    case 17:
      drawScarf(ctx, cx, cy, r, '#4D79B8', '#E6F2FF');
      break;
    case 18:
      drawBowTie(ctx, cx + r * 0.54, cy - r * 0.72, r * 0.22, '#FF7CA8', '#B83E6B');
      break;
    case 19:
      drawStar(ctx, cx - r * 0.48, cy - r * 0.72, r * 0.2, '#FFD85E', -0.2);
      break;
    case 20:
      drawSprout(ctx, cx, cy - r * 0.96, r * 0.3);
      break;
    case 21:
      drawFlower(ctx, cx - r * 0.46, cy - r * 0.76, r * 0.24, '#FF9EB8', '#FFE57F');
      break;
    case 22:
      drawGlasses(ctx, cx, cy, r, '#FFD966');
      drawBeret(ctx, cx, cy - r * 0.88, r * 0.56, '#2E3870', '#FFD966');
      break;
    case 23:
      drawBowTie(ctx, cx, cy + r * 0.76, r * 0.26, '#E04F5F', '#912633');
      break;
    case 24:
      drawFlower(ctx, cx + r * 0.48, cy - r * 0.76, r * 0.22, '#FFFFFF', '#FFB703');
      break;
    case 25:
      drawTiara(ctx, cx, cy - r * 0.88, r * 0.42);
      break;
    case 27:
      drawHalo(ctx, cx, cy - r * 1.16, r * 0.44, '#FFF0A6');
      break;
    case 28:
      drawCrownIcon(ctx, cx, cy - r * 0.92, r * 0.38, false);
      break;
    case 29:
      drawHalo(ctx, cx, cy - r * 1.24, r * 0.5, '#FFE875');
      drawCrownIcon(ctx, cx, cy - r * 0.94, r * 0.52, true);
      break;
  }
}
function renderPreviewCanvas(
  canvas                   ,
  sizePx        ,
  mode                          ,
  level = 0,
  locked = false
)       {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const target = Math.round(sizePx * dpr);
  if (canvas.width !== target || canvas.height !== target) {
    canvas.width = target;
    canvas.height = target;
    canvas.style.width = `${sizePx}px`;
    canvas.style.height = `${sizePx}px`;
  }
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, sizePx, sizePx);

  const cx = sizePx * 0.5;
  const cy = sizePx * 0.5;

  if (mode === 'fish') {
    drawFishIcon(ctx, cx, cy, sizePx * 0.42, '#4EA8DE');
    return;
  }
  if (mode === 'crown') {
    drawCrownIcon(ctx, cx, cy + sizePx * 0.06, sizePx * 0.44, false);
    return;
  }

  if (locked) {
    const r = sizePx * 0.34;
    drawCircle(ctx, cx, cy + sizePx * 0.04, r, 'rgba(128, 128, 148, 0.35)');
    drawArc(ctx, cx, cy + sizePx * 0.04, r, 0, TAU, 'rgba(128, 128, 148, 0.55)', 1.6);
    ctx.fillStyle = 'rgba(240, 240, 250, 0.85)';
    ctx.font = `700 ${Math.round(sizePx * 0.42)}px system-ui, -apple-system, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('?', cx, cy + sizePx * 0.06);
    return;
  }

  const r = sizePx * 0.34;
  drawCat(ctx, cx, cy + sizePx * 0.07, r, level, CatMood.IDLE, 0, false);
}


  // ===== backdrop.ts =====
function seededRng(seed        )               {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}
class ThemeBackdrop {
          time = 0;
          stars             = [];
          motes             = [];
          comets              = [];

  constructor() {
    const rand = seededRng(20261208);
    for (let i = 0; i < 60; i++) {
      this.stars.push({
        nx: rand(),
        ny: 0.03 + rand() * 0.75,
        size: 1.3 + rand() * 2.3,
        phase: rand() * TAU,
        speed: 1.2 + rand() * 2.0,
        sparkle: i % 7 === 0,
      });
    }
    for (let i = 0; i < 22; i++) {
      this.motes.push({
        nx: rand(),
        ny: rand(),
        r: 8 + rand() * 16,
        speedY: 0.008 + rand() * 0.014,
        phase: rand() * TAU,
      });
    }
    for (let i = 0; i < 3; i++) {
      this.comets.push({
        startNx: 0.08 + rand() * 0.84,
        startNy: 0.06 + rand() * 0.38,
        speed: 0.055 + rand() * 0.04,
        phase: rand() * 12.0,
        length: 44 + rand() * 30,
        angle: 0.32 + rand() * 0.24,
      });
    }
  }

  update(dt        )       {
    this.time += dt;
  }

  draw(ctx                          , w        , h        )       {
    const theme = gameData.getTheme();
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, theme.bgTop);
    grad.addColorStop(1, theme.bgBottom);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    if (theme.id === 'cafe') {
      this.drawCafe(ctx, w, h);
    } else if (theme.id === 'rooftop') {
      this.drawRooftop(ctx, w, h);
    } else {
      this.drawCosmic(ctx, w, h);
    }
  }

          drawCafe(ctx                          , w        , h        )       {
    // Subtle wallpaper vertical stripes
    ctx.fillStyle = 'rgba(235, 194, 148, 0.07)';
    const stripeW = 56;
    for (let x = 0; x < w; x += stripeW) {
      ctx.fillRect(x, 0, stripeW * 0.5, h);
    }

    // Soft window silhouette
    const winX = w * 0.04;
    const winY = h * 0.05;
    const winW = Math.min(120, w * 0.12);
    const winH = Math.min(150, h * 0.24);
    ctx.fillStyle = 'rgba(255, 252, 235, 0.34)';
    ctx.fillRect(winX, winY, winW, winH);
    ctx.strokeStyle = 'rgba(210, 154, 104, 0.32)';
    ctx.lineWidth = 4;
    ctx.strokeRect(winX, winY, winW, winH);
    ctx.strokeStyle = 'rgba(210, 154, 104, 0.28)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(winX + winW * 0.5, winY);
    ctx.lineTo(winX + winW * 0.5, winY + winH);
    ctx.moveTo(winX, winY + winH * 0.52);
    ctx.lineTo(winX + winW, winY + winH * 0.52);
    ctx.stroke();

    // Sunlit diagonal rays
    ctx.fillStyle = 'rgba(255, 250, 230, 0.12)';
    for (let i = 0; i < 3; i++) {
      const x0 = w * (0.06 + i * 0.33);
      ctx.beginPath();
      ctx.moveTo(x0, 0);
      ctx.lineTo(x0 + 125, 0);
      ctx.lineTo(x0 - 75, h);
      ctx.lineTo(x0 - 205, h);
      ctx.closePath();
      ctx.fill();
    }

    // Wooden wainscoting
    const wainscotY = h * 0.8;
    ctx.fillStyle = 'rgba(216, 166, 119, 0.50)';
    ctx.fillRect(0, wainscotY, w, h - wainscotY);
    ctx.strokeStyle = 'rgba(184, 126, 76, 0.60)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, wainscotY);
    ctx.lineTo(w, wainscotY);
    ctx.stroke();

    // Cozy shelves
    const shelfW = clamp(w * 0.11, 95, 140);
    const leftShelfX = 18;
    const leftShelfY = h * 0.14;
    const rightShelfX = w - shelfW - 10;
    const rightShelfY = h * 0.11;

    this.drawShelf(ctx, leftShelfX, leftShelfY, shelfW);
    this.drawShelf(ctx, rightShelfX, rightShelfY, shelfW);

    this.drawPottedPlant(ctx, leftShelfX + shelfW * 0.3, leftShelfY);
    this.drawYarnBall(ctx, leftShelfX + shelfW * 0.72, leftShelfY - 13, 13);
    this.drawMug(ctx, rightShelfX + shelfW * 0.62, rightShelfY);

    this.drawYarnBall(ctx, w * 0.07, h * 0.86, 16);
    this.drawPottedPlant(ctx, w * 0.93, h * 0.85 + 18);

    // Faint paw prints
    drawPawPrint(ctx, w * 0.15, h * 0.9, 30, 'rgba(180, 118, 70, 0.14)', -0.3);
    drawPawPrint(ctx, w * 0.85, h * 0.9, 32, 'rgba(180, 118, 70, 0.14)', 0.35);

    // Floating warm bokeh motes
    ctx.fillStyle = 'rgba(255, 242, 214, 0.14)';
    for (const m of this.motes) {
      const mx = w * m.nx + Math.sin(this.time * 0.5 + m.phase) * 14;
      const my = ((h * m.ny - this.time * h * m.speedY) % h + h) % h;
      ctx.beginPath();
      ctx.arc(mx, my, m.r, 0, TAU);
      ctx.fill();
    }
  }

          drawShelf(ctx                          , sx        , sy        , sw        )       {
    ctx.fillStyle = 'rgba(189, 131, 82, 0.65)';
    ctx.fillRect(sx, sy, sw, 10);
    ctx.fillStyle = 'rgba(158, 103, 59, 0.50)';
    ctx.fillRect(sx + 10, sy + 10, 8, 14);
    ctx.fillRect(sx + sw - 18, sy + 10, 8, 14);
  }

          drawPottedPlant(ctx                          , bx        , by        )       {
    // Pot
    ctx.fillStyle = 'rgba(209, 116, 75, 0.78)';
    ctx.beginPath();
    ctx.moveTo(bx - 14, by - 22);
    ctx.lineTo(bx + 14, by - 22);
    ctx.lineTo(bx + 10, by);
    ctx.lineTo(bx - 10, by);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(184, 93, 56, 0.82)';
    ctx.fillRect(bx - 16, by - 25, 32, 5);

    // Swaying leaves
    const sway = Math.sin(this.time * 1.4) * 2.2;
    ctx.fillStyle = 'rgba(107, 168, 110, 0.78)';
    ctx.beginPath();
    ctx.arc(bx - 10 + sway * 0.6, by - 32, 10, 0, TAU);
    ctx.arc(bx + 10 + sway * 0.7, by - 34, 10.5, 0, TAU);
    ctx.fill();
    ctx.fillStyle = 'rgba(136, 196, 132, 0.75)';
    ctx.beginPath();
    ctx.arc(bx + sway, by - 42, 11.5, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = 'rgba(78, 133, 83, 0.75)';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(bx, by - 22);
    ctx.lineTo(bx + sway, by - 38);
    ctx.stroke();
  }

          drawYarnBall(ctx                          , cx        , cy        , r        )       {
    ctx.fillStyle = 'rgba(232, 134, 156, 0.78)';
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = 'rgba(201, 95, 120, 0.65)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(cx - r * 0.25, cy, r * 0.82, -1.0, 1.1);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx + r * 0.22, cy - r * 0.12, r * 0.75, 1.6, 3.8);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx + r * 0.75, cy + r * 0.65);
    ctx.lineTo(cx + r * 1.45, cy + r * 0.85);
    ctx.lineTo(cx + r * 2.05, cy + r * 0.62);
    ctx.stroke();
  }

          drawMug(ctx                          , bx        , by        )       {
    ctx.fillStyle = 'rgba(255, 245, 230, 0.82)';
    ctx.fillRect(bx - 14, by - 24, 26, 24);
    ctx.strokeStyle = 'rgba(199, 146, 102, 0.75)';
    ctx.lineWidth = 2.2;
    ctx.strokeRect(bx - 14, by - 24, 26, 24);
    ctx.beginPath();
    ctx.arc(bx + 12, by - 12, 7.5, -Math.PI * 0.5, Math.PI * 0.5);
    ctx.stroke();
    ctx.fillStyle = 'rgba(230, 159, 115, 0.65)';
    ctx.beginPath();
    ctx.arc(bx - 1, by - 11, 3, 0, TAU);
    ctx.fill();

    // Rising steam
    for (let i = 0; i < 3; i++) {
      const sx = bx - 8 + i * 7.5;
      const phase = this.time * 1.8 + i * 1.3;
      const alpha = 0.28 + 0.16 * Math.sin(phase);
      ctx.strokeStyle = `rgba(255, 250, 237, ${alpha})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let step = 0; step < 6; step++) {
        const t = step / 5;
        const wx = sx + Math.sin(phase + t * 4.2) * (3.2 + t * 2);
        const wy = by - 28 - t * 26;
        if (step === 0) ctx.moveTo(wx, wy);
        else ctx.lineTo(wx, wy);
      }
      ctx.stroke();
    }
  }

          drawRooftop(ctx                          , w        , h        )       {
    // Twinkling stars
    for (const s of this.stars) {
      const sx = w * s.nx;
      const sy = h * s.ny;
      const tw = 0.4 + 0.6 * Math.sin(this.time * s.speed + s.phase);
      const r = s.size * (0.75 + 0.35 * tw);
      ctx.fillStyle = `rgba(255, 245, 214, ${0.22 + 0.68 * tw})`;
      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, TAU);
      ctx.fill();
      if (s.sparkle) {
        const sp = r * 2.4;
        ctx.strokeStyle = `rgba(255, 247, 224, ${0.38 * tw})`;
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(sx - sp, sy);
        ctx.lineTo(sx + sp, sy);
        ctx.moveTo(sx, sy - sp);
        ctx.lineTo(sx, sy + sp);
        ctx.stroke();
      }
    }

    // Glowing golden crescent moon
    const mx = w * 0.86;
    const my = h * 0.14;
    ctx.fillStyle = 'rgba(255, 226, 138, 0.12)';
    ctx.beginPath();
    ctx.arc(mx, my, 60, 0, TAU);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 226, 138, 0.18)';
    ctx.beginPath();
    ctx.arc(mx, my, 46, 0, TAU);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 232, 158, 0.92)';
    ctx.beginPath();
    ctx.arc(mx, my, 34, 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#172043';
    ctx.beginPath();
    ctx.arc(mx + 13, my - 6, 30, 0, TAU);
    ctx.fill();

    // Hanging glowing lantern
    this.drawLantern(ctx, w * 0.08, h * 0.09);

    // Rooftop silhouettes
    ctx.fillStyle = 'rgba(17, 23, 51, 0.88)';
    const roofs                                     = [
      [0, h * 0.76, w * 0.18, h * 0.24],
      [w * 0.16, h * 0.83, w * 0.18, h * 0.17],
      [w * 0.66, h * 0.82, w * 0.18, h * 0.18],
      [w * 0.82, h * 0.73, w * 0.18, h * 0.27],
    ];
    for (const [rx, ry, rw, rh] of roofs) {
      ctx.fillRect(rx, ry, rw, rh);
    }

    // Flickering warm windows
    const windows                                     = [
      [w * 0.04, h * 0.81, 20, 26],
      [w * 0.09, h * 0.81, 20, 26],
      [w * 0.2, h * 0.87, 16, 22],
      [w * 0.71, h * 0.86, 16, 22],
      [w * 0.86, h * 0.79, 20, 26],
      [w * 0.91, h * 0.79, 20, 26],
    ];
    windows.forEach(([wx, wy, ww, wh], i) => {
      const fl = 0.85 + 0.15 * Math.sin(this.time * 1.4 + i * 1.9);
      const cx = wx + ww * 0.5;
      const cy = wy + wh * 0.5;
      ctx.fillStyle = `rgba(255, 184, 77, ${0.1 * fl})`;
      ctx.beginPath();
      ctx.arc(cx, cy, 22, 0, TAU);
      ctx.fill();
      ctx.fillStyle = `rgba(255, 201, 107, ${0.72 * fl})`;
      ctx.fillRect(wx, wy, ww, wh);
      ctx.strokeStyle = 'rgba(17, 23, 51, 0.88)';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(cx, wy);
      ctx.lineTo(cx, wy + wh);
      ctx.moveTo(wx, cy);
      ctx.lineTo(wx + ww, cy);
      ctx.stroke();
    });

    // Golden fireflies
    for (let i = 0; i < Math.min(14, this.motes.length); i++) {
      const m = this.motes[i];
      const fx = w * m.nx + Math.sin(this.time * 0.9 + m.phase) * 24;
      const fy = h * (0.45 + 0.5 * m.ny) + Math.cos(this.time * 0.7 + m.phase) * 16;
      const glow = 0.4 + 0.6 * Math.sin(this.time * 2.5 + m.phase);
      ctx.fillStyle = `rgba(255, 214, 102, ${0.18 * glow})`;
      ctx.beginPath();
      ctx.arc(fx, fy, 5.5, 0, TAU);
      ctx.fill();
      ctx.fillStyle = `rgba(255, 243, 176, ${0.82 * glow})`;
      ctx.beginPath();
      ctx.arc(fx, fy, 2.4, 0, TAU);
      ctx.fill();
    }
  }

          drawLantern(ctx                          , ax        , ay        )       {
    const sway = Math.sin(this.time * 1.3) * 4;
    const hx = ax + sway * 0.4;
    const hy = ay + 18;
    const bx = hx + sway * 0.6;
    const by = hy + 16;
    const pulse = 0.85 + 0.15 * Math.sin(this.time * 2.8);

    ctx.fillStyle = `rgba(255, 191, 89, ${0.1 * pulse})`;
    ctx.beginPath();
    ctx.arc(bx, by, 44, 0, TAU);
    ctx.fill();
    ctx.fillStyle = `rgba(255, 213, 122, ${0.18 * pulse})`;
    ctx.beginPath();
    ctx.arc(bx, by, 26, 0, TAU);
    ctx.fill();

    ctx.strokeStyle = 'rgba(58, 69, 122, 0.85)';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(ax - 28, ay);
    ctx.lineTo(ax + 4, ay);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(86, 99, 158, 0.85)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.lineTo(hx, hy);
    ctx.stroke();

    ctx.fillStyle = `rgba(255, 226, 148, ${0.86 * pulse})`;
    ctx.fillRect(bx - 10, by - 12, 20, 24);
    ctx.strokeStyle = 'rgba(59, 70, 124, 0.90)';
    ctx.lineWidth = 2.2;
    ctx.strokeRect(bx - 10, by - 12, 20, 24);
    ctx.fillStyle = 'rgba(44, 54, 102, 0.92)';
    ctx.fillRect(bx - 13, by - 16, 26, 5);
    ctx.fillRect(bx - 12, by + 11, 24, 4);
  }

          drawCosmic(ctx                          , w        , h        )       {
    // Pastel nebula clouds
    ctx.fillStyle = 'rgba(184, 92, 230, 0.16)';
    ctx.beginPath();
    ctx.arc(w * 0.18, h * 0.28, h * 0.3, 0, TAU);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 110, 184, 0.14)';
    ctx.beginPath();
    ctx.arc(w * 0.82, h * 0.68, h * 0.34, 0, TAU);
    ctx.fill();
    ctx.fillStyle = 'rgba(99, 197, 255, 0.12)';
    ctx.beginPath();
    ctx.arc(w * 0.78, h * 0.22, h * 0.22, 0, TAU);
    ctx.fill();

    // Ringed yarn-ball planet
    const px = w * 0.11;
    const py = h * 0.18;
    ctx.fillStyle = 'rgba(246, 164, 212, 0.12)';
    ctx.beginPath();
    ctx.arc(px, py, 48, 0, TAU);
    ctx.fill();
    ctx.fillStyle = 'rgba(246, 164, 212, 0.56)';
    ctx.beginPath();
    ctx.arc(px, py, 36, 0, TAU);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 214, 236, 0.26)';
    ctx.beginPath();
    ctx.arc(px - 9, py - 8, 10, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 226, 138, 0.48)';
    ctx.lineWidth = 3.6;
    ctx.beginPath();
    ctx.arc(px, py, 54, -0.32, 3.42);
    ctx.stroke();

    // Second planet
    const p2x = w * 0.9;
    const p2y = h * 0.82;
    ctx.fillStyle = 'rgba(140, 232, 255, 0.12)';
    ctx.beginPath();
    ctx.arc(p2x, p2y, 34, 0, TAU);
    ctx.fill();
    ctx.fillStyle = 'rgba(154, 230, 250, 0.48)';
    ctx.beginPath();
    ctx.arc(p2x, p2y, 24, 0, TAU);
    ctx.fill();

    // Paw constellations
    drawPawPrint(ctx, w * 0.89, h * 0.32, 34, 'rgba(255, 224, 255, 0.16)', 0.25);
    drawPawPrint(ctx, w * 0.09, h * 0.66, 30, 'rgba(255, 224, 255, 0.15)', -0.3);

    // Star constellations
    this.drawConstellation(ctx, [
      [w * 0.82, h * 0.12],
      [w * 0.87, h * 0.17],
      [w * 0.92, h * 0.13],
      [w * 0.9, h * 0.23],
      [w * 0.84, h * 0.22],
    ]);
    this.drawConstellation(ctx, [
      [w * 0.05, h * 0.78],
      [w * 0.1, h * 0.84],
      [w * 0.16, h * 0.81],
      [w * 0.13, h * 0.9],
    ]);

    // Gliding comets
    for (const c of this.comets) {
      const prog = (this.time * c.speed + c.phase) % 1;
      const dx = Math.cos(c.angle);
      const dy = Math.sin(c.angle);
      const travel = prog * (w * 0.36);
      const hx = w * c.startNx + dx * travel;
      const hy = h * c.startNy + dy * travel;
      const fade = Math.sin(prog * Math.PI);
      const tailLen = c.length * (0.6 + 0.4 * fade);
      ctx.strokeStyle = `rgba(255, 214, 245, ${0.16 * fade})`;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(hx - dx * tailLen, hy - dy * tailLen);
      ctx.lineTo(hx, hy);
      ctx.stroke();

      ctx.strokeStyle = `rgba(255, 243, 255, ${0.42 * fade})`;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(hx - dx * tailLen * 0.55, hy - dy * tailLen * 0.55);
      ctx.lineTo(hx, hy);
      ctx.stroke();

      ctx.fillStyle = `rgba(255, 255, 255, ${0.85 * fade})`;
      ctx.beginPath();
      ctx.arc(hx, hy, 3.2, 0, TAU);
      ctx.fill();
    }

    // Twinkling stars
    for (const s of this.stars) {
      const sx = w * s.nx;
      const sy = h * s.ny;
      const tw = 0.35 + 0.65 * Math.sin(this.time * s.speed + s.phase);
      ctx.fillStyle = `rgba(255, 235, 255, ${0.24 + 0.68 * tw})`;
      ctx.beginPath();
      ctx.arc(sx, sy, s.size * (0.7 + 0.4 * tw), 0, TAU);
      ctx.fill();
    }
  }

          drawConstellation(ctx                          , pts                    )       {
    ctx.strokeStyle = 'rgba(238, 212, 255, 0.24)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    pts.forEach(([x, y], i) => {
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();
    pts.forEach(([x, y], i) => {
      const tw = 0.65 + 0.35 * Math.sin(this.time * 2.1 + i * 1.1);
      ctx.fillStyle = `rgba(255, 232, 255, ${0.25 * tw})`;
      ctx.beginPath();
      ctx.arc(x, y, 3.8, 0, TAU);
      ctx.fill();
      ctx.fillStyle = `rgba(255, 255, 255, ${0.82 * tw})`;
      ctx.beginPath();
      ctx.arc(x, y, 2.1, 0, TAU);
      ctx.fill();
    });
  }
}


  // ===== fx.ts =====
const MAX_PARTICLES = 80;
class FxLayer {
          particles               = [];
          rings           = [];
          popups            = [];

  update(dt        )       {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.age += dt;
      if (p.age >= p.life) {
        this.particles.splice(i, 1);
      } else {
        p.vy += p.gravity * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rot += p.spin * dt;
      }
    }

    for (let i = this.rings.length - 1; i >= 0; i--) {
      const r = this.rings[i];
      r.age += dt;
      if (r.age >= r.life) {
        this.rings.splice(i, 1);
      }
    }

    for (let i = this.popups.length - 1; i >= 0; i--) {
      const pop = this.popups[i];
      pop.age += dt;
      if (pop.age >= pop.life) {
        this.popups.splice(i, 1);
      } else {
        pop.y -= 48 * dt;
      }
    }
  }

          trimParticles(incoming        )       {
    const overflow = this.particles.length + incoming - MAX_PARTICLES;
    if (overflow > 0) {
      this.particles.splice(0, Math.min(overflow, this.particles.length));
    }
  }

  spawnMergeBurst(x        , y        , radius        , colorHex        , isKing = false)       {
    this.rings.push({
      x,
      y,
      r0: radius * 0.45,
      r1: radius * (isKing ? 2.6 : 1.75),
      color: isKing ? '#FFD93D' : lightenHex(colorHex, 0.35),
      age: 0,
      life: isKing ? 0.55 : 0.35,
      width: isKing ? 8 : 5,
    });

    const count = isKing ? 32 : 12;
    this.trimParticles(count);
    for (let i = 0; i < count; i++) {
      const ang = (TAU * i) / count + (Math.random() * 0.44 - 0.22);
      const spd = isKing ? 120 + Math.random() * 240 : 75 + Math.random() * 135;
      const kind = i % 3 !== 0 ? 'star' : 'paw';
      const pcol = isKing ? '#FFD93D' : i % 2 === 0 ? lightenHex(colorHex, 0.25) : '#FFF3B0';
      this.particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 50,
        gravity: isKing ? 260 : 180,
        size: isKing ? 9 + Math.random() * 9 : 6 + Math.random() * 6,
        rot: Math.random() * TAU,
        spin: Math.random() * 10 - 5,
        color: pcol,
        kind,
        age: 0,
        life: isKing ? 0.55 + Math.random() * 0.5 : 0.35 + Math.random() * 0.3,
      });
    }
  }

  spawnPoof(x        , y        , radius        )       {
    this.rings.push({
      x,
      y,
      r0: radius * 0.3,
      r1: radius * 1.4,
      color: '#FFFFFF',
      age: 0,
      life: 0.32,
      width: 4.5,
    });
    this.trimParticles(8);
    for (let i = 0; i < 8; i++) {
      const ang = (TAU * i) / 8;
      const spd = 50 + Math.random() * 80;
      this.particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        gravity: -20,
        size: 6 + Math.random() * 5,
        rot: Math.random() * TAU,
        spin: 2,
        color: '#FFF5F8',
        kind: 'circle',
        age: 0,
        life: 0.42,
      });
    }
  }

  spawnPopup(x        , y        , text        , color = '#FFF9E6', size = 24)       {
    this.popups.push({
      x,
      y,
      text,
      color,
      size,
      age: 0,
      life: 0.95,
    });
  }

  clearAll()       {
    this.particles.length = 0;
    this.rings.length = 0;
    this.popups.length = 0;
  }

  draw(ctx                          )       {
    for (const r of this.rings) {
      const t = clamp(r.age / r.life, 0, 1);
      const ease = 1 - Math.pow(1 - t, 3);
      const curR = lerp(r.r0, r.r1, ease);
      ctx.save();
      ctx.globalAlpha = (1 - t) * 0.85;
      ctx.strokeStyle = r.color;
      ctx.lineWidth = r.width * (1 - t * 0.6);
      ctx.beginPath();
      ctx.arc(r.x, r.y, curR, 0, TAU);
      ctx.stroke();
      ctx.restore();
    }

    for (const p of this.particles) {
      const t = clamp(p.age / p.life, 0, 1);
      const sz = p.size * (1 - t * 0.35);
      ctx.save();
      ctx.globalAlpha = 1 - t;
      if (p.kind === 'star') {
        drawStar(ctx, p.x, p.y, sz, p.color, p.rot);
      } else if (p.kind === 'paw') {
        drawPawPrint(ctx, p.x, p.y, sz * 1.15, p.color, p.rot);
      } else {
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, sz * 0.7, 0, TAU);
        ctx.fill();
      }
      ctx.restore();
    }

    for (const pop of this.popups) {
      const t = clamp(pop.age / pop.life, 0, 1);
      const alpha = t < 0.65 ? 1 : 1 - (t - 0.65) / 0.35;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.font = `800 ${pop.size}px "Nunito", "Segoe UI", system-ui, -apple-system, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineJoin = 'round';
      ctx.lineWidth = 5;
      ctx.strokeStyle = 'rgba(46, 26, 13, 0.88)';
      ctx.strokeText(pop.text, pop.x, pop.y);
      ctx.fillStyle = pop.color;
      ctx.fillText(pop.text, pop.x, pop.y);
      ctx.restore();
    }
  }
}


  // ===== physics.ts =====
const JAR_WIDTH = 350;
const JAR_HEIGHT = 446;
const JAR_TOP = 134;
const JAR_BOTTOM = JAR_TOP + JAR_HEIGHT;

const GRAVITY = 1127; // 980 * 1.15 matching Godot gravity_scale=1.15
const LINEAR_DAMP = 0.2;
const ANGULAR_DAMP = 0.28;
const CAT_RESTITUTION = 0.15;
const CAT_FRICTION = 0.24;
const WALL_RESTITUTION = 0.13;
const WALL_FRICTION = 0.32;
const SUBSTEPS = 6;
const MAX_SPEED = 1150;
const SLOP = 0.15;
const POS_CORRECTION = 0.65;

let nextCatId = 1;
function createCatBody(level        , x        , y        , popEffect = false)          {
  const info = gameData.getCatInfo(level);
  const r = info.radius;
  const mass = Math.pow(r / 20, 1.75);
  const inertia = 0.5 * mass * r * r;

  const body          = {
    id: nextCatId++,
    level,
    x,
    y,
    vx: 0,
    vy: 0,
    angle: 0,
    omega: 0,
    radius: r,
    mass,
    invMass: 1 / mass,
    invInertia: 1 / Math.max(1, inertia),
    age: 0,
    isMerging: false,
    happyTimer: popEffect ? 1.1 : 0,
    isInDanger: false,
    targetHighlight: 0,
    isDroppedFresh: false,
    scaleX: popEffect ? 0.55 : 1,
    scaleY: popEffect ? 0.55 : 1,
    scaleVx: popEffect ? 5.2 : 0,
    scaleVy: popEffect ? 5.2 : 0,
    scaleSettled: !popEffect,
    blinkTimer: 1.8 + Math.random() * 3.0,
    blinkDuration: 0,
    restTimer: 0,
    lastBumpTime: -1,
  };
  return body;
}
function applyCatLevel(body         , newLevel        , popEffect = true)       {
  const info = gameData.getCatInfo(newLevel);
  body.level = info.level;
  body.radius = info.radius;
  body.mass = Math.pow(body.radius / 20, 1.75);
  body.invMass = 1 / body.mass;
  const inertia = 0.5 * body.mass * body.radius * body.radius;
  body.invInertia = 1 / Math.max(1, inertia);

  if (popEffect) {
    body.happyTimer = 1.1;
    body.scaleX = 0.55;
    body.scaleY = 0.55;
    body.scaleVx = 5.2;
    body.scaleVy = 5.2;
    body.scaleSettled = false;
  }
}
function triggerSquash(body         , strength = 0.18)       {
  const s = clamp(strength, 0.06, 0.34);
  body.scaleX = 1 + s;
  body.scaleY = 1 - s * 0.85;
  body.scaleSettled = false;
}
function getCatMood(body         )              {
  if (body.happyTimer > 0) return CatMood.HAPPY;
  if (body.isInDanger) return CatMood.WORRIED;
  if (body.vy > 165) return CatMood.FALLING;
  if (body.restTimer > 4.2) return CatMood.SLEEPY;
  return CatMood.IDLE;
}
function stepPhysics(bodies           , dt        )              {
  const clampedDt = Math.min(dt, 0.04);
  const subDt = clampedDt / SUBSTEPS;
  const mergePairs              = [];
  const linDamp = Math.exp(-LINEAR_DAMP * subDt);
  const angDamp = Math.exp(-ANGULAR_DAMP * subDt);
  const nowSec = performance.now() * 0.001;

  for (let step = 0; step < SUBSTEPS; step++) {
    // 1. Integrate forces & velocities
    for (let i = 0; i < bodies.length; i++) {
      const b = bodies[i];
      if (b.isMerging) continue;

      b.vy += GRAVITY * subDt;
      b.vx *= linDamp;
      b.vy *= linDamp;
      b.omega *= angDamp;

      // Clamp speed to prevent any tunneling or numerical blowup
      const spdSq = b.vx * b.vx + b.vy * b.vy;
      if (spdSq > MAX_SPEED * MAX_SPEED) {
        const s = MAX_SPEED / Math.sqrt(spdSq);
        b.vx *= s;
        b.vy *= s;
      }

      b.x += b.vx * subDt;
      b.y += b.vy * subDt;
      b.angle += b.omega * subDt;
    }

    // 2. Circle-vs-circle collisions
    const n = bodies.length;
    for (let i = 0; i < n; i++) {
      const a = bodies[i];
      if (a.isMerging) continue;

      for (let j = i + 1; j < n; j++) {
        const b = bodies[j];
        if (b.isMerging) continue;

        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const minDist = a.radius + b.radius;
        const distSq = dx * dx + dy * dy;

        if (distSq >= minDist * minDist) continue;

        // Same-level merge trigger!
        if (a.level === b.level) {
          a.isMerging = true;
          b.isMerging = true;
          mergePairs.push({ a, b });
          continue;
        }

        let dist = Math.sqrt(distSq);
        let nx = 1;
        let ny = 0;
        if (dist > 0.0001) {
          nx = dx / dist;
          ny = dy / dist;
        } else {
          dist = 0.0001;
          nx = 0;
          ny = -1;
        }

        const overlap = minDist - dist;
        const invMassSum = a.invMass + b.invMass;

        // Positional correction (with small slop so stacks rest calmly)
        if (overlap > SLOP) {
          const corr = ((overlap - SLOP) / invMassSum) * POS_CORRECTION;
          a.x -= nx * corr * a.invMass;
          a.y -= ny * corr * a.invMass;
          b.x += nx * corr * b.invMass;
          b.y += ny * corr * b.invMass;
        }

        // Relative velocity at contact point (including rotation)
        const rAx = nx * a.radius;
        const rAy = ny * a.radius;
        const rBx = -nx * b.radius;
        const rBy = -ny * b.radius;

        const vAx = a.vx - a.omega * rAy;
        const vAy = a.vy + a.omega * rAx;
        const vBx = b.vx - b.omega * rBy;
        const vBy = b.vy + b.omega * rBx;

        const rvx = vBx - vAx;
        const rvy = vBy - vAy;
        const velAlongNormal = rvx * nx + rvy * ny;

        if (velAlongNormal < 0) {
          const restitution = Math.abs(velAlongNormal) > 55 ? CAT_RESTITUTION : 0;
          const jn = (-(1 + restitution) * velAlongNormal) / invMassSum;
          const impX = jn * nx;
          const impY = jn * ny;

          a.vx -= impX * a.invMass;
          a.vy -= impY * a.invMass;
          b.vx += impX * b.invMass;
          b.vy += impY * b.invMass;

          // Tangential friction -> realistic rolling
          const tx = -ny;
          const ty = nx;
          const vt = rvx * tx + rvy * ty;
          const denomT = invMassSum + a.radius * a.radius * a.invInertia + b.radius * b.radius * b.invInertia;
          let jt = -vt / denomT;
          const maxJt = jn * CAT_FRICTION;
          jt = clamp(jt, -maxJt, maxJt);

          const fX = jt * tx;
          const fY = jt * ty;
          a.vx -= fX * a.invMass;
          a.vy -= fY * a.invMass;
          b.vx += fX * b.invMass;
          b.vy += fY * b.invMass;

          a.omega -= (rAx * fY - rAy * fX) * a.invInertia;
          b.omega += (rBx * fY - rBy * fX) * b.invInertia;

          // Impact squash & bump audio on first substep
          if (step === 0) {
            handleImpactFeedback(a, Math.abs(velAlongNormal), nowSec);
            handleImpactFeedback(b, Math.abs(velAlongNormal), nowSec);
          }
        }
      }
    }

    // 3. Circle-vs-jar walls + bottom corner bevels
    for (let i = 0; i < bodies.length; i++) {
      const b = bodies[i];
      if (b.isMerging) continue;

      // Left wall (x = 0)
      if (b.x - b.radius < 0) {
        b.x = b.radius;
        if (b.vx < 0) {
          const impact = Math.abs(b.vx);
          b.vx = -b.vx * (impact > 45 ? WALL_RESTITUTION : 0);
          // Wall friction torque
          const vt = b.vy - b.omega * b.radius;
          const jt = clamp(-vt * 0.25, -impact * WALL_FRICTION, impact * WALL_FRICTION);
          b.vy += jt;
          b.omega -= (jt / b.radius) * 0.5;
          if (step === 0) handleImpactFeedback(b, impact, nowSec);
        }
      }

      // Right wall (x = JAR_WIDTH)
      if (b.x + b.radius > JAR_WIDTH) {
        b.x = JAR_WIDTH - b.radius;
        if (b.vx > 0) {
          const impact = Math.abs(b.vx);
          b.vx = -b.vx * (impact > 45 ? WALL_RESTITUTION : 0);
          const vt = b.vy + b.omega * b.radius;
          const jt = clamp(-vt * 0.25, -impact * WALL_FRICTION, impact * WALL_FRICTION);
          b.vy += jt;
          b.omega += (jt / b.radius) * 0.5;
          if (step === 0) handleImpactFeedback(b, impact, nowSec);
        }
      }

      // Bottom floor (y = JAR_BOTTOM)
      if (b.y + b.radius > JAR_BOTTOM) {
        b.y = JAR_BOTTOM - b.radius;
        if (b.vy > 0) {
          const impact = Math.abs(b.vy);
          b.vy = -b.vy * (impact > 45 ? WALL_RESTITUTION : 0);
          // Floor rolling friction
          const vt = b.vx - b.omega * b.radius;
          const jt = -vt * WALL_FRICTION * 0.6;
          b.vx += jt;
          b.omega -= (jt / b.radius) * 0.85;
          if (step === 0) handleImpactFeedback(b, impact, nowSec);
        }
      }

      // Subtle bottom-left & bottom-right corner bevels matching rounded glass
      // Left bevel plane: normal (0.7071, -0.7071), passing near (16, JAR_BOTTOM - 4)
      const invSqrt2 = 0.70710678;
      {
        const dLeft = (b.x - 14) * invSqrt2 + (JAR_BOTTOM - 14 - b.y) * invSqrt2;
        if (dLeft < b.radius && b.x < 48 && b.y > JAR_BOTTOM - 48) {
          const pen = b.radius - dLeft;
          b.x += invSqrt2 * pen;
          b.y -= invSqrt2 * pen;
          const vn = b.vx * invSqrt2 - b.vy * invSqrt2;
          if (vn < 0) {
            const jn = -(1 + WALL_RESTITUTION) * vn;
            b.vx += jn * invSqrt2;
            b.vy -= jn * invSqrt2;
          }
        }
      }
      {
        const dRight = (JAR_WIDTH - 14 - b.x) * invSqrt2 + (JAR_BOTTOM - 14 - b.y) * invSqrt2;
        if (dRight < b.radius && b.x > JAR_WIDTH - 48 && b.y > JAR_BOTTOM - 48) {
          const pen = b.radius - dRight;
          b.x -= invSqrt2 * pen;
          b.y -= invSqrt2 * pen;
          const vn = -b.vx * invSqrt2 - b.vy * invSqrt2;
          if (vn < 0) {
            const jn = -(1 + WALL_RESTITUTION) * vn;
            b.vx -= jn * invSqrt2;
            b.vy -= jn * invSqrt2;
          }
        }
      }
    }
  }

  // 4. Per-frame visual state update (age, squash spring, blinking, sleepy rest)
  for (let i = 0; i < bodies.length; i++) {
    const b = bodies[i];
    b.age += clampedDt;
    if (b.happyTimer > 0) {
      b.happyTimer = Math.max(0, b.happyTimer - clampedDt);
    }

    if (!b.scaleSettled) {
      const stiffness = 180;
      const damping = 14;
      b.scaleVx += (1 - b.scaleX) * stiffness * clampedDt;
      b.scaleVy += (1 - b.scaleY) * stiffness * clampedDt;
      const damp = Math.exp(-damping * clampedDt);
      b.scaleVx *= damp;
      b.scaleVy *= damp;
      b.scaleX = clamp(b.scaleX + b.scaleVx * clampedDt, 0.5, 1.45);
      b.scaleY = clamp(b.scaleY + b.scaleVy * clampedDt, 0.5, 1.45);
      const errSq = (1 - b.scaleX) * (1 - b.scaleX) + (1 - b.scaleY) * (1 - b.scaleY);
      const velSq = b.scaleVx * b.scaleVx + b.scaleVy * b.scaleVy;
      if (errSq < 0.00008 && velSq < 0.002) {
        b.scaleX = 1;
        b.scaleY = 1;
        b.scaleVx = 0;
        b.scaleVy = 0;
        b.scaleSettled = true;
      }
    }

    const spdSq = b.vx * b.vx + b.vy * b.vy;
    if (spdSq < 324 && b.age > 1.5) {
      if (b.restTimer < 4.5) b.restTimer += clampedDt;
    } else {
      b.restTimer = 0;
    }

    if (b.blinkDuration > 0) {
      b.blinkDuration -= clampedDt;
    } else {
      b.blinkTimer -= clampedDt;
      if (b.blinkTimer <= 0) {
        b.blinkDuration = 0.14;
        b.blinkTimer = 2.2 + Math.random() * 3.2;
      }
    }
  }

  return mergePairs;
}

function handleImpactFeedback(b         , impactSpeed        , nowSec        )       {
  const isLanding = b.isDroppedFresh && b.age > 0.04;
  if (isLanding) {
    b.isDroppedFresh = false;
    const intensity = clamp((impactSpeed - 45) / 360, 0.14, 1.0);
    triggerSquash(b, 0.08 + intensity * 0.16);
    b.lastBumpTime = nowSec;
    soundManager.playBump(intensity, b.level, true);
  } else if (impactSpeed > 85) {
    const intensity = clamp((impactSpeed - 85) / 380, 0.08, 1.0);
    triggerSquash(b, 0.08 + intensity * 0.16);
    if (nowSec - b.lastBumpTime > 0.16) {
      b.lastBumpTime = nowSec;
      soundManager.playBump(intensity, b.level, false);
    }
  }
}


  // ===== gameBoard.ts =====
const DROP_Y = 82;
const DANGER_Y = 180;
const DROP_COOLDOWN = 0.45;
const DANGER_GRACE_AGE = 1.5;
const DANGER_LIMIT = 2.0;
const COMBO_WINDOW = 1.25;
const BOARD_TOTAL_W = JAR_WIDTH;
const BOARD_TOTAL_H = JAR_TOP + JAR_HEIGHT + 16;
class GameBoard {
  isPlaying = false;
  isPausedInput = false;
  score = 0;
  roundBonusFish = 0;
  currentLevel = 0;
  nextLevel = 0;
  aimX = JAR_WIDTH * 0.5;
  dropCooldownTimer = 0;
  hasActivePreview = true;
  targetMode             = 0;

          cats            = [];
          fx = new FxLayer();
          callbacks                    ;

          isDragging = false;
          comboCount = 0;
          comboTimer = 0;
          dangerTimer = 0;
          lastWarningTick = 0;
          shakeTime = 0;
          shakeOffsetX = 0;
          shakeOffsetY = 0;
          pulseTime = 0;
          hasInitialSpawn = false;
          keysHeld = { left: false, right: false };

  constructor(callbacks                    ) {
    this.callbacks = callbacks;
    this.currentLevel = gameData.pickSpawnLevel(0);
    this.nextLevel = gameData.pickSpawnLevel(0);
    this.aimX = JAR_WIDTH * 0.5;
    this.spawnStartingCats();
    this.hasInitialSpawn = true;
  }

  setKeyHeld(dir                  , held         )       {
    this.keysHeld[dir] = held;
  }

  clearKeys()       {
    this.keysHeld.left = false;
    this.keysHeld.right = false;
  }

  startNewRound()       {
    const reuseInitial = this.hasInitialSpawn && this.cats.length > 0;
    this.hasInitialSpawn = false;
    if (!reuseInitial) {
      this.cats.length = 0;
    }
    this.fx.clearAll();
    this.score = 0;
    this.roundBonusFish = 0;
    this.comboCount = 0;
    this.comboTimer = 0;
    this.dangerTimer = 0;
    this.lastWarningTick = 0;
    this.shakeTime = 0;
    this.shakeOffsetX = 0;
    this.shakeOffsetY = 0;
    this.isDragging = false;
    this.targetMode = 0;
    this.dropCooldownTimer = 0;
    this.hasActivePreview = true;
    this.isPlaying = true;
    this.isPausedInput = false;

    this.currentLevel = gameData.pickSpawnLevel(0);
    this.nextLevel = gameData.pickSpawnLevel(0);
    this.aimX = JAR_WIDTH * 0.5;

    if (!reuseInitial) {
      this.spawnStartingCats();
    }

    this.callbacks.onScoreChanged(this.score, gameData.highScore);
    this.callbacks.onNextCatChanged(this.nextLevel);
  }

          spawnStartingCats()       {
    const playableH = JAR_BOTTOM - DANGER_Y;
    const targetArea = JAR_WIDTH * playableH * 0.165;
    const chosenLevels           = [];
    let accArea = 0;
    const maxCats = 10;

    while (accArea < targetArea && chosenLevels.length < maxCats) {
      let lvl = Math.floor(Math.random() * 5); // Levels 0..4
      let r = gameData.getCatInfo(lvl).radius;
      let area = Math.PI * r * r;
      if (accArea + area > targetArea * 1.22 && chosenLevels.length >= 4) {
        lvl = Math.floor(Math.random() * 3);
        r = gameData.getCatInfo(lvl).radius;
        area = Math.PI * r * r;
      }
      chosenLevels.push(lvl);
      accArea += area;
    }

    chosenLevels.sort((a, b) => b - a);

    const placed                                                     = [];
    const maxSpawnTop = JAR_BOTTOM - playableH * 0.36;

    for (const desiredLvl of chosenLevels) {
      const tryLevels = [desiredLvl];
      for (let alt = 0; alt < 5; alt++) {
        if (alt !== desiredLvl) tryLevels.push(alt);
      }

      for (const lvl of tryLevels) {
        const r = gameData.getCatInfo(lvl).radius;
        const minX = r + 10;
        const maxX = JAR_WIDTH - r - 10;
        if (minX >= maxX) continue;

        let bestX = 0;
        let bestY = -1;
        const cols = 20;

        for (let ci = 0; ci < cols; ci++) {
          const frac = (ci + 0.15 + Math.random() * 0.7) / cols;
          const cx = lerp(minX, maxX, frac);
          let floorY = JAR_BOTTOM - r - 3;
          if (cx < r + 22 || cx > JAR_WIDTH - r - 22) {
            floorY -= 6;
          }
          let cy = floorY;

          for (let pass = 0; pass < 6; pass++) {
            let moved = false;
            for (const p of placed) {
              const minD = r + p.r + 4.5;
              const dx = cx - p.x;
              if (Math.abs(dx) < minD) {
                const needDy = Math.sqrt(Math.max(0, minD * minD - dx * dx));
                const targetY = p.y - needDy;
                if (cy > targetY) {
                  cy = targetY;
                  moved = true;
                }
              }
            }
            if (!moved) break;
          }

          if (cy - r < maxSpawnTop) continue;

          let valid = true;
          for (const p of placed) {
            const d = Math.hypot(cx - p.x, cy - p.y);
            if (d < r + p.r + 3.5) {
              valid = false;
              break;
            }
            if (p.lvl === lvl && d < r + p.r + 24) {
              valid = false;
              break;
            }
          }

          if (valid && cy > bestY) {
            bestY = cy;
            bestX = cx;
          }
        }

        if (bestY > 0) {
          placed.push({ x: bestX, y: bestY, r, lvl });
          const orb = createCatBody(lvl, bestX, bestY, false);
          this.cats.push(orb);
          break;
        }
      }
    }
  }

  cancelDrag()       {
    this.isDragging = false;
  }

  setTargetMode(mode            )       {
    this.targetMode = mode;
    this.isDragging = false;
    for (const orb of this.cats) {
      if (mode === 2 && orb.level >= CAT_LEVELS.length - 1) {
        orb.targetHighlight = 0;
      } else {
        orb.targetHighlight = mode;
      }
    }
  }

  getCatCount(excludeMaxLevel = false)         {
    let n = 0;
    for (const orb of this.cats) {
      if (orb.isMerging) continue;
      if (excludeMaxLevel && orb.level >= CAT_LEVELS.length - 1) continue;
      n++;
    }
    return n;
  }

  swapCurrentAndNext()          {
    if (!this.isPlaying || this.isPausedInput || !this.hasActivePreview || this.targetMode !== 0) {
      return false;
    }
    const tmp = this.currentLevel;
    this.currentLevel = this.nextLevel;
    this.nextLevel = tmp;
    this.aimX = this.clampAimX(this.aimX, this.currentLevel);
    this.callbacks.onNextCatChanged(this.nextLevel);
    this.fx.spawnPopup(this.aimX, DROP_Y - 12, 'Обмен!', '#FFE57F', 20);
    return true;
  }

  triggerShake()          {
    if (!this.isPlaying || this.getCatCount() === 0) return false;
    this.shakeTime = 0.55;
    soundManager.playShake();
    for (const orb of this.cats) {
      const dirX = Math.random() * 2 - 1;
      orb.vx += dirX * 260;
      orb.vy += -(190 + Math.random() * 150);
      orb.omega += (Math.random() * 2 - 1) * 7.5;
      triggerSquash(orb, 0.16);
    }
    return true;
  }

  triggerVacuum()          {
    if (!this.isPlaying) return false;
    const targets = this.cats.filter((c) => !c.isMerging && c.level <= 1);
    if (targets.length === 0) {
      this.fx.spawnPopup(JAR_WIDTH * 0.5, JAR_TOP + JAR_HEIGHT * 0.5, 'Нет малышей 1–2 ур.!', '#FFD6E0', 22);
      return false;
    }
    for (const orb of targets) {
      this.fx.spawnPoof(orb.x, orb.y, orb.radius);
      orb.isMerging = true;
    }
    this.cats = this.cats.filter((c) => !c.isMerging);
    soundManager.playDelete();
    this.fx.spawnPopup(JAR_WIDTH * 0.5, JAR_TOP + JAR_HEIGHT * 0.45, `Пылесос: -${targets.length}!`, '#7CE8FF', 26);
    return true;
  }

  applySecondChance()       {
    const active = this.cats.filter((c) => !c.isMerging);
    active.sort((a, b) => a.y - a.radius - (b.y - b.radius));
    const removeCount = Math.min(active.length, Math.max(1, Math.ceil(active.length * 0.4)));
    for (let i = 0; i < removeCount; i++) {
      const orb = active[i];
      this.fx.spawnPoof(orb.x, orb.y, orb.radius);
      orb.isMerging = true;
    }
    this.cats = this.cats.filter((c) => !c.isMerging);

    this.dangerTimer = 0;
    this.lastWarningTick = 0;
    this.isPlaying = true;
    this.isPausedInput = false;
    this.dropCooldownTimer = 0.35;
    this.hasActivePreview = true;
    soundManager.playUpgrade();
    this.fx.spawnPopup(JAR_WIDTH * 0.5, DANGER_Y + 40, 'Второй шанс!', '#FFE57F', 28);
  }

  handleKeyDrop()          {
    if (!this.isPlaying || this.isPausedInput) return false;
    if (this.targetMode === 0 && this.hasActivePreview) {
      this.dropCurrentCat();
      return true;
    }
    return false;
  }

  handlePointerDown(clientX        , clientY        , transform                )       {
    if (!this.isPlaying || this.isPausedInput) return;
    const lx = (clientX - transform.x) / transform.scale;
    const ly = (clientY - transform.y) / transform.scale;

    if (this.targetMode !== 0) {
      this.tryApplyTargetBooster(lx, ly);
      return;
    }
    if (this.isPointInPlayZone(lx, ly)) {
      this.isDragging = true;
      this.aimX = this.clampAimX(lx, this.currentLevel);
    }
  }

  handlePointerMove(clientX        , clientY        , transform                )       {
    if (!this.isPlaying || this.isPausedInput || this.targetMode !== 0) return;
    const lx = (clientX - transform.x) / transform.scale;
    const ly = (clientY - transform.y) / transform.scale;
    if (this.isDragging || this.isPointInPlayZone(lx, ly)) {
      this.aimX = this.clampAimX(lx, this.currentLevel);
    }
  }

  handlePointerUp()       {
    if (!this.isPlaying || this.isPausedInput) {
      this.isDragging = false;
      return;
    }
    if (this.isDragging) {
      this.isDragging = false;
      if (this.hasActivePreview && this.targetMode === 0) {
        this.dropCurrentCat();
      }
    }
  }

          isPointInPlayZone(lx        , ly        )          {
    return lx >= -44 && lx <= JAR_WIDTH + 44 && ly >= -24 && ly <= JAR_BOTTOM + 30;
  }

          clampAimX(x        , lvl        )         {
    const r = gameData.getCatInfo(lvl).radius;
    return clamp(x, r + 6, JAR_WIDTH - r - 6);
  }

          dropCurrentCat()       {
    this.hasActivePreview = false;
    this.dropCooldownTimer = DROP_COOLDOWN;

    const orb = createCatBody(this.currentLevel, this.clampAimX(this.aimX, this.currentLevel), DROP_Y, false);
    orb.isDroppedFresh = true;
    orb.vx = Math.random() * 16 - 8;
    orb.vy = 42;
    triggerSquash(orb, 0.14);
    this.cats.push(orb);

    soundManager.playDrop(this.currentLevel);

    this.currentLevel = this.nextLevel;
    this.nextLevel = gameData.pickSpawnLevel(this.score);
    this.aimX = this.clampAimX(this.aimX, this.currentLevel);
    this.callbacks.onNextCatChanged(this.nextLevel);
  }

          resolveMerge(catA         , catB         )       {
    if (!this.isPlaying) {
      catA.isMerging = false;
      catB.isMerging = false;
      return;
    }

    const lvl = catA.level;
    const midX = (catA.x + catB.x) * 0.5;
    const midY = (catA.y + catB.y) * 0.5;

    this.cats = this.cats.filter((c) => c.id !== catA.id && c.id !== catB.id);

    this.comboCount++;
    this.comboTimer = COMBO_WINDOW;

    const maxLvl = CAT_LEVELS.length - 1;
    if (lvl >= maxLvl) {
      const bonusPts = 5000 * this.comboCount;
      this.addScore(bonusPts);
      this.fx.spawnMergeBurst(midX, midY, 125, '#FFD93D', true);
      this.fx.spawnPopup(midX, midY - 26, `+${bonusPts}`, '#FFE57F', 34);
      this.fx.spawnPopup(midX, midY + 14, 'ИМПЕРАТОРСКИЙ САЛЮТ!', '#FFF3B0', 24);
      soundManager.playKingMerge();
      return;
    }

    const newLvl = lvl + 1;
    const info = gameData.getCatInfo(newLvl);
    const newR = info.radius;
    const cx = clamp(midX, newR + 3, JAR_WIDTH - newR - 3);
    const cy = clamp(midY, JAR_TOP + newR * 0.4, JAR_BOTTOM - newR - 3);

    const merged = createCatBody(newLvl, cx, cy, true);
    merged.age = 0.9;
    this.cats.push(merged);

    // Gentle outward nudge to nearby cats
    for (const other of this.cats) {
      if (other.id === merged.id || other.isMerging) continue;
      const dx = other.x - cx;
      const dy = other.y - cy;
      const minD = newR + other.radius + 14;
      const distSq = dx * dx + dy * dy;
      if (distSq > 0.01 && distSq < minD * minD) {
        const dist = Math.sqrt(distSq);
        const push = clamp((minD - dist) * 2.2, 20, 95);
        other.vx += (dx / dist) * push;
        other.vy += (dy / dist) * push;
      }
    }

    const gained = info.points * this.comboCount;
    this.addScore(gained);

    this.fx.spawnMergeBurst(cx, cy, newR, info.baseColor, newLvl === maxLvl);
    this.fx.spawnPopup(cx, cy - newR * 0.45, `+${gained}`, '#FFF9E6', 22 + Math.min(newLvl, 8));
    if (this.comboCount >= 2) {
      this.fx.spawnPopup(cx, cy - newR * 0.45 - 28, `КОМБО x${this.comboCount}!`, '#FFCA3A', 24);
    }

    soundManager.playMerge(newLvl, this.comboCount);

    const discFish = gameData.recordDiscoveredLevel(newLvl);
    if (discFish > 0) {
      this.roundBonusFish += discFish;
      soundManager.playFanfare();
      this.fx.spawnPopup(cx, cy - newR - 18, `НОВЫЙ КОТ! +${discFish}`, '#7CE8FF', 22);
      this.callbacks.onNewCatUnlocked(newLvl, discFish);
    }
  }

          tryApplyTargetBooster(lx        , ly        )       {
    let bestOrb                 = null;
    let bestDist = 99999;

    for (const orb of this.cats) {
      if (orb.isMerging) continue;
      const d = Math.hypot(orb.x - lx, orb.y - ly);
      if (d <= orb.radius + 18 && d < bestDist) {
        if (this.targetMode === 2 && orb.level >= CAT_LEVELS.length - 1) continue;
        bestDist = d;
        bestOrb = orb;
      }
    }

    if (!bestOrb) return;

    const usedMode = this.targetMode;
    this.setTargetMode(0);

    if (usedMode === 1) {
      this.fx.spawnPoof(bestOrb.x, bestOrb.y, bestOrb.radius);
      this.fx.spawnPopup(bestOrb.x, bestOrb.y, 'Убрано!', '#FFD6E0', 22);
      this.cats = this.cats.filter((c) => c.id !== bestOrb .id);
      soundManager.playDelete();
      this.callbacks.onBoosterTargetConsumed(1);
    } else if (usedMode === 2) {
      const nextLvl = bestOrb.level + 1;
      const info = gameData.getCatInfo(nextLvl);
      const newR = info.radius;
      bestOrb.x = clamp(bestOrb.x, newR + 4, JAR_WIDTH - newR - 4);
      bestOrb.y = clamp(bestOrb.y, JAR_TOP + newR * 0.4, JAR_BOTTOM - newR - 4);
      applyCatLevel(bestOrb, nextLvl, true);
      this.fx.spawnMergeBurst(bestOrb.x, bestOrb.y, newR, info.baseColor, nextLvl === CAT_LEVELS.length - 1);
      this.fx.spawnPopup(bestOrb.x, bestOrb.y - newR * 0.5, 'АПГРЕЙД!', '#FFE57F', 24);
      soundManager.playUpgrade();

      const discFish = gameData.recordDiscoveredLevel(nextLvl);
      if (discFish > 0) {
        this.roundBonusFish += discFish;
        soundManager.playFanfare();
        this.callbacks.onNewCatUnlocked(nextLvl, discFish);
      }
      this.callbacks.onBoosterTargetConsumed(2);
    }
  }

          addScore(pts        )       {
    this.score += pts;
    gameData.updateHighScore(this.score);
    this.callbacks.onScoreChanged(this.score, gameData.highScore);
  }

          triggerGameOver()       {
    this.isPlaying = false;
    this.isDragging = false;
    this.setTargetMode(0);
    const isRecord = this.score > 0 && this.score >= gameData.highScore;
    const roundFish = this.score > 0 ? Math.max(5, Math.floor(this.score / 40)) : 2;
    gameData.addFish(roundFish);
    soundManager.playGameOver();
    this.callbacks.onGameOver(this.score, roundFish + this.roundBonusFish, isRecord);
  }

  update(dt        )       {
    this.pulseTime += dt;
    this.fx.update(dt);

    if (this.shakeTime > 0) {
      this.shakeTime = Math.max(0, this.shakeTime - dt);
      const mag = (this.shakeTime / 0.55) * 11;
      this.shakeOffsetX = Math.sin(this.pulseTime * 58) * mag;
      this.shakeOffsetY = Math.cos(this.pulseTime * 47) * mag * 0.45;
    } else {
      this.shakeOffsetX = 0;
      this.shakeOffsetY = 0;
    }

    // Physics runs whenever playing or live start preview (when not paused)
    const merges = stepPhysics(this.cats, dt);
    for (const pair of merges) {
      this.resolveMerge(pair.a, pair.b);
    }

    if (!this.isPlaying || this.isPausedInput) return;

    // Keyboard aiming
    let kbDir = 0;
    if (this.keysHeld.left) kbDir -= 1;
    if (this.keysHeld.right) kbDir += 1;
    if (kbDir !== 0 && this.targetMode === 0) {
      this.aimX = this.clampAimX(this.aimX + kbDir * 340 * dt, this.currentLevel);
    }

    // Drop cooldown
    if (!this.hasActivePreview) {
      this.dropCooldownTimer -= dt;
      if (this.dropCooldownTimer <= 0) {
        this.hasActivePreview = true;
      }
    }

    // Combo decay
    if (this.comboTimer > 0) {
      this.comboTimer -= dt;
      if (this.comboTimer <= 0) {
        this.comboCount = 0;
      }
    }

    // Danger line check
    let anyDanger = false;
    for (const orb of this.cats) {
      if (orb.isMerging) continue;
      const over = orb.age >= DANGER_GRACE_AGE && orb.y - orb.radius <= DANGER_Y;
      orb.isInDanger = over;
      if (over) anyDanger = true;
    }

    if (anyDanger) {
      this.dangerTimer += dt;
      if (this.dangerTimer - this.lastWarningTick >= 0.45) {
        this.lastWarningTick = this.dangerTimer;
        soundManager.playWarning();
      }
      if (this.dangerTimer >= DANGER_LIMIT) {
        this.triggerGameOver();
      }
    } else if (this.dangerTimer > 0) {
      this.dangerTimer = 0;
      this.lastWarningTick = 0;
    }
  }

  draw(ctx                          , transform                )       {
    const theme = gameData.getTheme();

    ctx.save();
    ctx.translate(transform.x, transform.y);
    ctx.scale(transform.scale, transform.scale);

    // 1. Jar Back (with shake)
    ctx.save();
    ctx.translate(this.shakeOffsetX, this.shakeOffsetY);
    this.drawJarBack(ctx, theme.jarTint, theme.jarBorder);
    ctx.restore();

    // 2. Cats inside jar
    for (const orb of this.cats) {
      ctx.save();
      ctx.translate(orb.x, orb.y);
      ctx.rotate(orb.angle);
      ctx.scale(orb.scaleX, orb.scaleY);
      const mood = getCatMood(orb);
      const blink = orb.blinkDuration > 0 ? 1 : 0;
      drawCat(ctx, 0, 0, orb.radius, orb.level, mood, blink, true);

      if (orb.targetHighlight !== 0) {
        const pulse = 0.55 + 0.45 * Math.sin(this.pulseTime * 10);
        ctx.strokeStyle =
          orb.targetHighlight === 1
            ? `rgba(255, 82, 92, ${0.75 * pulse})`
            : `rgba(255, 214, 64, ${0.85 * pulse})`;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(0, 0, orb.radius + 5 + 3 * pulse, 0, TAU);
        ctx.stroke();
      }
      ctx.restore();
    }

    // 3. Jar Rim & Front (with shake)
    ctx.save();
    ctx.translate(this.shakeOffsetX, this.shakeOffsetY);
    this.drawJarRim(ctx, theme.jarBorder, theme.jarHighlight);
    this.drawJarFront(ctx, theme.jarBorder);
    ctx.restore();

    // 4. FX layer
    this.fx.draw(ctx);

    ctx.restore();
  }

          drawRoundedJarPath(
    ctx                          ,
    x        ,
    y        ,
    w        ,
    h        ,
    rTop        ,
    rBot        
  )       {
    ctx.beginPath();
    ctx.moveTo(x + rTop, y);
    ctx.lineTo(x + w - rTop, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rTop);
    ctx.lineTo(x + w, y + h - rBot);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rBot, y + h);
    ctx.lineTo(x + rBot, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rBot);
    ctx.lineTo(x, y + rTop);
    ctx.quadraticCurveTo(x, y, x + rTop, y);
    ctx.closePath();
  }

          drawJarBack(ctx                          , jarTint        , jarBorder        )       {
    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.16)';
    ctx.shadowBlur = 18;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 6;
    this.drawRoundedJarPath(ctx, -6, JAR_TOP, JAR_WIDTH + 12, JAR_HEIGHT + 8, 10, 30);
    ctx.fillStyle = jarTint;
    ctx.fill();
    ctx.restore();

    // Soft inner bottom cushion glow
    ctx.fillStyle = rgba(jarBorder, 0.2);
    ctx.fillRect(14, JAR_BOTTOM - 12, JAR_WIDTH - 28, 10);
  }

          drawJarRim(ctx                          , jarBorder        , jarHighlight        )       {
    // Glass specular reflections
    ctx.fillStyle = jarHighlight;
    ctx.save();
    ctx.globalAlpha = 0.45;
    ctx.fillRect(10, JAR_TOP + 22, 9, JAR_HEIGHT - 56);
    ctx.globalAlpha = 0.28;
    ctx.fillRect(JAR_WIDTH - 16, JAR_TOP + 34, 5, JAR_HEIGHT - 74);
    ctx.restore();

    // Outer U-shaped rounded glass rim (open top)
    ctx.strokeStyle = jarBorder;
    ctx.lineWidth = 6.5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(-3, JAR_TOP);
    ctx.lineTo(-3, JAR_BOTTOM - 26);
    ctx.quadraticCurveTo(-3, JAR_BOTTOM + 4, 27, JAR_BOTTOM + 4);
    ctx.lineTo(JAR_WIDTH - 27, JAR_BOTTOM + 4);
    ctx.quadraticCurveTo(JAR_WIDTH + 3, JAR_BOTTOM + 4, JAR_WIDTH + 3, JAR_BOTTOM - 26);
    ctx.lineTo(JAR_WIDTH + 3, JAR_TOP);
    ctx.stroke();

    // Rounded top lip caps
    ctx.fillStyle = jarBorder;
    ctx.beginPath();
    ctx.arc(-3, JAR_TOP, 4.5, 0, TAU);
    ctx.arc(JAR_WIDTH + 3, JAR_TOP, 4.5, 0, TAU);
    ctx.fill();
  }

          drawJarFront(ctx                          , jarBorder        )       {
    let dangerAlpha = 0.48;
    let dangerW = 2.4;

    if (this.dangerTimer > 0) {
      const urgency = clamp(this.dangerTimer / DANGER_LIMIT, 0, 1);
      const pulse = 0.5 + 0.5 * Math.sin(this.pulseTime * (12 + urgency * 10));
      dangerAlpha = 0.72 + 0.28 * pulse;
      dangerW = 3.5 + 2.0 * pulse;

      const zoneAlpha = (0.1 + 0.16 * urgency) * (0.65 + 0.35 * pulse);
      ctx.fillStyle = `rgba(250, 36, 51, ${zoneAlpha})`;
      ctx.fillRect(2, JAR_TOP, JAR_WIDTH - 4, DANGER_Y - JAR_TOP);

      ctx.fillStyle = `rgba(255, 46, 56, ${0.14 + 0.14 * pulse})`;
      ctx.fillRect(4, DANGER_Y - 14, JAR_WIDTH - 8, 28);
      ctx.fillStyle = `rgba(255, 56, 61, ${0.22 + 0.2 * pulse})`;
      ctx.fillRect(4, DANGER_Y - 6, JAR_WIDTH - 8, 12);
    }

    // Red dashed danger line
    ctx.strokeStyle = `rgba(250, 56, 66, ${dangerAlpha})`;
    ctx.lineWidth = dangerW;
    ctx.lineCap = 'round';
    ctx.beginPath();
    for (let dx = 12; dx < JAR_WIDTH - 12; dx += 20) {
      ctx.moveTo(dx, DANGER_Y);
      ctx.lineTo(Math.min(dx + 12, JAR_WIDTH - 12), DANGER_Y);
    }
    ctx.stroke();

    // Pulsing danger countdown badge
    if (this.dangerTimer > 0 && this.isPlaying) {
      const rem = Math.max(0, DANGER_LIMIT - this.dangerTimer);
      const bx = JAR_WIDTH * 0.5;
      const by = DANGER_Y - 26;
      const p = 1 + 0.1 * Math.sin(this.pulseTime * 16);

      ctx.fillStyle = 'rgba(255, 41, 51, 0.26)';
      ctx.beginPath();
      ctx.arc(bx, by, 32 * p, 0, TAU);
      ctx.fill();

      ctx.fillStyle = 'rgba(235, 36, 51, 0.96)';
      ctx.beginPath();
      ctx.arc(bx, by, 24 * p, 0, TAU);
      ctx.fill();

      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.arc(bx, by, 24 * p, 0, TAU);
      ctx.stroke();

      ctx.font = '800 18px system-ui, -apple-system, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 3;
      ctx.strokeStyle = 'rgba(89, 5, 13, 0.9)';
      const txt = rem.toFixed(1);
      ctx.strokeText(txt, bx, by + 1);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillText(txt, bx, by + 1);
    }

    // Aiming vertical dashed line + preview cat orb
    if (this.isPlaying && !this.isPausedInput && this.hasActivePreview && this.targetMode === 0) {
      const previewR = gameData.getCatInfo(this.currentLevel).radius;
      const px = this.clampAimX(this.aimX, this.currentLevel);

      ctx.strokeStyle = rgba(jarBorder, 0.45);
      ctx.lineWidth = 2.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      for (let gy = DROP_Y + previewR + 6; gy < JAR_BOTTOM - 10; gy += 18) {
        ctx.moveTo(px, gy);
        ctx.lineTo(px, Math.min(gy + 10, JAR_BOTTOM - 10));
      }
      ctx.stroke();

      drawCat(ctx, px, DROP_Y, previewR, this.currentLevel, CatMood.IDLE, 0, true);
    }
  }
}


  // ===== main.ts =====
function el                                       (
  tag   ,
  className         ,
  text         
)                           {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

class KotoBashnyaApp {
          canvas                   ;
          ctx                          ;
          hudRoot             ;
          modalRoot             ;

          backdrop = new ThemeBackdrop();
          board           ;

          vpW = window.innerWidth;
          vpH = window.innerHeight;
          isPortrait = false;
          boardTransform                 = { x: 0, y: 0, scale: 1 };

          isPaused = false;
          isAdRunning = false;

  // Booster & round state
          boosterCharges                            = { shake: 1, delete: 1, upgrade: 1, vacuum: 0 };
          swapFreeCharges = 1;
          secondChanceUsed = false;
          doubleFishClaimed = false;
          lastRoundEarnedFish = 0;
          lastInterstitialMs = -999999;
          roundStartMs = 0;

  // HUD DOM refs
          leftPanel                 ;
          rightPanel                 ;
          scoreValEl              ;
          bestValEl              ;
          fishValEl              ;
          muteBtn                    ;
          pauseMuteBtn                    ;
          nextCatCanvas                    ;
          nextCatNameEl              ;
          swapBtn                    ;
          boosterBtns                                       = {}                                        ;
          evoCanvases                      = [];
          targetBanner                 ;
          targetBannerText              ;
          toastEl                 ;
          toastTimeout                = null;

  // Modal DOM refs
          startModal                 ;
          startRecordEl              ;
          startFishEl              ;
          startColEl              ;
          startBonusSummaryEl              ;
          startDailyBtn                    ;
          startShopBtn                    ;

          pauseModal                 ;
          themesModal                 ;
          themesFishEl              ;
          themesListEl                 ;

          collectionModal                 ;
          collectionProgressEl              ;
          collectionGridEl                 ;

          shopModal                 ;
          shopFishEl              ;
          shopListEl                 ;

          gameoverModal                 ;
          goScoreEl              ;
          goBestEl              ;
          goFishEl              ;
          goSecondChanceBtn                    ;
          goDoubleFishBtn                    ;

          adModal                 ;
          adTitleEl              ;
          adProgressFill                 ;

          lastFrameTime = performance.now();

  constructor() {
    this.canvas = document.getElementById('game-canvas')                     ;
    const ctx = this.canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas 2D context unavailable');
    this.ctx = ctx;

    this.hudRoot = document.getElementById('hud-root')               ;
    this.modalRoot = document.getElementById('modal-root')               ;

    this.board = new GameBoard({
      onScoreChanged: (score, best) => {
        this.scoreValEl.textContent = String(score);
        this.bestValEl.textContent = String(best);
      },
      onNextCatChanged: (lvl) => {
        this.updateNextCatPreview(lvl);
      },
      onBoosterTargetConsumed: (mode) => {
        this.targetBanner.classList.add('hidden');
        if (mode === 1) {
          this.boosterCharges.delete = Math.max(0, this.boosterCharges.delete - 1);
        } else if (mode === 2) {
          this.boosterCharges.upgrade = Math.max(0, this.boosterCharges.upgrade - 1);
        }
        this.refreshBoosterButtons();
      },
      onGameOver: (finalScore, earnedFish, isNewRecord) => {
        this.onGameOver(finalScore, earnedFish, isNewRecord);
      },
      onNewCatUnlocked: () => {
        this.refreshEvoChain();
      },
    });

    this.buildHud();
    this.buildModals();
    this.bindEvents();

    gameData.on('fish', () => {
      this.fishValEl.textContent = String(gameData.fish);
      this.refreshStartScreen();
      if (!this.themesModal.classList.contains('hidden')) this.rebuildThemesList();
      if (!this.shopModal.classList.contains('hidden')) this.rebuildShopList();
    });
    gameData.on('highScore', () => {
      this.bestValEl.textContent = String(gameData.highScore);
      this.refreshStartScreen();
    });
    gameData.on('theme', () => {
      this.applyThemeCss();
      if (!this.themesModal.classList.contains('hidden')) this.rebuildThemesList();
    });
    gameData.on('mute', () => this.syncMuteButtons());
    gameData.on('discovered', () => {
      this.refreshEvoChain();
      this.refreshStartScreen();
      if (!this.collectionModal.classList.contains('hidden')) this.rebuildCollectionGrid();
    });
    gameData.on('goodies', () => {
      this.refreshStartScreen();
      if (!this.shopModal.classList.contains('hidden')) this.rebuildShopList();
    });

    this.applyThemeCss();
    this.refreshAllUI();
    this.resizeAndLayout();

    // Show live jar behind Start overlay
    this.startModal.classList.remove('hidden');
    this.board.isPlaying = false;

    // Initialize VK Bridge with 1.5s timeout (non-blocking)
    initVKBridge().catch(() => {});

    requestAnimationFrame((t) => this.loop(t));
  }

          buildHud()       {
    // LEFT / TOP PANEL
    this.leftPanel = el('div', 'panel hud-panel');
    this.hudRoot.appendChild(this.leftPanel);

    const header = el('div', 'hud-header');
    header.appendChild(el('div', 'hud-title', 'Кото-башня'));

    const pauseBtn = el('button', 'btn btn-pause', '⏸');
    pauseBtn.title = 'Пауза (Esc)';
    pauseBtn.addEventListener('click', () => this.onPausePressed());
    header.appendChild(pauseBtn);
    this.leftPanel.appendChild(header);

    const statsWrap = el('div', 'portrait-stats-row');
    statsWrap.style.display = 'flex';
    statsWrap.style.flexDirection = 'column';
    statsWrap.style.gap = '7px';
    this.leftPanel.appendChild(statsWrap);

    const scoreRow = this.makeStatRow('Счёт', '0', null);
    this.scoreValEl = scoreRow.valueEl;
    statsWrap.appendChild(scoreRow.card);

    const bestRow = this.makeStatRow('Рекорд', '0', 'crown');
    this.bestValEl = bestRow.valueEl;
    statsWrap.appendChild(bestRow.card);

    const fishRow = this.makeStatRow('Рыбки', '0', 'fish');
    this.fishValEl = fishRow.valueEl;
    statsWrap.appendChild(fishRow.card);

    const actions = el('div', 'hud-actions');
    const themesBtn = el('button', 'btn btn-accent', 'Темы');
    themesBtn.addEventListener('click', () => this.openThemesModal());
    actions.appendChild(themesBtn);

    this.muteBtn = el('button', 'btn', 'Звук: ВКЛ');
    this.muteBtn.addEventListener('click', () => this.onMutePressed());
    actions.appendChild(this.muteBtn);
    this.leftPanel.appendChild(actions);

    // RIGHT / BOTTOM PANEL
    this.rightPanel = el('div', 'panel hud-panel');
    this.hudRoot.appendChild(this.rightPanel);

    const controlsWrap = el('div', 'portrait-controls-row');
    controlsWrap.style.display = 'flex';
    controlsWrap.style.flexDirection = 'column';
    controlsWrap.style.gap = '8px';
    this.rightPanel.appendChild(controlsWrap);

    // Next cat box
    const nextGroup = el('div', 'next-cat-box');
    const nextHdr = el('div', 'section-hdr', 'Следующий котик');
    nextGroup.appendChild(nextHdr);

    const nextCard = el('div', 'card next-cat-box');
    const nextInner = el('div', 'next-cat-inner');
    this.nextCatCanvas = document.createElement('canvas');
    nextInner.appendChild(this.nextCatCanvas);
    this.nextCatNameEl = el('div', 'next-cat-name', 'Клубочек');
    nextInner.appendChild(this.nextCatNameEl);
    nextCard.appendChild(nextInner);

    this.swapBtn = el('button', 'btn', 'Поменять (1)');
    this.swapBtn.style.fontSize = '12.5px';
    this.swapBtn.style.padding = '5px 8px';
    this.swapBtn.addEventListener('click', () => this.onSwapPressed());
    nextCard.appendChild(this.swapBtn);
    nextGroup.appendChild(nextCard);
    controlsWrap.appendChild(nextGroup);

    // Boosters
    const boostGroup = el('div');
    boostGroup.style.display = 'flex';
    boostGroup.style.flexDirection = 'column';
    boostGroup.style.gap = '6px';
    boostGroup.appendChild(el('div', 'section-hdr', 'Бустеры'));

    const boostGrid = el('div', 'boost-grid');
    const specs                                     = [
      { id: 'shake', label: 'Встряска' },
      { id: 'delete', label: 'Удалить' },
      { id: 'upgrade', label: 'Апгрейд' },
      { id: 'vacuum', label: 'Пылесос' },
    ];
    for (const spec of specs) {
      const btn = el('button', 'btn boost-btn');
      btn.addEventListener('click', () => this.onBoosterPressed(spec.id));
      boostGrid.appendChild(btn);
      this.boosterBtns[spec.id] = btn;
    }
    boostGroup.appendChild(boostGrid);
    controlsWrap.appendChild(boostGroup);

    // Evolution 1-30
    const evoHdr = el('div', 'section-hdr', `Эволюция (1–${CAT_LEVELS.length})`);
    this.rightPanel.appendChild(evoHdr);

    const evoGrid = el('div', 'evo-grid');
    this.evoCanvases = [];
    for (let lvl = 0; lvl < CAT_LEVELS.length; lvl++) {
      const c = document.createElement('canvas');
      c.className = 'evo-icon';
      c.title = `${lvl + 1}. ${CAT_LEVELS[lvl].name}`;
      evoGrid.appendChild(c);
      this.evoCanvases.push(c);
    }
    this.rightPanel.appendChild(evoGrid);

    // Target mode banner
    this.targetBanner = el('div', 'panel target-banner hidden');
    this.targetBannerText = el('span', '', 'Нажмите на котика в стакане');
    this.targetBannerText.style.fontWeight = '700';
    this.targetBanner.appendChild(this.targetBannerText);
    const cancelBtn = el('button', 'btn', 'Отмена');
    cancelBtn.addEventListener('click', () => {
      soundManager.playClick();
      this.board.setTargetMode(0);
      this.targetBanner.classList.add('hidden');
    });
    this.targetBanner.appendChild(cancelBtn);
    this.hudRoot.appendChild(this.targetBanner);

    // Toast
    this.toastEl = el('div', 'panel toast hidden');
    this.hudRoot.appendChild(this.toastEl);
  }

          makeStatRow(caption        , initialVal        , iconMode                         )                                                 {
    const card = el('div', 'card stat-row');
    if (iconMode) {
      const c = document.createElement('canvas');
      renderPreviewCanvas(c, 22, iconMode);
      card.appendChild(c);
    }
    card.appendChild(el('span', 'stat-label', caption));
    const valueEl = el('span', 'stat-value', initialVal);
    card.appendChild(valueEl);
    return { card, valueEl };
  }

          makeStartStatCard(caption        , iconMode                          , catLvl = 0)                                                 {
    const card = el('div', 'card start-stat-card');
    const c = document.createElement('canvas');
    renderPreviewCanvas(c, 24, iconMode, catLvl, false);
    card.appendChild(c);
    const col = el('div');
    col.appendChild(el('div', 'start-stat-cap', caption));
    const valueEl = el('div', 'start-stat-val', '0');
    col.appendChild(valueEl);
    card.appendChild(col);
    return { card, valueEl };
  }

          buildModals()       {
    // 1. Start Overlay
    this.startModal = el('div', 'modal-backdrop start-backdrop');
    const scard = el('div', 'panel modal-card');
    this.startModal.appendChild(scard);

    scard.appendChild(el('h1', 'modal-title big', 'Кото-башня'));
    scard.appendChild(el('p', 'modal-subtitle', 'Соединяй котиков-колобков и открой все 30 эволюций!'));

    const showcase = el('div', 'showcase-row');
    for (const lvl of [0, 7, 17, 29]) {
      const c = document.createElement('canvas');
      c.className = 'showcase-cat';
      renderPreviewCanvas(c, 48, 'cat', lvl, false);
      c.addEventListener('pointerdown', () => {
        soundManager.unlock();
        soundManager.playMeow(lvl, 0.16, 90);
      });
      showcase.appendChild(c);
    }
    scard.appendChild(showcase);

    const statsRow = el('div', 'start-stats');
    const rec = this.makeStartStatCard('Рекорд', 'crown');
    this.startRecordEl = rec.valueEl;
    statsRow.appendChild(rec.card);
    const fsh = this.makeStartStatCard('Рыбки', 'fish');
    this.startFishEl = fsh.valueEl;
    statsRow.appendChild(fsh.card);
    const col = this.makeStartStatCard('Открыто', 'cat', 3);
    this.startColEl = col.valueEl;
    statsRow.appendChild(col.card);
    scard.appendChild(statsRow);

    const playBtn = el('button', 'btn btn-accent btn-play', '▶ Играть');
    playBtn.addEventListener('click', () => {
      soundManager.unlock();
      soundManager.playClick();
      this.startModal.classList.add('hidden');
      this.startFreshRound();
    });
    scard.appendChild(playBtn);

    this.startBonusSummaryEl = el('p', 'modal-subtitle');
    this.startBonusSummaryEl.style.display = 'none';
    scard.appendChild(this.startBonusSummaryEl);

    this.startDailyBtn = el('button', 'btn btn-accent', `Подарок дня: +${DAILY_BONUS_FISH} рыбок!`);
    this.startDailyBtn.style.minHeight = '42px';
    this.startDailyBtn.addEventListener('click', () => this.onDailyBonusPressed());
    scard.appendChild(this.startDailyBtn);

    const goodiesRow = el('div', 'btn-row');
    const stThemes = el('button', 'btn', 'Темы');
    stThemes.addEventListener('click', () => this.openThemesModal());
    goodiesRow.appendChild(stThemes);

    const stCol = el('button', 'btn', 'Коллекция');
    stCol.addEventListener('click', () => this.openCollectionModal());
    goodiesRow.appendChild(stCol);

    this.startShopBtn = el('button', 'btn', 'Плюшки');
    this.startShopBtn.addEventListener('click', () => this.openShopModal());
    goodiesRow.appendChild(this.startShopBtn);
    scard.appendChild(goodiesRow);

    this.modalRoot.appendChild(this.startModal);

    // 2. Pause Modal
    this.pauseModal = el('div', 'modal-backdrop hidden');
    const pcard = el('div', 'panel modal-card narrow');
    this.pauseModal.appendChild(pcard);

    pcard.appendChild(el('h2', 'modal-title', 'Пауза'));

    const resumeBtn = el('button', 'btn btn-accent', 'Продолжить');
    resumeBtn.style.minHeight = '44px';
    resumeBtn.addEventListener('click', () => {
      soundManager.playClick();
      this.setGamePaused(false);
    });
    pcard.appendChild(resumeBtn);

    const restartBtn = el('button', 'btn', 'Начать заново');
    restartBtn.style.minHeight = '40px';
    restartBtn.addEventListener('click', () => {
      soundManager.playClick();
      this.setGamePaused(false);
      this.startFreshRound();
    });
    pcard.appendChild(restartBtn);

    const pThemesBtn = el('button', 'btn', 'Темы');
    pThemesBtn.style.minHeight = '40px';
    pThemesBtn.addEventListener('click', () => this.openThemesModal());
    pcard.appendChild(pThemesBtn);

    this.pauseMuteBtn = el('button', 'btn', 'Звук: ВКЛ');
    this.pauseMuteBtn.style.minHeight = '40px';
    this.pauseMuteBtn.addEventListener('click', () => this.onMutePressed());
    pcard.appendChild(this.pauseMuteBtn);

    const pMenuBtn = el('button', 'btn', 'Главное меню');
    pMenuBtn.style.minHeight = '40px';
    pMenuBtn.addEventListener('click', () => this.openMainMenu());
    pcard.appendChild(pMenuBtn);

    this.modalRoot.appendChild(this.pauseModal);

    // 3. Themes Modal
    this.themesModal = el('div', 'modal-backdrop hidden');
    const tcard = el('div', 'panel modal-card');
    this.themesModal.appendChild(tcard);

    tcard.appendChild(el('h2', 'modal-title', 'Темы оформления'));
    this.themesFishEl = el('p', 'modal-subtitle', 'Ваши рыбки: 0');
    tcard.appendChild(this.themesFishEl);
    this.themesListEl = el('div', 'modal-list');
    tcard.appendChild(this.themesListEl);

    const tclose = el('button', 'btn', 'Закрыть');
    tclose.style.minHeight = '40px';
    tclose.addEventListener('click', () => {
      soundManager.playClick();
      this.themesModal.classList.add('hidden');
      if (this.pauseModal.classList.contains('hidden') && this.startModal.classList.contains('hidden')) {
        this.board.isPausedInput = false;
      }
    });
    tcard.appendChild(tclose);
    this.modalRoot.appendChild(this.themesModal);

    // 4. Collection Modal
    this.collectionModal = el('div', 'modal-backdrop hidden');
    const ccard = el('div', 'panel modal-card wide');
    this.collectionModal.appendChild(ccard);

    ccard.appendChild(el('h2', 'modal-title', 'Коллекция котиков'));
    this.collectionProgressEl = el('p', 'modal-subtitle', `Открыто 5 / ${CAT_LEVELS.length}`);
    ccard.appendChild(this.collectionProgressEl);

    const cscroll = el('div', 'collection-scroll');
    this.collectionGridEl = el('div', 'collection-grid');
    cscroll.appendChild(this.collectionGridEl);
    ccard.appendChild(cscroll);

    const cclose = el('button', 'btn', 'Закрыть');
    cclose.style.minHeight = '40px';
    cclose.addEventListener('click', () => {
      soundManager.playClick();
      this.collectionModal.classList.add('hidden');
      if (this.pauseModal.classList.contains('hidden') && this.startModal.classList.contains('hidden')) {
        this.board.isPausedInput = false;
      }
    });
    ccard.appendChild(cclose);
    this.modalRoot.appendChild(this.collectionModal);

    // 5. Goodies Shop Modal
    this.shopModal = el('div', 'modal-backdrop hidden');
    const shcard = el('div', 'panel modal-card');
    this.shopModal.appendChild(shcard);

    shcard.appendChild(el('h2', 'modal-title', 'Магазин плюшек'));
    this.shopFishEl = el('p', 'modal-subtitle', 'Ваши рыбки: 0');
    shcard.appendChild(this.shopFishEl);
    shcard.appendChild(
      el('p', 'modal-subtitle', `Добавь стартовые бустеры к следующему раунду (до +${START_BOOSTER_MAX} каждого)`)
    );
    this.shopListEl = el('div', 'modal-list');
    shcard.appendChild(this.shopListEl);

    const shclose = el('button', 'btn', 'Закрыть');
    shclose.style.minHeight = '40px';
    shclose.addEventListener('click', () => {
      soundManager.playClick();
      this.shopModal.classList.add('hidden');
      if (this.pauseModal.classList.contains('hidden') && this.startModal.classList.contains('hidden')) {
        this.board.isPausedInput = false;
      }
    });
    shcard.appendChild(shclose);
    this.modalRoot.appendChild(this.shopModal);

    // 6. Game Over Modal
    this.gameoverModal = el('div', 'modal-backdrop hidden');
    const gcard = el('div', 'panel modal-card narrow');
    this.gameoverModal.appendChild(gcard);

    gcard.appendChild(el('h2', 'modal-title', 'Стакан переполнен!'));
    this.goScoreEl = el('div', 'go-stat score', 'Счёт: 0');
    gcard.appendChild(this.goScoreEl);
    this.goBestEl = el('div', 'go-stat', 'Рекорд: 0');
    gcard.appendChild(this.goBestEl);
    this.goFishEl = el('div', 'go-stat', 'Заработано рыбок: +0');
    gcard.appendChild(this.goFishEl);

    this.goSecondChanceBtn = el('button', 'btn btn-accent', 'Второй шанс ▶');
    this.goSecondChanceBtn.style.minHeight = '44px';
    this.goSecondChanceBtn.addEventListener('click', () => this.onSecondChancePressed());
    gcard.appendChild(this.goSecondChanceBtn);

    this.goDoubleFishBtn = el('button', 'btn btn-accent', 'Забрать ×2 рыбок ▶');
    this.goDoubleFishBtn.style.minHeight = '42px';
    this.goDoubleFishBtn.addEventListener('click', () => this.onDoubleFishPressed());
    gcard.appendChild(this.goDoubleFishBtn);

    const retryBtn = el('button', 'btn', 'Играть снова');
    retryBtn.style.minHeight = '40px';
    retryBtn.addEventListener('click', () => this.onRetryPressed());
    gcard.appendChild(retryBtn);

    const goMenuBtn = el('button', 'btn', 'Главное меню');
    goMenuBtn.style.minHeight = '38px';
    goMenuBtn.addEventListener('click', () => this.openMainMenu());
    gcard.appendChild(goMenuBtn);

    this.modalRoot.appendChild(this.gameoverModal);

    // 7. Simulated Ad Overlay
    this.adModal = el('div', 'modal-backdrop ad-backdrop hidden');
    const acard = el('div', 'panel modal-card narrow');
    this.adModal.appendChild(acard);

    this.adTitleEl = el('div', 'go-stat', 'Просмотр награды...');
    acard.appendChild(this.adTitleEl);

    const track = el('div', 'ad-progress-track');
    this.adProgressFill = el('div', 'ad-progress-fill');
    track.appendChild(this.adProgressFill);
    acard.appendChild(track);

    this.modalRoot.appendChild(this.adModal);
  }

          bindEvents()       {
    window.addEventListener('resize', () => this.resizeAndLayout());

    // Unlock audio on first gesture anywhere
    const unlockOnce = () => soundManager.unlock();
    window.addEventListener('pointerdown', unlockOnce, { passive: true });
    window.addEventListener('keydown', unlockOnce, { passive: true });

    // Canvas pointer controls
    this.canvas.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      soundManager.unlock();
      this.canvas.setPointerCapture(e.pointerId);
      this.board.handlePointerDown(e.clientX, e.clientY, this.boardTransform);
    });
    this.canvas.addEventListener('pointermove', (e) => {
      this.board.handlePointerMove(e.clientX, e.clientY, this.boardTransform);
    });
    this.canvas.addEventListener('pointerup', () => {
      this.board.handlePointerUp();
    });
    this.canvas.addEventListener('pointercancel', () => {
      this.board.cancelDrag();
    });

    // Keyboard controls (Esc pause/close, Arrows/A/D aim, Space/Enter drop)
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !e.repeat) {
        this.handleEscapeKey();
        e.preventDefault();
        return;
      }
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A' || e.key === 'ф' || e.key === 'Ф') {
        this.board.setKeyHeld('left', true);
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D' || e.key === 'в' || e.key === 'В') {
        this.board.setKeyHeld('right', true);
      } else if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) {
        if (!this.isPaused && this.board.handleKeyDrop()) {
          e.preventDefault();
        }
      }
    });

    window.addEventListener('keyup', (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A' || e.key === 'ф' || e.key === 'Ф') {
        this.board.setKeyHeld('left', false);
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D' || e.key === 'в' || e.key === 'В') {
        this.board.setKeyHeld('right', false);
      }
    });

    window.addEventListener('blur', () => {
      this.board.clearKeys();
      this.board.cancelDrag();
    });
  }

          handleEscapeKey()       {
    if (this.isAdRunning || !this.adModal.classList.contains('hidden')) return;

    if (!this.collectionModal.classList.contains('hidden')) {
      soundManager.playClick();
      this.collectionModal.classList.add('hidden');
      if (this.startModal.classList.contains('hidden') && this.pauseModal.classList.contains('hidden')) {
        this.board.isPausedInput = false;
      }
      return;
    }

    if (!this.shopModal.classList.contains('hidden')) {
      soundManager.playClick();
      this.shopModal.classList.add('hidden');
      if (this.startModal.classList.contains('hidden') && this.pauseModal.classList.contains('hidden')) {
        this.board.isPausedInput = false;
      }
      return;
    }

    if (!this.themesModal.classList.contains('hidden')) {
      soundManager.playClick();
      this.themesModal.classList.add('hidden');
      if (this.startModal.classList.contains('hidden') && this.pauseModal.classList.contains('hidden')) {
        this.setGamePaused(false);
      }
      return;
    }

    if (!this.pauseModal.classList.contains('hidden')) {
      soundManager.playClick();
      this.setGamePaused(false);
      return;
    }

    if (this.board.targetMode !== 0) {
      soundManager.playClick();
      this.board.setTargetMode(0);
      this.targetBanner.classList.add('hidden');
      return;
    }

    if (
      this.board.isPlaying &&
      this.startModal.classList.contains('hidden') &&
      this.gameoverModal.classList.contains('hidden')
    ) {
      soundManager.playClick();
      this.setGamePaused(true);
    }
  }

          setGamePaused(paused         )       {
    this.isPaused = paused;
    soundManager.setGamePaused(paused);
    if (paused) {
      this.board.cancelDrag();
      this.board.clearKeys();
      this.board.isPausedInput = true;
      this.pauseModal.classList.remove('hidden');
    } else {
      this.pauseModal.classList.add('hidden');
      this.themesModal.classList.add('hidden');
      this.board.isPausedInput = false;
    }
  }

          resizeAndLayout()       {
    this.vpW = window.innerWidth;
    this.vpH = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.canvas.width = Math.round(this.vpW * dpr);
    this.canvas.height = Math.round(this.vpH * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    this.isPortrait = this.vpH > this.vpW * 1.05;

    const statsRow = this.leftPanel.querySelector('.portrait-stats-row')               ;
    const controlsRow = this.rightPanel.querySelector('.portrait-controls-row')               ;

    if (!this.isPortrait) {
      this.leftPanel.classList.remove('portrait-top');
      this.rightPanel.classList.remove('portrait-bottom');

      statsRow.style.display = 'flex';
      statsRow.style.flexDirection = 'column';
      controlsRow.style.display = 'flex';
      controlsRow.style.flexDirection = 'column';

      const availH = this.vpH - 28;
      const scale = clamp(availH / BOARD_TOTAL_H, 0.56, 1.08);
      const bw = BOARD_TOTAL_W * scale;
      const bh = BOARD_TOTAL_H * scale;
      const bx = (this.vpW - bw) * 0.5;
      const by = (this.vpH - bh) * 0.5 + 4;
      this.boardTransform = { x: bx, y: by, scale };

      const sideSpace = Math.max(180, (this.vpW - bw) * 0.5 - 28);
      const panelW = clamp(sideSpace, 215, 285);

      this.leftPanel.style.width = `${panelW}px`;
      this.leftPanel.style.left = `${Math.max(14, bx - panelW - 20)}px`;
      this.leftPanel.style.right = 'auto';
      this.leftPanel.style.top = '50%';
      this.leftPanel.style.bottom = 'auto';
      this.leftPanel.style.transform = 'translateY(-50%)';

      this.rightPanel.style.width = `${panelW}px`;
      this.rightPanel.style.left = `${Math.min(this.vpW - panelW - 14, bx + bw + 20)}px`;
      this.rightPanel.style.right = 'auto';
      this.rightPanel.style.top = '50%';
      this.rightPanel.style.bottom = 'auto';
      this.rightPanel.style.transform = 'translateY(-50%)';

      this.refreshEvoChain(26);
    } else {
      this.leftPanel.classList.add('portrait-top');
      this.rightPanel.classList.add('portrait-bottom');
      this.leftPanel.style.width = '';
      this.leftPanel.style.left = '';
      this.leftPanel.style.right = '';
      this.leftPanel.style.top = '';
      this.leftPanel.style.bottom = '';
      this.leftPanel.style.transform = '';

      this.rightPanel.style.width = '';
      this.rightPanel.style.left = '';
      this.rightPanel.style.right = '';
      this.rightPanel.style.top = '';
      this.rightPanel.style.bottom = '';
      this.rightPanel.style.transform = '';

      statsRow.style.display = 'grid';
      controlsRow.style.display = 'grid';

      const iconSz = Math.round(clamp((this.vpW - 64) / 10, 18, 26));
      this.refreshEvoChain(iconSz);

      // Measure top & bottom HUD bars so jar sits cleanly between them with headroom
      const topH = this.leftPanel.getBoundingClientRect().height || 130;
      const botH = this.rightPanel.getBoundingClientRect().height || 175;
      const availW = this.vpW - 24;
      const availH = Math.max(220, this.vpH - topH - botH - 28);
      const scale = clamp(Math.min(availW / BOARD_TOTAL_W, availH / BOARD_TOTAL_H), 0.42, 0.95);
      const bw = BOARD_TOTAL_W * scale;
      const bh = BOARD_TOTAL_H * scale;
      const bx = (this.vpW - bw) * 0.5;
      const by = topH + 12 + Math.max(0, (availH - bh) * 0.5);
      this.boardTransform = { x: bx, y: by, scale };
    }
  }

          applyThemeCss()       {
    const theme = gameData.getTheme();
    const root = document.documentElement.style;
    root.setProperty('--panel-bg', theme.panelBg);
    root.setProperty('--panel-border', theme.panelBorder);
    root.setProperty('--text-primary', theme.textPrimary);
    root.setProperty('--text-muted', theme.textMuted);
    root.setProperty('--accent', theme.accent);
    root.setProperty('--accent-border', darkenHex(theme.accent, 0.28));
    root.setProperty('--accent-hover', lightenHex(theme.accent, 0.1));

    if (theme.isDark) {
      root.setProperty('--card-bg', 'rgba(255, 255, 255, 0.08)');
      root.setProperty('--card-border', 'rgba(255, 255, 255, 0.18)');
      root.setProperty('--btn-bg', 'rgba(255, 255, 255, 0.11)');
      root.setProperty('--btn-hover', 'rgba(255, 255, 255, 0.18)');
      root.setProperty('--btn-disabled', 'rgba(255, 255, 255, 0.05)');
    } else {
      root.setProperty('--card-bg', 'rgba(242, 232, 218, 0.85)');
      root.setProperty('--card-border', 'rgba(224, 178, 130, 0.65)');
      root.setProperty('--btn-bg', 'rgba(248, 239, 226, 0.94)');
      root.setProperty('--btn-hover', 'rgba(255, 249, 240, 1)');
      root.setProperty('--btn-disabled', 'rgba(226, 215, 200, 0.72)');
    }

    document.body.style.background = theme.bgTop;
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', theme.bgTop);
  }

          refreshAllUI()       {
    this.scoreValEl.textContent = String(this.board.score);
    this.bestValEl.textContent = String(gameData.highScore);
    this.fishValEl.textContent = String(gameData.fish);
    this.syncMuteButtons();
    this.updateNextCatPreview(this.board.nextLevel);
    this.refreshBoosterButtons();
    this.refreshSwapButton();
    this.refreshEvoChain();
    this.refreshStartScreen();
  }

          updateNextCatPreview(lvl        )       {
    renderPreviewCanvas(this.nextCatCanvas, 44, 'cat', lvl, false);
    this.nextCatNameEl.textContent = gameData.getCatInfo(lvl).name;
  }

          refreshEvoChain(sizePx         )       {
    const sz = sizePx ?? (this.isPortrait ? 22 : 26);
    for (let lvl = 0; lvl < this.evoCanvases.length; lvl++) {
      const discovered = gameData.discoveredLevels.includes(lvl);
      renderPreviewCanvas(this.evoCanvases[lvl], sz, 'cat', lvl, !discovered);
    }
  }

          refreshStartScreen()       {
    this.startRecordEl.textContent = String(gameData.highScore);
    this.startFishEl.textContent = String(gameData.fish);
    this.startColEl.textContent = `${gameData.discoveredLevels.length} / ${CAT_LEVELS.length}`;

    if (gameData.canClaimDailyBonus()) {
      this.startDailyBtn.textContent = `Подарок дня: +${DAILY_BONUS_FISH} рыбок!`;
      this.startDailyBtn.disabled = false;
      this.startDailyBtn.classList.add('btn-accent');
    } else {
      this.startDailyBtn.textContent = 'Подарок дня получен ✓';
      this.startDailyBtn.disabled = true;
      this.startDailyBtn.classList.remove('btn-accent');
    }

    const labels                                 = {
      shake: 'Встряска',
      delete: 'Удалить',
      upgrade: 'Апгрейд',
    };
    const parts           = [];
    for (const bid of ['shake', 'delete', 'upgrade']                    ) {
      const cnt = gameData.getExtraStartBooster(bid);
      if (cnt > 0) parts.push(`${labels[bid]} +${cnt}`);
    }
    if (parts.length === 0) {
      this.startBonusSummaryEl.style.display = 'none';
    } else {
      this.startBonusSummaryEl.textContent = `Стартовые плюшки: ${parts.join(', ')}`;
      this.startBonusSummaryEl.style.display = 'block';
    }

    const totalExtra = gameData.getTotalExtraStartBoosters();
    this.startShopBtn.textContent = totalExtra > 0 ? `Плюшки (+${totalExtra})` : 'Плюшки';
  }

          syncMuteButtons()       {
    const txt = gameData.muted ? 'Звук: ВЫКЛ' : 'Звук: ВКЛ';
    this.muteBtn.textContent = txt;
    this.pauseMuteBtn.textContent = txt;
  }

          refreshBoosterButtons()       {
    const labels                            = {
      shake: 'Встряска',
      delete: 'Удалить',
      upgrade: 'Апгрейд',
      vacuum: 'Пылесос',
    };
    for (const bid of ['shake', 'delete', 'upgrade', 'vacuum']               ) {
      const btn = this.boosterBtns[bid];
      const ch = this.boosterCharges[bid];
      if (ch > 0) {
        btn.textContent = `${labels[bid]}\n(${ch})`;
        btn.classList.remove('btn-accent');
      } else {
        btn.textContent = `${labels[bid]}\n+1 ▶`;
        btn.classList.add('btn-accent');
      }
    }
  }

          refreshSwapButton()       {
    if (this.swapFreeCharges > 0) {
      this.swapBtn.textContent = `Поменять (${this.swapFreeCharges})`;
      this.swapBtn.classList.remove('btn-accent');
    } else {
      this.swapBtn.textContent = 'Поменять ▶';
      this.swapBtn.classList.add('btn-accent');
    }
  }

          showToast(message        )       {
    this.toastEl.textContent = message;
    this.toastEl.classList.remove('hidden');
    this.toastEl.style.opacity = '1';
    if (this.toastTimeout !== null) {
      window.clearTimeout(this.toastTimeout);
    }
    this.toastTimeout = window.setTimeout(() => {
      this.toastEl.style.opacity = '0';
      this.toastTimeout = window.setTimeout(() => {
        this.toastEl.classList.add('hidden');
      }, 360);
    }, 1700);
  }

          startFreshRound()       {
    this.isPaused = false;
    soundManager.setGamePaused(false);

    const extra = gameData.consumeExtraStartBoosters();
    const extraTotal = extra.shake + extra.delete + extra.upgrade;
    this.boosterCharges = {
      shake: 1 + extra.shake,
      delete: 1 + extra.delete,
      upgrade: 1 + extra.upgrade,
      vacuum: 0,
    };
    this.swapFreeCharges = 1;
    this.secondChanceUsed = false;
    this.doubleFishClaimed = false;
    this.lastRoundEarnedFish = 0;
    this.roundStartMs = performance.now();

    this.targetBanner.classList.add('hidden');
    this.pauseModal.classList.add('hidden');
    this.themesModal.classList.add('hidden');
    this.collectionModal.classList.add('hidden');
    this.shopModal.classList.add('hidden');
    this.gameoverModal.classList.add('hidden');

    this.refreshBoosterButtons();
    this.refreshSwapButton();
    this.board.startNewRound();

    if (extraTotal > 0) {
      this.showToast(`Стартовые плюшки активированы (+${extraTotal})!`);
    }
  }

          openMainMenu()       {
    soundManager.playClick();
    this.isPaused = false;
    soundManager.setGamePaused(false);
    this.board.cancelDrag();
    this.board.setTargetMode(0);
    this.board.isPlaying = false;
    this.board.isPausedInput = false;
    this.targetBanner.classList.add('hidden');
    this.pauseModal.classList.add('hidden');
    this.themesModal.classList.add('hidden');
    this.collectionModal.classList.add('hidden');
    this.shopModal.classList.add('hidden');
    this.gameoverModal.classList.add('hidden');
    this.refreshStartScreen();
    this.startModal.classList.remove('hidden');
  }

          onPausePressed()       {
    if (!this.startModal.classList.contains('hidden') || !this.gameoverModal.classList.contains('hidden') || this.isAdRunning) {
      return;
    }
    soundManager.playClick();
    this.setGamePaused(this.pauseModal.classList.contains('hidden'));
  }

          onMutePressed()       {
    soundManager.unlock();
    gameData.setMuted(!gameData.muted);
    if (!gameData.muted) soundManager.playClick();
  }

          onDailyBonusPressed()       {
    soundManager.unlock();
    const gained = gameData.claimDailyBonus();
    if (gained > 0) {
      soundManager.playPurrHappy();
      soundManager.playFanfare();
      this.refreshStartScreen();
      this.showToast(`Подарок дня: +${gained} рыбок! Мур-р!`);
    }
  }

          onSwapPressed()       {
    if (!this.board.isPlaying || this.board.isPausedInput || this.isAdRunning || this.isPaused) return;
    if (!this.board.hasActivePreview || this.board.targetMode !== 0) return;
    soundManager.playClick();

    if (this.swapFreeCharges > 0) {
      if (this.board.swapCurrentAndNext()) {
        this.swapFreeCharges--;
        this.refreshSwapButton();
      }
    } else {
      this.showVKAd(
        'reward',
        'Обмен котика...',
        () => {
          this.board.swapCurrentAndNext();
        },
        'Котики поменялись местами!'
      );
    }
  }

          onBoosterPressed(bid           )       {
    if (!this.board.isPlaying || this.board.isPausedInput || this.isAdRunning || this.isPaused) return;
    soundManager.playClick();

    const ch = this.boosterCharges[bid];
    if (ch <= 0) {
      const names                            = {
        shake: 'Встряска',
        delete: 'Удалить',
        upgrade: 'Апгрейд',
        vacuum: 'Пылесос',
      };
      const bname = names[bid];
      this.showVKAd(
        'reward',
        `Награда: +1 «${bname}»`,
        () => {
          this.boosterCharges[bid]++;
          this.refreshBoosterButtons();
        },
        `Получен бустер «${bname}» (+1)!`
      );
      return;
    }

    if (bid === 'shake') {
      if (this.board.triggerShake()) {
        this.boosterCharges.shake = ch - 1;
        this.refreshBoosterButtons();
      }
    } else if (bid === 'vacuum') {
      if (this.board.triggerVacuum()) {
        this.boosterCharges.vacuum = ch - 1;
        this.refreshBoosterButtons();
      }
    } else if (bid === 'delete') {
      if (this.board.getCatCount() === 0) return;
      this.board.setTargetMode(1);
      this.targetBannerText.textContent = 'Нажмите на котика, чтобы убрать его';
      this.targetBanner.classList.remove('hidden');
    } else if (bid === 'upgrade') {
      if (this.board.getCatCount(true) === 0) return;
      this.board.setTargetMode(2);
      this.targetBannerText.textContent = 'Нажмите на котика для апгрейда (+1)';
      this.targetBanner.classList.remove('hidden');
    }
  }

          openThemesModal()       {
    soundManager.playClick();
    this.board.cancelDrag();
    this.board.isPausedInput = true;
    this.rebuildThemesList();
    this.themesModal.classList.remove('hidden');
  }

          rebuildThemesList()       {
    this.themesFishEl.textContent = `Ваши рыбки: ${gameData.fish}`;
    this.themesListEl.innerHTML = '';

    for (const t of THEMES) {
      const row = el('div', 'card list-row');
      const swatch = el('div', 'theme-swatch');
      swatch.style.background = `linear-gradient(180deg, ${t.bgTop}, ${t.bgBottom})`;
      row.appendChild(swatch);

      const info = el('div', 'list-row-info');
      info.appendChild(el('div', 'list-row-title', t.name));
      info.appendChild(el('div', 'list-row-desc', t.description));
      row.appendChild(info);

      const btn = el('button', 'btn');
      btn.style.minWidth = '112px';
      const unlocked = gameData.isThemeUnlocked(t.id);
      const active = gameData.activeTheme === t.id;
      if (active) {
        btn.textContent = 'Выбрано';
        btn.disabled = true;
      } else if (unlocked) {
        btn.textContent = 'Выбрать';
        btn.classList.add('btn-accent');
      } else {
        btn.textContent = `Купить (${t.cost})`;
        btn.disabled = gameData.fish < t.cost;
        btn.classList.add('btn-accent');
      }
      btn.addEventListener('click', () => {
        soundManager.playClick();
        gameData.selectOrBuyTheme(t.id);
      });
      row.appendChild(btn);
      this.themesListEl.appendChild(row);
    }
  }

          openCollectionModal()       {
    soundManager.playClick();
    this.board.cancelDrag();
    this.board.isPausedInput = true;
    this.rebuildCollectionGrid();
    this.collectionModal.classList.remove('hidden');
  }

          rebuildCollectionGrid()       {
    this.collectionProgressEl.textContent = `Открыто ${gameData.discoveredLevels.length} / ${CAT_LEVELS.length}`;
    this.collectionGridEl.innerHTML = '';

    for (let lvl = 0; lvl < CAT_LEVELS.length; lvl++) {
      const info = CAT_LEVELS[lvl];
      const discovered = gameData.discoveredLevels.includes(lvl);
      const cell = el('div', 'card collection-cell');

      const c = document.createElement('canvas');
      renderPreviewCanvas(c, 44, 'cat', lvl, !discovered);
      if (discovered) {
        c.className = 'showcase-cat';
        c.addEventListener('pointerdown', () => {
          soundManager.unlock();
          soundManager.playMeow(lvl, 0.16, 90);
        });
      }
      cell.appendChild(c);

      cell.appendChild(el('div', 'collection-name', discovered ? `${lvl + 1}. ${info.name}` : `${lvl + 1}. ???`));
      const subText = discovered
        ? `+${info.points} очк.`
        : info.discoveryFish > 0
          ? `+${info.discoveryFish} рыбок`
          : 'Собери!';
      cell.appendChild(el('div', 'collection-sub', subText));
      this.collectionGridEl.appendChild(cell);
    }
  }

          openShopModal()       {
    soundManager.playClick();
    this.board.cancelDrag();
    this.board.isPausedInput = true;
    this.rebuildShopList();
    this.shopModal.classList.remove('hidden');
  }

          rebuildShopList()       {
    this.shopFishEl.textContent = `Ваши рыбки: ${gameData.fish}`;
    this.shopListEl.innerHTML = '';

    const items                                                       = [
      { id: 'shake', name: 'Встряска', desc: 'Встряхивает стакан и помогает слиянию' },
      { id: 'delete', name: 'Удалить', desc: 'Убирает любого мешающего котика' },
      { id: 'upgrade', name: 'Апгрейд', desc: 'Повышает уровень выбранного котика на +1' },
    ];

    for (const item of items) {
      const stocked = gameData.getExtraStartBooster(item.id);
      const atMax = stocked >= START_BOOSTER_MAX;
      const row = el('div', 'card list-row');

      const info = el('div', 'list-row-info');
      info.appendChild(el('div', 'list-row-title', `${item.name} (к старту: +${stocked})`));
      info.appendChild(el('div', 'list-row-desc', item.desc));
      row.appendChild(info);

      const buyBtn = el('button', 'btn');
      buyBtn.style.minWidth = '88px';
      if (atMax) {
        buyBtn.textContent = 'Макс.';
        buyBtn.disabled = true;
      } else {
        buyBtn.textContent = `${START_BOOSTER_COST} рыбок`;
        buyBtn.disabled = gameData.fish < START_BOOSTER_COST;
        buyBtn.classList.add('btn-accent');
      }
      buyBtn.addEventListener('click', () => {
        if (gameData.buyStartBooster(item.id)) {
          soundManager.playPurrHappy();
          this.showToast(`Куплено: +1 «${item.name}» к старту!`);
        }
      });
      row.appendChild(buyBtn);

      const adBtn = el('button', atMax ? 'btn' : 'btn btn-accent', '+1 ▶');
      adBtn.style.minWidth = '58px';
      adBtn.disabled = atMax;
      adBtn.addEventListener('click', () => {
        if (this.isAdRunning) return;
        soundManager.playClick();
        this.showVKAd(
          'reward',
          `Стартовая плюшка: +1 «${item.name}»`,
          () => {
            if (gameData.grantStartBooster(item.id)) {
              soundManager.playPurrHappy();
            }
          },
          `Получено: +1 «${item.name}» к старту!`
        );
      });
      row.appendChild(adBtn);

      this.shopListEl.appendChild(row);
    }

    // Free fish rewarded ad row
    const fishRow = el('div', 'card list-row');
    const finfo = el('div', 'list-row-info');
    finfo.appendChild(el('div', 'list-row-title', 'Бесплатные рыбки'));
    finfo.appendChild(el('div', 'list-row-desc', 'Пополни запас рыбок на темы и бустеры'));
    fishRow.appendChild(finfo);

    const fadBtn = el('button', 'btn btn-accent', '+20 рыбок ▶');
    fadBtn.style.minWidth = '118px';
    fadBtn.addEventListener('click', () => {
      if (this.isAdRunning) return;
      soundManager.playClick();
      this.showVKAd(
        'reward',
        'Награда: +20 рыбок',
        () => {
          gameData.addFish(20);
          soundManager.playPurrHappy();
        },
        'Начислено +20 рыбок!'
      );
    });
    fishRow.appendChild(fadBtn);
    this.shopListEl.appendChild(fishRow);
  }

          onGameOver(finalScore        , earnedFish        , isNewRecord         )       {
    this.targetBanner.classList.add('hidden');
    this.lastRoundEarnedFish = earnedFish;
    this.doubleFishClaimed = false;

    this.goScoreEl.textContent = `Счёт: ${finalScore}`;
    this.goBestEl.textContent = isNewRecord ? `Новый рекорд: ${gameData.highScore}!` : `Рекорд: ${gameData.highScore}`;
    this.goFishEl.textContent = `Заработано рыбок: +${earnedFish}`;

    this.goSecondChanceBtn.style.display = this.secondChanceUsed ? 'none' : '';
    this.goDoubleFishBtn.style.display = earnedFish > 0 ? '' : 'none';

    const now = performance.now();
    const elapsed = now - this.roundStartMs;
    if (elapsed >= INTERSTITIAL_MIN_ROUND_MS && now - this.lastInterstitialMs >= INTERSTITIAL_COOLDOWN_MS) {
      this.lastInterstitialMs = now;
      this.showVKAd('interstitial', 'Рекламная пауза...', () => {
        this.gameoverModal.classList.remove('hidden');
      });
    } else {
      this.gameoverModal.classList.remove('hidden');
    }
  }

          onSecondChancePressed()       {
    if (this.isAdRunning) return;
    soundManager.playClick();
    this.gameoverModal.classList.add('hidden');
    this.secondChanceUsed = true;
    this.showVKAd(
      'reward',
      'Второй шанс...',
      () => {
        this.board.applySecondChance();
      },
      'Убраны верхние 40% котиков!'
    );
  }

          onDoubleFishPressed()       {
    if (this.isAdRunning || this.doubleFishClaimed || this.lastRoundEarnedFish <= 0) return;
    soundManager.playClick();
    this.showVKAd(
      'reward',
      'Удвоение рыбок ×2...',
      () => {
        this.doubleFishClaimed = true;
        gameData.addFish(this.lastRoundEarnedFish);
        this.goFishEl.textContent = `Заработано рыбок: +${this.lastRoundEarnedFish * 2} (×2!)`;
        this.goDoubleFishBtn.style.display = 'none';
        soundManager.playFanfare();
      },
      `Начислено +${this.lastRoundEarnedFish} бонусных рыбок!`
    );
  }

          onRetryPressed()       {
    if (this.isAdRunning) return;
    soundManager.playClick();
    this.gameoverModal.classList.add('hidden');
    const now = performance.now();
    const elapsed = now - this.roundStartMs;
    if (elapsed >= INTERSTITIAL_MIN_ROUND_MS && now - this.lastInterstitialMs >= INTERSTITIAL_COOLDOWN_MS) {
      this.lastInterstitialMs = now;
      this.showVKAd('interstitial', 'Подготовка нового раунда...', () => {
        this.startFreshRound();
      });
    } else {
      this.startFreshRound();
    }
  }

          async showVKAd(
    format                           ,
    title        ,
    onComplete            ,
    toastMsg = ''
  )                {
    if (this.isAdRunning) return;
    this.isAdRunning = true;

    const wasPaused = this.isPaused;
    const wasInputPaused = this.board.isPausedInput;
    this.board.cancelDrag();
    this.board.isPausedInput = true;
    this.isPaused = true;
    soundManager.setSystemPause(true);

    let adSucceeded = true;
    let usedLocalFallback = false;

    const nativeResult = await showNativeVKAd(format);
    if (nativeResult.usedNative) {
      adSucceeded = nativeResult.ok;
    } else {
      usedLocalFallback = true;
      this.adTitleEl.textContent = title;
      this.adProgressFill.style.width = '0%';
      this.adModal.classList.remove('hidden');

      await new Promise      ((resolve) => {
        const start = performance.now();
        const tick = () => {
          const pct = clamp(((performance.now() - start) / SIMULATED_AD_DURATION_MS) * 100, 0, 100);
          this.adProgressFill.style.width = `${pct}%`;
          if (pct >= 100) {
            resolve();
          } else {
            requestAnimationFrame(tick);
          }
        };
        requestAnimationFrame(tick);
      });

      this.adModal.classList.add('hidden');
      adSucceeded = true;
    }

    soundManager.setSystemPause(false);
    this.isPaused = wasPaused;
    this.board.isPausedInput = wasInputPaused;
    this.isAdRunning = false;

    if (adSucceeded) {
      onComplete();
      if (usedLocalFallback && format === 'reward') {
        const msg = toastMsg || 'Награда получена!';
        this.showToast(`${msg} (тест)`);
      } else if (toastMsg) {
        this.showToast(toastMsg);
      }
    }
  }

          loop(now        )       {
    const dt = clamp((now - this.lastFrameTime) / 1000, 0, 0.05);
    this.lastFrameTime = now;

    soundManager.update(dt);

    if (!this.isPaused) {
      this.backdrop.update(dt);
      this.board.update(dt);
    }

    // Draw frame
    this.backdrop.draw(this.ctx, this.vpW, this.vpH);
    this.board.draw(this.ctx, this.boardTransform);

    requestAnimationFrame((t) => this.loop(t));
  }
}

window.addEventListener('DOMContentLoaded', () => {
  new KotoBashnyaApp();
});

})();
