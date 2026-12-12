import type { CategoryId } from './categories';

import heroNurseryWoodImg from '../assets/images/hero_nursery_wood.svg';
import heroStrollerTravelImg from '../assets/images/hero_stroller_travel.svg';
import heroFeedingCareImg from '../assets/images/hero_feeding_care.svg';
import woodCribImg from '../assets/images/product_wood_crib.svg';
import teenWoodSetImg from '../assets/images/product_teen_wood_set.svg';
import beddingSetImg from '../assets/images/product_bedding_set.svg';
import strollerProImg from '../assets/images/product_stroller_pro.svg';
import feedingKitImg from '../assets/images/product_feeding_kit.svg';
import bathCareImg from '../assets/images/product_bath_care.svg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-wood-crib',
    eyebrow: 'تولید مستقیم سیسمونی فرشته‌ها',
    title: 'سرویس چوب نوزاد و نوجوان',
    subtitle: 'طراحی ایمن و دلنشین با چوب طبیعی، رنگ بدون بو و یراق آرام‌بند برای آرامش اتاق فرشته شما',
    ctaLabel: 'مشاهده سرویس چوب',
    targetProductId: 'fereshteha-wood-crib-set',
    image: heroNurseryWoodImg,
    gradientBg: 'from-[#141416] via-[#24181a] to-[#59151c]',
  },
  {
    id: 'slide-travel',
    eyebrow: 'سیسمونی کامل ایرانی و خارجی',
    title: 'گردش، کالسکه و صندلی ایمن',
    subtitle: 'کالسکه‌های سبک تاشو، صندلی خودرو ایزوفیکس و ساک لوازم کاربردی برای هر مسیر خانوادگی',
    ctaLabel: 'مشاهده لوازم گردش',
    targetCategory: 'stroller-travel',
    image: heroStrollerTravelImg,
    gradientBg: 'from-[#141416] via-[#1f1d1f] to-[#3f161b]',
  },
  {
    id: 'slide-feeding-care',
    eyebrow: 'انتخابی مطمئن برای والدین',
    title: 'ملزومات خواب، تغذیه و بهداشت',
    subtitle: 'از منسوجات کتان ضدحساسیت تا شیشه‌شیر ضدنفخ و لوازم حمام نوزاد در یک مجموعه یکپارچه',
    ctaLabel: 'مشاهده لوازم تغذیه',
    targetCategory: 'feeding',
    image: heroFeedingCareImg,
    gradientBg: 'from-[#141416] via-[#261618] to-[#7a1622]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-wood',
    tag: 'تولید مستقیم کارگاهی',
    title: 'سرویس چوب نوزاد و نوجوان',
    subtitle: 'تخت دو منظوره، کمد و دراور',
    categoryId: 'wood-furniture',
    image: woodCribImg,
    surfaceGradient: 'from-[#141416] via-[#271b1c] to-[#4c191f]',
  },
  {
    id: 'quad-sleep',
    tag: 'آرامش خواب نوزاد',
    title: 'سرویس خواب و تشکچه',
    subtitle: 'کتان تنفس‌پذیر و ضدحساسیت',
    categoryId: 'sleep-bedding',
    image: beddingSetImg,
    surfaceGradient: 'from-[#181617] via-[#34161b] to-[#7a1420]',
  },
  {
    id: 'quad-travel',
    tag: 'همراه پیاده‌روی و سفر',
    title: 'کالسکه و صندلی خودرو',
    subtitle: 'سبک، تاشو و استاندارد',
    categoryId: 'stroller-travel',
    image: strollerProImg,
    surfaceGradient: 'from-[#141416] via-[#232225] to-[#3d2528]',
  },
  {
    id: 'quad-feeding',
    tag: 'تغذیه و بهداشت روزانه',
    title: 'شیشه‌شیر، صندلی غذا و حمام',
    subtitle: 'متریال فاقد BPA و کاربردی',
    categoryId: 'feeding',
    image: feedingKitImg,
    surfaceGradient: 'from-[#171415] via-[#2b171a] to-[#5e1720]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'c-wood', name: 'تولید مستقیم چوب', subtitle: 'تخت نوزاد و نوجوان سفارشی' },
  { id: 'c-cotton', name: 'منسوجات کتان', subtitle: 'سرویس خواب نرم و ضدحساسیت' },
  { id: 'c-travel', name: 'سیستم گردش و سفر', subtitle: 'کالسکه، کریر و ساک نوزاد' },
  { id: 'c-feeding', name: 'تغذیه و شیردهی', subtitle: 'شیشه‌شیر PPSU و صندلی غذا' },
  { id: 'c-bath', name: 'حمام و بهداشت', subtitle: 'وان دماسنج‌دار و ست مراقبت' },
  { id: 'c-safety', name: 'ایمنی اتاق کودک', subtitle: 'مانیتور، گارد تخت و رنگ پایه آب' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'c-iranian', name: 'تولیدات منتخب ایرانی', subtitle: 'کیفیت دوخت و چوب ماندگار' },
  { id: 'c-imported', name: 'ملزومات منتخب خارجی', subtitle: 'ابزارهای کاربردی مراقبت نوزاد' },
  { id: 'c-teen', name: 'اتاق خواب نوجوان', subtitle: 'تخت یک‌نفره، کمد و پاتختی' },
  { id: 'c-newborn', name: 'پکیج کامل سیسمونی', subtitle: 'چیدمان هماهنگ برای ماه آخر' },
  { id: 'c-ergonomic', name: 'طراحی ارگونومیک', subtitle: 'راحتی نوزاد و آسایش والدین' },
  { id: 'c-decor', name: 'چیدمان و نظم‌دهی', subtitle: 'دراور تعویض و اکسسوری اتاق' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-teen-wood',
    title: 'تولید مستقیم سرویس چوب نوزاد و نوجوان',
    subtitle: 'امکان هماهنگی رنگ و ابعاد تخت، کمد و دراور با فضای اتاق فرزندتان',
    categoryId: 'wood-furniture',
    image: teenWoodSetImg,
  },
  {
    id: 'spot-hygiene',
    title: 'بهداشت، حمام و مراقبت روزانه نوزاد',
    subtitle: 'وان تاشو دماسنج‌دار، حوله کلاه‌دار و پیجر هوشمند اتاق کودک',
    categoryId: 'hygiene-care',
    image: bathCareImg,
  },
];
