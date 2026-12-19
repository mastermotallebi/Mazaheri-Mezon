export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  turquoiseBright: string;
  secondary: string;
  gold: string;
  goldLight: string;
  accentWarm: string;
  accentWarmHover: string;
  accentWarmSoft: string;
  emerald: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  location: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

const MAZAHERI_LOGO_PATH = `${import.meta.env.BASE_URL}assets/aistudio/587284322_18086845037068626_5706998490753666929_n_ccb1de56.jpg`;

export const BRAND: BrandConfig = {
  id: 'mazaheri-mezon',
  persianName: 'مزون مظاهری',
  latinName: 'Mazaheri Mezon',
  location: 'اصفهان',
  domainTitle: 'پوشاک زنانه، جکت، شومیز، بامبر و شلوار',
  slogan: 'ظرافت مدرن در انتخاب استایل شخصی تو',
  description:
    'پیش‌نمایش فروشگاه اینترنتی مزون مظاهری (اصفهان)؛ ارائه‌دهنده انواع پوشاک زنانه شامل جکت، شومیز، بامبر و شلوار با تمرکز بر مدل‌های خاص، استایل‌های مدرن، کژوال و نیمه‌رسمی و قابلیت ترکیب هماهنگ لباس‌ها.',
  previewNotice:
    'پیش‌نمایش طراحی؛ مدل‌ها، قیمت‌ها، مشخصات و موجودی نمایشی هستند و اطلاعات تأییدشده نهایی نیستند.',
  logoUrl: MAZAHERI_LOGO_PATH,
  palette: {
    primary: '#147075',
    primaryHover: '#0e575b',
    primarySoft: 'rgba(20, 112, 117, 0.11)',
    turquoiseBright: '#1d8a8e',
    secondary: '#9e7b2d',
    gold: '#c9a858',
    goldLight: '#e0c57e',
    accentWarm: '#a63a24',
    accentWarmHover: '#8a2e1b',
    accentWarmSoft: 'rgba(166, 58, 36, 0.1)',
    emerald: '#236b40',
    background: '#f4f1e8',
    surface: '#ffffff',
    surfaceAlt: '#eae5d8',
    text: '#13263c',
    muted: '#525b63',
    border: '#dfd7c4',
    dark: '#0f2d52',
    darkElevated: '#173e6e',
  },
  searchKeywords: [
    'شومیز پلیسه',
    'جکت کوتاه کلاسیک',
    'بامبر ساتن',
    'شلوار وایدلگ',
    'ست نیمه‌رسمی',
    'شومیز فیروزه',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-turquoise-bright', palette.turquoiseBright);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-gold', palette.gold);
  root.style.setProperty('--brand-gold-light', palette.goldLight);
  root.style.setProperty('--brand-accent-warm', palette.accentWarm);
  root.style.setProperty('--brand-accent-warm-hover', palette.accentWarmHover);
  root.style.setProperty('--brand-accent-warm-soft', palette.accentWarmSoft);
  root.style.setProperty('--brand-emerald', palette.emerald);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
