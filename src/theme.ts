// Studio colour themes (Milionario Pro). Gold is the default and the only one without Pro.
export type ThemeId = 'gold' | 'emerald' | 'ruby' | 'sapphire';

const THEME_KEY = 'milionario_theme';

const THEMES: Record<ThemeId, Record<string, string>> = {
  gold: {
    '--gold-primary': '#f59e0b',
    '--gold-light': '#fbbf24',
    '--gold-gradient': 'linear-gradient(135deg, #fcd34d 0%, #f59e0b 50%, #b45309 100%)',
    '--bg-studio-glow': '#0d2159',
    '--card-border': 'rgba(245, 158, 11, 0.3)',
    '--card-border-glow': 'rgba(245, 158, 11, 0.8)',
  },
  emerald: {
    '--gold-primary': '#10b981',
    '--gold-light': '#6ee7b7',
    '--gold-gradient': 'linear-gradient(135deg, #a7f3d0 0%, #10b981 50%, #047857 100%)',
    '--bg-studio-glow': '#053b33',
    '--card-border': 'rgba(16, 185, 129, 0.3)',
    '--card-border-glow': 'rgba(16, 185, 129, 0.8)',
  },
  ruby: {
    '--gold-primary': '#e11d48',
    '--gold-light': '#fda4af',
    '--gold-gradient': 'linear-gradient(135deg, #fecdd3 0%, #e11d48 50%, #9f1239 100%)',
    '--bg-studio-glow': '#4a0a1f',
    '--card-border': 'rgba(225, 29, 72, 0.3)',
    '--card-border-glow': 'rgba(225, 29, 72, 0.8)',
  },
  sapphire: {
    '--gold-primary': '#3b82f6',
    '--gold-light': '#93c5fd',
    '--gold-gradient': 'linear-gradient(135deg, #bfdbfe 0%, #3b82f6 50%, #1d4ed8 100%)',
    '--bg-studio-glow': '#0b2a6b',
    '--card-border': 'rgba(59, 130, 246, 0.3)',
    '--card-border-glow': 'rgba(59, 130, 246, 0.8)',
  },
};

export const THEME_IDS = Object.keys(THEMES) as ThemeId[];
export const themeSwatch = (id: ThemeId) => THEMES[id]['--gold-gradient'];

export function savedTheme(): ThemeId {
  try {
    const id = localStorage.getItem(THEME_KEY) as ThemeId | null;
    return id && id in THEMES ? id : 'gold';
  } catch {
    return 'gold';
  }
}

/** Applies a theme; without Pro the default gold theme is always used. */
export function applyTheme(id: ThemeId, isPro: boolean) {
  const theme = THEMES[isPro ? id : 'gold'];
  for (const [name, value] of Object.entries(theme)) document.documentElement.style.setProperty(name, value);
}

export function saveTheme(id: ThemeId) {
  try {
    localStorage.setItem(THEME_KEY, id);
  } catch {
    // storage unavailable
  }
}
