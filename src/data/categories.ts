export type CategoryId =
  | 'all'
  | 'wood-furniture'
  | 'sleep-bedding'
  | 'stroller-travel'
  | 'feeding'
  | 'hygiene-care';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام اقلام منتخب سیسمونی و سرویس چوب در پیش‌نمایش سیسمونی فرشته‌ها',
  },
  {
    id: 'wood-furniture',
    title: 'سرویس چوب نوزاد و نوجوان',
    shortTitle: 'سرویس چوب',
    description: 'تولید مستقیم تخت نوزاد و نوجوان، کمد، ویترین و دراور تعویض',
  },
  {
    id: 'sleep-bedding',
    title: 'خواب و منسوجات نوزاد',
    shortTitle: 'تجهیزات خواب',
    description: 'سرویس خواب کتان، تشک ضدحساسیت، تشکچه گارددار و قنداق',
  },
  {
    id: 'stroller-travel',
    title: 'کالسکه، صندلی خودرو و گردش',
    shortTitle: 'کالسکه و سفر',
    description: 'کالسکه‌های تاشو، صندلی خودرو کودک و ساک لوازم نوزاد',
  },
  {
    id: 'feeding',
    title: 'تغذیه و شیردهی',
    shortTitle: 'تغذیه',
    description: 'ست شیشه‌شیر ضدنفخ، استریلایزر بخار و صندلی غذای چوبی',
  },
  {
    id: 'hygiene-care',
    title: 'بهداشت، حمام و مراقبت',
    shortTitle: 'بهداشت و حمام',
    description: 'وان حمام دماسنج‌دار، ست مراقبت نوزاد و پیجر اتاق کودک',
  },
];
