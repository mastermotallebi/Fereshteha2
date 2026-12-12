export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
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
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'fereshteha',
  persianName: 'سیسمونی فرشته‌ها',
  latinName: 'Fereshteha',
  domainTitle: 'سیسمونی ایرانی و خارجی، لوازم نوزاد و سرویس چوب',
  slogan: 'زیبایی، آرامش و کیفیت در اتاق فرشته کوچک شما',
  description:
    'پیش‌نمایش فروشگاه اینترنتی سیسمونی فرشته‌ها؛ تولید مستقیم انواع سرویس چوب نوزاد و نوجوان در کنار عرضه متنوع لوازم سیسمونی ایرانی و خارجی در حوزه‌های خواب، تغذیه، گردش و مراقبت کودک.',
  previewNotice: 'این نسخه پیش‌نمایش طراحی است؛ مشخصات، قیمت‌ها و موجودی‌ها نمایشی هستند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/358794424_821160212713720_3698405815205287065_n_3c9c51ca.jpg`,
  palette: {
    primary: '#e11d2e',
    primaryHover: '#be1222',
    primarySoft: 'rgba(225, 29, 46, 0.1)',
    secondary: '#15803d',
    background: '#fcfbfa',
    surface: '#ffffff',
    surfaceAlt: '#f6f3f2',
    text: '#141416',
    muted: '#666366',
    border: '#e7e4e4',
    dark: '#141416',
    darkElevated: '#222226',
  },
  searchKeywords: [
    'سرویس چوب نوزاد',
    'تخت و کمد نوجوان',
    'سرویس خواب نوزاد',
    'کالسکه تاشو',
    'شیشه‌شیر ضدنفخ',
    'وان حمام کودک',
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
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
