import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'crib'
  | 'teen'
  | 'cloud'
  | 'stroller'
  | 'feeding'
  | 'bath'
  | 'bag'
  | 'monitor';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-wood-crib',
    title: 'سرویس چوب',
    icon: 'crib',
    badge: 'تولیدی',
    slides: [
      {
        id: 'st-1-1',
        headline: 'تولید مستقیم تخت دو منظوره نوزاد و نوجوان',
        caption: 'تخت آوینا با چوب راش طبیعی، رنگ پایه آب بدون بو و کشوهای آرام‌بند متناسب با رشد کودک.',
        accentLabel: 'سرویس چوب فرشته‌ها',
        targetProductId: 'fereshteha-wood-crib-set',
        gradientClass: 'from-[#141416] via-[#4a141b] to-[#141416]',
      },
      {
        id: 'st-1-2',
        headline: 'هماهنگی کامل با دراور و کمد اتاق',
        caption: 'انتخاب ترکیب رنگی سفید صدفی، کرم شیری یا گردویی و مشاهده قیمت هر ست در صفحه محصول.',
        accentLabel: 'انتخاب تنوع',
        targetProductId: 'fereshteha-wood-crib-set',
        gradientClass: 'from-[#141416] via-[#6e121d] to-[#141416]',
      },
    ],
  },
  {
    id: 'story-teen-room',
    title: 'اتاق نوجوان',
    icon: 'teen',
    slides: [
      {
        id: 'st-2-1',
        headline: 'ست تخت ۹۰×۲۰۰ و کمد جادار نوجوان',
        caption: 'مدل باران با طراحی ساده و ماندگار، مناسب اتاق کودکان و نوجوانان.',
        accentLabel: 'سرویس چوب نوجوان',
        targetProductId: 'fereshteha-teen-bedroom',
        gradientClass: 'from-[#141416] via-[#262326] to-[#141416]',
      },
    ],
  },
  {
    id: 'story-bedding',
    title: 'سرویس خواب',
    icon: 'cloud',
    badge: 'محبوب',
    slides: [
      {
        id: 'st-3-1',
        headline: 'سرویس ۶ تکه کتان نخ لطیف',
        caption: 'پارچه تنفس‌پذیر و ضدحساسیت همراه با گارد محافظ، لحاف و بالش ابر.',
        accentLabel: 'خواب آرام نوزاد',
        targetProductId: 'fereshteha-bedding-6pc',
        gradientClass: 'from-[#141416] via-[#5c1620] to-[#141416]',
      },
    ],
  },
  {
    id: 'story-stroller',
    title: 'کالسکه و سفر',
    icon: 'stroller',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-4-1',
        headline: 'کالسکه مسافرتی تاشو با سایه‌بان کامل',
        caption: 'وزن سبک ۷.۴ کیلوگرم، تنظیم پشتی تا خواب کامل و جمع‌شدن آسان در خودرو.',
        accentLabel: 'گردش و پیاده‌روی',
        targetProductId: 'fereshteha-stroller-urban',
        gradientClass: 'from-[#141416] via-[#3a1a1d] to-[#141416]',
      },
    ],
  },
  {
    id: 'story-feeding',
    title: 'تغذیه کودک',
    icon: 'feeding',
    slides: [
      {
        id: 'st-5-1',
        headline: 'شیشه‌شیر ضدنفخ PPSU و استریلایزر',
        caption: 'طراحی فاقد BPA با سوپاپ کاهش نفخ و بدنه مقاوم در برابر حرارت.',
        accentLabel: 'تغذیه ایمن',
        targetProductId: 'fereshteha-feeding-ppsu',
        gradientClass: 'from-[#141416] via-[#45171d] to-[#141416]',
      },
    ],
  },
  {
    id: 'story-bath',
    title: 'حمام و بهداشت',
    icon: 'bath',
    slides: [
      {
        id: 'st-6-1',
        headline: 'وان تاشو دماسنج‌دار کم‌جا',
        caption: 'کنترل دمای آب پیش از شست‌وشو همراه با ست حوله کلاه‌دار و شوینده ملایم.',
        accentLabel: 'مراقبت روزانه',
        targetProductId: 'fereshteha-bath-kit',
        gradientClass: 'from-[#141416] via-[#272326] to-[#141416]',
      },
    ],
  },
  {
    id: 'story-bag',
    title: 'ساک لوازم',
    icon: 'bag',
    slides: [
      {
        id: 'st-7-1',
        headline: 'کوله مادر ضدآب همراه تشک تعویض',
        caption: 'جیب عایق حرارتی شیشه‌شیر و فضای تفکیک‌شده برای نظم وسایل نوزاد بیرون از منزل.',
        accentLabel: 'همراه والدین',
        targetProductId: 'fereshteha-diaper-backpack',
        gradientClass: 'from-[#141416] via-[#341c1f] to-[#141416]',
      },
    ],
  },
  {
    id: 'story-monitor',
    title: 'پیجر اتاق',
    icon: 'monitor',
    slides: [
      {
        id: 'st-8-1',
        headline: 'مانیتور تصویری و چراغ‌خواب اتاق نوزاد',
        caption: 'دید در شب ملایم، نمایش دمای اتاق و ارتباط دوطرفه برای آرامش بیشتر والدین.',
        accentLabel: 'مراقبت هوشمند',
        targetProductId: 'fereshteha-baby-monitor',
        gradientClass: 'from-[#141416] via-[#54151e] to-[#141416]',
      },
    ],
  },
];
