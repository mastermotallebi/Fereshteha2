import type { CategoryId } from './categories';

import woodCribImg from '../assets/images/product_wood_crib.svg';
import teenWoodSetImg from '../assets/images/product_teen_wood_set.svg';
import dresserWoodImg from '../assets/images/product_dresser_wood.svg';
import beddingSetImg from '../assets/images/product_bedding_set.svg';
import babyNestImg from '../assets/images/product_baby_nest.svg';
import strollerProImg from '../assets/images/product_stroller_pro.svg';
import carSeatImg from '../assets/images/product_car_seat.svg';
import diaperBagImg from '../assets/images/product_diaper_bag.svg';
import feedingKitImg from '../assets/images/product_feeding_kit.svg';
import highChairImg from '../assets/images/product_high_chair.svg';
import bathCareImg from '../assets/images/product_bath_care.svg';
import monitorCareImg from '../assets/images/product_monitor_care.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'fereshteha-wood-crib-set',
    title: 'سرویس چوب نوزاد-نوجوان مدل آوینا (تولید مستقیم فرشته‌ها)',
    englishModel: 'Fereshteha Avina Convertible Crib',
    brandName: 'سیسمونی فرشته‌ها · تولید مستقیم',
    categoryId: 'wood-furniture',
    categoryLabel: 'سرویس چوب نوزاد و نوجوان',
    image: woodCribImg,
    gallery: [woodCribImg, dresserWoodImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'تولید مستقیم',
    bestSellerRank: 1,
    shortDescription:
      'تخت دو منظوره نوزاد و نوجوان با چوب راش و رنگ پایه آب بدون بو، همراه با کشوهای ریلی آرام‌بند.',
    fullDescription:
      'سرویس خواب آوینا با طراحی کاربردی برای رشد کودک از بدو تولد تا سنین نوجوانی تولید می‌شود. لبه‌های گردشده نرده‌ها، فاصله استاندارد میله‌ها و یراق‌آلات آرام‌بند (مکث‌دار) آرامش و ایمنی فضای اتاق را تأمین می‌کند. (مشخصات و قیمت‌های درج‌شده نمونه پیش‌نمایش هستند.)',
    variants: [
      {
        id: 'avina-white-beech',
        label: 'سفید صدفی و چوب راش · تخت دو منظوره ۷۰×۱۳۰',
        colorName: 'سفید صدفی و راش',
        colorHex: '#d6b48e',
        optionGroupLabel: 'ترکیب و ابعاد ست',
        optionValue: 'تخت دو منظوره (۷۰×۱۳۰) + کشوهای زیرین',
        price: 24800000,
        originalPrice: 27200000,
        stock: 6,
        image: woodCribImg,
      },
      {
        id: 'avina-cream-beech',
        label: 'کرم شیری و چوب راش · ست کامل تخت و دراور',
        colorName: 'کرم شیری و راش',
        colorHex: '#e7d7c1',
        optionGroupLabel: 'ترکیب و ابعاد ست',
        optionValue: 'ست تخت دو منظوره + دراور ۴ کشو',
        price: 38900000,
        originalPrice: 41800000,
        stock: 4,
        image: woodCribImg,
      },
      {
        id: 'avina-walnut-ivory',
        label: 'گردویی روشن و عاجی · ست کامل تخت، دراور و کمد',
        colorName: 'گردویی و عاجی',
        colorHex: '#8b5e3c',
        optionGroupLabel: 'ترکیب و ابعاد ست',
        optionValue: 'ست کامل سه‌تکه (تخت، دراور و کمد)',
        price: 54500000,
        stock: 0,
        image: woodCribImg,
      },
    ],
    specs: [
      { label: 'جنس بدنه و پایه‌ها', value: 'ام‌دی‌اف واناچای + چوب راش طبیعی در پایه‌ها و نرده‌ها' },
      { label: 'نوع پوشش رنگ', value: 'رنگ پلی‌اورتان و پایه آب غیرسمی مناسب اتاق کودک' },
      { label: 'ابعاد تخت در حالت نوزادی', value: '۷۰ × ۱۳۰ سانتی‌متر با قابلیت تنظیم ارتفاع کفی' },
      { label: 'قابلیت تبدیل', value: 'تبدیل به تخت کودک و نوجوان با باز کردن گارد کناری' },
      { label: 'نوع یراق‌آلات', value: 'ریل‌های ساچمه‌ای سه‌تیکه آرام‌بند' },
    ],
    faqs: [
      {
        question: 'آیا امکان انتخاب رنگ چوب و دستگیره متناسب با دکور اتاق وجود دارد؟',
        answer: 'در تولید مستقیم سرویس چوب فرشته‌ها، امکان انتخاب از میان ترکیب‌های رنگی سفید، کرم و چوب طبیعی به‌صورت سفارشی در نظر گرفته شده است (نمونه نمایشی).',
      },
      {
        question: 'چرا تخت‌های دو منظوره برای سیسمونی محبوب‌ترند؟',
        answer: 'این تخت‌ها در ماه‌های اول به‌عنوان تخت گارددار نوزاد استفاده می‌شوند و با برداشتن نرده و کشوی کناری به تخت کودک و نوجوان تبدیل می‌شوند.',
      },
    ],
  },
  {
    id: 'fereshteha-teen-bedroom',
    title: 'ست تخت و کمد نوجوان مدل باران (تمام چوب و MDF)',
    englishModel: 'Fereshteha Baran Teen Suite',
    brandName: 'سیسمونی فرشته‌ها · تولید مستقیم',
    categoryId: 'wood-furniture',
    categoryLabel: 'سرویس چوب نوزاد و نوجوان',
    image: teenWoodSetImg,
    gallery: [teenWoodSetImg, dresserWoodImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'سرویس خواب نوجوان با کمد دو درب جادار، کشوهای زیر تخت و طراحی مدرن متناسب با اتاق کودک و نوجوان.',
    fullDescription:
      'ست اتاق نوجوان باران با خطوط ساده، فضای ذخیره‌سازی کاربردی زیر تخت و کمد طبقه‌بندی‌شده طراحی شده است تا نیازهای کودکان و نوجوانان را با دوام بالا و ظاهر دلنشین پوشش دهد. (اطلاعات و قیمت‌ها نمونه نمایشی هستند.)',
    variants: [
      {
        id: 'baran-oak-white',
        label: 'سفید مات و بلوط عسلی · تخت ۹۰×۲۰۰ + کمد دو درب',
        colorName: 'سفید و بلوط عسلی',
        colorHex: '#c4956a',
        optionGroupLabel: 'ترکیب سرویس',
        optionValue: 'تخت یک‌نفره ۹۰×۲۰۰ + کمد دو درب',
        price: 36400000,
        originalPrice: 39200000,
        stock: 5,
        image: teenWoodSetImg,
      },
      {
        id: 'baran-sage-oak',
        label: 'سبز مریم‌گلی و بلوط · تخت ۹۰×۲۰۰ + کمد و کتابخانه',
        colorName: 'سبز مریم‌گلی و بلوط',
        colorHex: '#7e9b8e',
        optionGroupLabel: 'ترکیب سرویس',
        optionValue: 'تخت ۹۰×۲۰۰ + کمد دو درب + پاتختی',
        price: 42900000,
        stock: 3,
        image: teenWoodSetImg,
      },
    ],
    specs: [
      { label: 'ابعاد تشک‌خور تخت', value: '۹۰ × ۲۰۰ سانتی‌متر استاندارد نوجوان' },
      { label: 'ابعاد کمد دو درب', value: 'عرض ۹۰ × عمق ۵۵ × ارتفاع ۱۹۵ سانتی‌متر' },
      { label: 'متریال ساخت', value: 'بدنه روکش ضدخش و پایه‌های چوب طبیعی' },
      { label: 'امکانات کمد', value: 'رگال لباس دو طبقه به همراه دو کشوی عمیق پایینی' },
    ],
    faqs: [
      {
        question: 'این سرویس برای چه رده سنی مناسب است؟',
        answer: 'طراحی و ابعاد استاندارد ۹۰×۲۰۰ سانتی‌متر باعث می‌شود از سن ۶ سالگی تا پایان نوجوانی کاملاً قابل استفاده باشد.',
      },
    ],
  },
  {
    id: 'fereshteha-wood-dresser',
    title: 'دراور ۴ کشو و میز تعویض نوزاد مدل رز چوب راش',
    englishModel: 'Fereshteha Rose Changing Dresser',
    brandName: 'سیسمونی فرشته‌ها · تولید مستقیم',
    categoryId: 'wood-furniture',
    categoryLabel: 'سرویس چوب نوزاد و نوجوان',
    image: dresserWoodImg,
    gallery: [dresserWoodImg, woodCribImg],
    hasVariants: false,
    bestSellerRank: 7,
    shortDescription:
      'دراور چهار کشوی عمیق با تشکچه تعویض جداشونده و دستگیره‌های خراطی‌شده ایمن.',
    fullDescription:
      'دراور رز با ارتفاع ارگونومیک برای تعویض راحت نوزاد و فضای جادار جهت دسته‌بندی لباس، پوشک و لوازم بهداشتی طراحی شده است. پس از دوران نوزادی با برداشتن صفحه رویی، به‌عنوان دراور اتاق کودک استفاده می‌شود.',
    variants: [
      {
        id: 'rose-dresser-std',
        label: 'سفید و راش طبیعی · ۴ کشو همراه تشک تعویض',
        colorName: 'سفید و راش',
        colorHex: '#d9b18a',
        optionGroupLabel: 'مدل و ابعاد',
        optionValue: 'عرض ۹۰ × عمق ۵۰ × ارتفاع ۹۲ سانتی‌متر',
        price: 16200000,
        originalPrice: 17900000,
        stock: 7,
        image: dresserWoodImg,
      },
    ],
    specs: [
      { label: 'تعداد کشو', value: '۴ کشوی عمیق با ریل آرام‌بند' },
      { label: 'سطح رویی', value: 'قابلیت نصب و جداسازی تشک تعویض استاندارد' },
      { label: 'جنس پایه‌ها', value: 'چوب راش با طراحی زاویه‌دار پایدار' },
    ],
    faqs: [
      {
        question: 'آیا با سرویس تخت آوینا هم‌خوانی دارد؟',
        answer: 'بله، از نظر طیف رنگ سفید و چوب راش کاملاً با تخت آوینا هماهنگ است.',
      },
    ],
  },
  {
    id: 'fereshteha-bedding-6pc',
    title: 'سرویس خواب ۶ تکه نوزاد کتان ارگانیک طرح ابر',
    englishModel: 'Fereshteha Cloud Muslin Bedding 6-Piece',
    brandName: 'تولیدات منتخب ایرانی',
    categoryId: 'sleep-bedding',
    categoryLabel: 'خواب و منسوجات نوزاد',
    image: beddingSetImg,
    gallery: [beddingSetImg, babyNestImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 3,
    shortDescription:
      'سرویس روتختی ۶ تکه از پارچه کتان نخ تنفس‌پذیر شامل لحاف، ملحفه کش‌دار، گارد دور تخت و بالش.',
    fullDescription:
      'پارچه کتان نخ بدون الیاف پلاستیکی این سرویس خواب از تعریق نوزاد جلوگیری کرده و لطافت خود را پس از شست‌وشوی مکرر حفظ می‌کند. الیاف ضدحساسیت داخل لحاف و گاردها وزن سبک و ایمنی مناسبی برای خواب نوزاد دارند.',
    variants: [
      {
        id: 'bed-rose',
        label: 'گلبهی پودری · مناسب تخت ۷۰×۱۳۰',
        colorName: 'گلبهی پودری',
        colorHex: '#e5a9b4',
        optionGroupLabel: 'سایز و رنگ',
        optionValue: '۶ تکه · استاندارد تخت ۷۰×۱۳۰',
        price: 3850000,
        originalPrice: 4350000,
        stock: 14,
        image: beddingSetImg,
      },
      {
        id: 'bed-sage',
        label: 'سبز مریم‌گلی · مناسب تخت ۷۰×۱۳۰',
        colorName: 'سبز مریم‌گلی',
        colorHex: '#9bb8ad',
        optionGroupLabel: 'سایز و رنگ',
        optionValue: '۶ تکه · استاندارد تخت ۷۰×۱۳۰',
        price: 3850000,
        stock: 10,
        image: beddingSetImg,
      },
      {
        id: 'bed-cream',
        label: 'کرم شیری خنثی · مناسب تخت ۷۰×۱۳۰',
        colorName: 'کرم شیری',
        colorHex: '#e9dfd3',
        optionGroupLabel: 'سایز و رنگ',
        optionValue: '۶ تکه · استاندارد تخت ۷۰×۱۳۰',
        price: 3750000,
        stock: 9,
        image: beddingSetImg,
      },
    ],
    specs: [
      { label: 'جنس رویه پارچه', value: '۱۰۰٪ کتان نخ لطیف و تنفس‌پذیر' },
      { label: 'اقلام داخل بسته', value: 'لحاف، ملحفه کش‌دوزی‌شده، ۲ گارد کناری، بالش ابر و کوسن' },
      { label: 'شست‌وشو', value: 'قابل شست‌وشو با دست یا دور ملایم ماشین در دمای ۳۰ درجه' },
    ],
    faqs: [
      {
        question: 'آیا برای نوزادان با پوست حساس مناسب است؟',
        answer: 'بله، الیاف کتان طبیعی و رنگ‌بندی ملایم بدون مواد حساسیت‌زا برای پوست لطیف نوزاد مناسب است.',
      },
    ],
  },
  {
    id: 'fereshteha-baby-nest',
    title: 'تشکچه گارددار و آغوشی نوزاد مدل آرامش همراه کیف حمل',
    englishModel: 'Fereshteha Organic Baby Lounger Nest',
    brandName: 'مجموعه سیسمونی فرشته‌ها',
    categoryId: 'sleep-bedding',
    categoryLabel: 'خواب و منسوجات نوزاد',
    image: babyNestImg,
    gallery: [babyNestImg, beddingSetImg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'تشکچه دورو با لبه محافظ نرم و بند تنظیم اندازه، مناسب خواب روزانه نوزاد کنار والدین و سفر.',
    fullDescription:
      'تشکچه گارددار با ایجاد فضایی دنج و محدود، حس امنیت ماه‌های اول را برای نوزاد تداعی می‌کند. روکش قابل تعویض و تشک فوم تنفس‌پذیر میانی، شست‌وشو و نگهداری آن را برای والدین ساده می‌کند.',
    variants: [
      {
        id: 'nest-oat',
        label: 'شنی و سبز پاستلی · بدو تولد تا ۱۲ ماه',
        colorName: 'شنی و سبز پاستلی',
        colorHex: '#d5c2b2',
        optionGroupLabel: 'بازه سنی',
        optionValue: '۰ تا ۱۲ ماه (قابل تنظیم با بند)',
        price: 2450000,
        originalPrice: 2800000,
        stock: 16,
        image: babyNestImg,
      },
      {
        id: 'nest-blush',
        label: 'کرم و صورتی ملایم · بدو تولد تا ۱۲ ماه',
        colorName: 'کرم و صورتی ملایم',
        colorHex: '#f1c2cb',
        optionGroupLabel: 'بازه سنی',
        optionValue: '۰ تا ۱۲ ماه (قابل تنظیم با بند)',
        price: 2450000,
        stock: 11,
        image: babyNestImg,
      },
    ],
    specs: [
      { label: 'ابعاد خارجی', value: '۵۵ × ۹۰ سانتی‌متر' },
      { label: 'جنس روکش', value: 'کتان ضدحساسیت با زیپ مخفی قابل جداسازی' },
      { label: 'کاربرد', value: 'استراحت کوتاه روزانه تحت نظارت والدین و حمل در سفر' },
    ],
    faqs: [],
  },
  {
    id: 'fereshteha-stroller-urban',
    title: 'کالسکه مسافرتی و مبله تاشو مدل لیان با سایه‌بان UPF50',
    englishModel: 'Fereshteha Lian Compact Travel Stroller',
    brandName: 'محصولات منتخب وارداتی',
    categoryId: 'stroller-travel',
    categoryLabel: 'کالسکه، صندلی خودرو و گردش',
    image: strollerProImg,
    gallery: [strollerProImg, diaperBagImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'کالسکه سبک با جمع‌شدن یک‌دستی، پشتی قابل تنظیم تا حالت خواب کامل و چرخ‌های کمک‌فنردار.',
    fullDescription:
      'کالسکه لیان برای حرکت روان در پیاده‌رو و جابه‌جایی آسان در صندوق خودرو طراحی شده است. دسته چرمی ارگونومیک، کمربند پنج‌نقطه‌ای و سبد خرید جادار زیر نشیمن، همراهی مطمئن برای پیاده‌روی روزانه والدین و کودک می‌سازد.',
    variants: [
      {
        id: 'lian-sand',
        label: 'کرم شنی و فریم مشکی · تک کالسکه',
        colorName: 'کرم شنی',
        colorHex: '#cbb5a0',
        optionGroupLabel: 'نوع پکیج',
        optionValue: 'تک کالسکه مسافرتی تاشو',
        price: 14900000,
        originalPrice: 16800000,
        stock: 8,
        image: strollerProImg,
      },
      {
        id: 'lian-charcoal',
        label: 'طوسی زغالی · ست کالسکه همراه کاور باران و ساک',
        colorName: 'طوسی زغالی',
        colorHex: '#4b4744',
        optionGroupLabel: 'نوع پکیج',
        optionValue: 'پکیج کالسکه + کاور باران + کاور حمل',
        price: 16500000,
        stock: 5,
        image: strollerProImg,
      },
    ],
    specs: [
      { label: 'مناسب سن و وزن', value: 'از بدو تولد تا وزن ۲۲ کیلوگرم (حدود ۴ سال)' },
      { label: 'وزن شاسی', value: '۷.۴ کیلوگرم آلومینیوم سبک' },
      { label: 'حالت پشتی', value: 'تنظیم چندحالته از نشسته تا خواب کامل ۱۷۵ درجه' },
      { label: 'سیستم ایمنی', value: 'کمربند ۵ نقطه‌ای و ترمز پدالی یکپارچه چرخ عقب' },
    ],
    faqs: [
      {
        question: 'آیا به اندازه کافی برای صندوق خودروهای شهری جمع می‌شود؟',
        answer: 'بله، مکانیزم تاشو کتابی این مدل فضای بسیار کمی اشغال می‌کند و حمل آن راحت است.',
      },
    ],
  },
  {
    id: 'fereshteha-carseat-isofix',
    title: 'صندلی خودرو کودک چرخشی ۳۶۰ درجه ایزوفیکس مدل ایمن‌راه',
    englishModel: 'Fereshteha SafeRide 360 ISOFIX Seat',
    brandName: 'محصولات منتخب وارداتی',
    categoryId: 'stroller-travel',
    categoryLabel: 'کالسکه، صندلی خودرو و گردش',
    image: carSeatImg,
    gallery: [carSeatImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'صندلی خودروی کودک با چرخش ۳۶۰ درجه، پایه اتصال ISOFIX، محافظ ضربه جانبی و تشکچه نوزادی.',
    fullDescription:
      'چرخش ۳۶۰ درجه روی پایه ایزوفیکس به والدین کمک می‌کند کودک را به‌راحتی و بدون فشار به کمر داخل صندلی خودرو بنشانند. پشتی سری قابل تنظیم متناسب با قد کودک از بدو تولد تا ۱۲ سالگی همراه خانواده است.',
    variants: [
      {
        id: 'carseat-espresso',
        label: 'کرم و زغالی · ۰ تا ۳۶ کیلوگرم (گروه ۰/۱/۲/۳)',
        colorName: 'کرم و زغالی',
        colorHex: '#3b3532',
        optionGroupLabel: 'نحوه نصب و رده وزنی',
        optionValue: 'ایزوفیکس + کمربند · ۰ تا ۳۶ کیلوگرم',
        price: 12800000,
        originalPrice: 14200000,
        stock: 6,
        image: carSeatImg,
      },
      {
        id: 'carseat-rose',
        label: 'دودی و زرشکی · ۰ تا ۳۶ کیلوگرم',
        colorName: 'دودی و زرشکی',
        colorHex: '#9f203d',
        optionGroupLabel: 'نحوه نصب و رده وزنی',
        optionValue: 'ایزوفیکس + کمربند · ۰ تا ۳۶ کیلوگرم',
        price: 12800000,
        stock: 4,
        image: carSeatImg,
      },
    ],
    specs: [
      { label: 'سیستم اتصال', value: 'کانکتور استاندارد ISOFIX و تسمه مهار بالایی Top Tether' },
      { label: 'چرخش پایه', value: '۳۶۰ درجه برای تغییر سریع جهت رو به عقب و رو به جلو' },
      { label: 'روکش پارچه‌ای', value: 'پارچه تنفس‌پذیر قابل جداسازی و شست‌وشو' },
    ],
    faqs: [
      {
        question: 'آیا برای خودروهایی که ایزوفیکس ندارند هم قابل نصب است؟',
        answer: 'برای صندلی‌های بدون ایزوفیکس امکان نصب با کمربند ایمنی سه‌نقطه‌ای خودرو نیز در نظر گرفته شده است.',
      },
    ],
  },
  {
    id: 'fereshteha-diaper-backpack',
    title: 'کوله‌پشتی و ساک لوازم نوزاد ضدآب همراه تشک تعویض سفری',
    englishModel: 'Fereshteha Mommy Travel Pack',
    brandName: 'مجموعه سیسمونی فرشته‌ها',
    categoryId: 'stroller-travel',
    categoryLabel: 'کالسکه، صندلی خودرو و گردش',
    image: diaperBagImg,
    gallery: [diaperBagImg, strollerProImg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'ساک لوازم چندکاره با محفظه عایق شیشه‌شیر، جیب دستمال مرطوب و بند اتصال به دسته کالسکه.',
    fullDescription:
      'طراحی دهانه باز و جیب‌های تفکیک‌شده کمک می‌کند پوشک، لباس اضافه، شیشه‌شیر و وسایل مادر در سفر و مراجعه‌های پزشکی کاملاً مرتب و در دسترس باشند.',
    variants: [
      {
        id: 'bag-beige',
        label: 'بژ شنی · همراه تشک تعویض',
        colorName: 'بژ شنی',
        colorHex: '#d8cabd',
        optionGroupLabel: 'مشخصات',
        optionValue: 'ظرفیت ۲۲ لیتر · پارچه ضدآب',
        price: 1980000,
        originalPrice: 2290000,
        stock: 18,
        image: diaperBagImg,
      },
    ],
    specs: [
      { label: 'جنس رویه', value: 'آکسفورد ضدآب و مقاوم در برابر لکه' },
      { label: 'محفظه عایق', value: '۳ جایگاه عایق حرارتی برای شیشه‌شیر در جیب جلو' },
      { label: 'اقلام همراه', value: 'تشکچه تعویض تاشو + بند آویز کالسکه' },
    ],
    faqs: [],
  },
  {
    id: 'fereshteha-feeding-ppsu',
    title: 'ست شیشه‌شیر ضدنفخ PPSU و استریلایزر بخار جمع‌وجور',
    englishModel: 'Fereshteha PPSU Anti-Colic Feeding Kit',
    brandName: 'محصولات منتخب وارداتی',
    categoryId: 'feeding',
    categoryLabel: 'تغذیه و شیردهی',
    image: feedingKitImg,
    gallery: [feedingKitImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 8,
    shortDescription:
      'دو عدد شیشه‌شیر نشکن PPSU فاقد BPA با سرشیشه سیلیکونی نرم و دستگاه بخارپز رومیزی.',
    fullDescription:
      'بدنه پلی‌فنیل‌سولفون (PPSU) مقاومت حرارتی بالا و شفافیت بادوام دارد و سوپاپ ضدهوای سرشیشه به کاهش بلع هوا حین شیر خوردن نوزاد کمک می‌کند. دستگاه استریل جمع‌وجور همراه بسته، فضای کمی روی پیشخوان اشغال می‌کند.',
    variants: [
      {
        id: 'feed-set-full',
        label: 'ست کامل دو شیشه‌شیر (۱۵۰ و ۲۶۰ میل) + استریلایزر',
        colorName: 'عسلی و سفید',
        colorHex: '#f2c8a5',
        optionGroupLabel: 'بسته‌بندی',
        optionValue: '۲ عدد شیشه‌شیر PPSU + استریلایزر بخار',
        price: 5250000,
        originalPrice: 5900000,
        stock: 12,
        image: feedingKitImg,
      },
      {
        id: 'feed-bottles-only',
        label: 'پک دو عددی شیشه‌شیر ۱۵۰ و ۲۶۰ میلی‌لیتر',
        colorName: 'عسلی و سفید',
        colorHex: '#d9264e',
        optionGroupLabel: 'بسته‌بندی',
        optionValue: '۲ عدد شیشه‌شیر PPSU بدون دستگاه',
        price: 1850000,
        stock: 20,
        image: feedingKitImg,
      },
    ],
    specs: [
      { label: 'جنس بدنه شیشه', value: 'PPSU فاقد BPA با تحمل حرارت تا ۱۸۰ درجه' },
      { label: 'حجم شیشه‌ها', value: '۱۵۰ میلی‌لیتر (بدو تولد) و ۲۶۰ میلی‌لیتر' },
      { label: 'سرشیشه', value: 'سیلیکون طبی نرم با دریچه ضدنفخ' },
    ],
    faqs: [
      {
        question: 'تفاوت شیشه‌شیر PPSU با پلاستیک معمولی چیست؟',
        answer: 'PPSU سبک و نشکن است، در برابر جوشاندن و استریل بخار تغییر رنگ یا بو نمی‌دهد و ماندگاری بیشتری دارد.',
      },
    ],
  },
  {
    id: 'fereshteha-high-chair',
    title: 'صندلی غذای کودک پایه چوب راش قابل تبدیل مدل سرو',
    englishModel: 'Fereshteha Beechwood Convertible High Chair',
    brandName: 'مجموعه سیسمونی فرشته‌ها',
    categoryId: 'feeding',
    categoryLabel: 'تغذیه و شیردهی',
    image: highChairImg,
    gallery: [highChairImg],
    hasVariants: false,
    shortDescription:
      'صندلی غذای ارگونومیک با پایه‌های چوب راش، سینی دوبل قابل شست‌وشو و قابلیت تبدیل به صندلی کوتاه کودک.',
    fullDescription:
      'با آغاز غذای کمکی از ۶ ماهگی تا سنین پیش‌دبستانی، صندلی غذای چوبی با زیرپایی راحت و کمربند ایمنی کمک می‌کند کودک در کنار میز خانواده بنشیند. سینی جداشونده به‌سرعت شسته و تمیز می‌شود.',
    variants: [
      {
        id: 'chair-beech-rose',
        label: 'پایه راش و نشیمن سفید/پودری',
        colorName: 'سفید و راش',
        colorHex: '#cfa176',
        optionGroupLabel: 'ساختار',
        optionValue: 'دو حالت ارتفاع (میز غذا + صندلی کودک)',
        price: 4950000,
        originalPrice: 5500000,
        stock: 9,
        image: highChairImg,
      },
    ],
    specs: [
      { label: 'بازه سنی', value: '۶ ماه تا ۴ سال (تحمل وزن تا ۱۸ کیلوگرم)' },
      { label: 'متریال', value: 'پایه چوب راش طبیعی + نشیمن پلی‌پروپیلن فودگرید' },
      { label: 'سینی غذا', value: 'دوبل جداشونده قابل شست‌وشو با جای لیوان' },
    ],
    faqs: [],
  },
  {
    id: 'fereshteha-bath-kit',
    title: 'وان حمام تاشو دماسنج‌دار نوزاد به همراه ست بهداشتی و حوله',
    englishModel: 'Fereshteha FoldBath & Care Kit',
    brandName: 'تولیدات منتخب ایرانی و خارجی',
    categoryId: 'hygiene-care',
    categoryLabel: 'بهداشت، حمام و مراقبت',
    image: bathCareImg,
    gallery: [bathCareImg, monitorCareImg],
    hasVariants: true,
    shortDescription:
      'وان حمام کم‌جا با نمایشگر دمای آب، درپوش تخلیه، شامپو سر و بدن ملایم و حوله کلاه‌دار نوزاد.',
    fullDescription:
      'حمام کردن نوزاد با وان تاشو کم‌جا و پایه‌های ضدلغزش بسیار آسان‌تر می‌شود. نشانگر حرارت آب به والدین کمک می‌کند دمای مناسب بدن نوزاد را به‌سادگی کنترل کنند و پس از استفاده وان را در کمترین فضا جمع کنند.',
    variants: [
      {
        id: 'bath-mint',
        label: 'سفید و سبز نعنایی · وان + حوله + ست شوینده',
        colorName: 'سفید و سبز نعنایی',
        colorHex: '#a9ccc0',
        optionGroupLabel: 'نوع پکیج',
        optionValue: 'وان تاشو دماسنج‌دار + حوله کلاه‌دار + شوینده',
        price: 3290000,
        originalPrice: 3650000,
        stock: 15,
        image: bathCareImg,
      },
      {
        id: 'bath-only',
        label: 'سفید و طوسی · تک وان تاشو همراه توری حمام',
        colorName: 'سفید و طوسی',
        colorHex: '#94a3b8',
        optionGroupLabel: 'نوع پکیج',
        optionValue: 'تک وان تاشو + توری نگه‌دارنده نوزاد',
        price: 2150000,
        stock: 13,
        image: bathCareImg,
      },
    ],
    specs: [
      { label: 'ابعاد در حالت باز', value: '۸۰ × ۴۸ × ۲۲ سانتی‌متر (ارتفاع تاشده ۹ سانتی‌متر)' },
      { label: 'جنس بدنه', value: 'پلی‌پروپیلن مقاوم + سیلیکون نرم تاشو' },
      { label: 'امکانات ایمنی', value: 'پایه قفل‌شونده ضدلغزش و درپوش تغییر رنگ تخلیه' },
    ],
    faqs: [],
  },
  {
    id: 'fereshteha-baby-monitor',
    title: 'پیجر تصویری مراقبت کودک و چراغ‌خواب سیلیکونی اتاق نوزاد',
    englishModel: 'Fereshteha SafeView Baby Monitor',
    brandName: 'محصولات منتخب وارداتی',
    categoryId: 'hygiene-care',
    categoryLabel: 'بهداشت، حمام و مراقبت',
    image: monitorCareImg,
    gallery: [monitorCareImg, bathCareImg],
    hasVariants: false,
    shortDescription:
      'مانیتور کودک با دید در شب ملایم، مکالمه دوطرفه، سنسور دمای اتاق و نور شب‌تاب نرم.',
    fullDescription:
      'با پیجر تصویری و چراغ‌خواب اتاق نوزاد، والدین می‌توانند در زمان استراحت نوزاد با خیال آسوده تصویر واضح اتاق، دمای محیط و صدای او را از اتاق دیگر زیر نظر داشته باشند.',
    variants: [
      {
        id: 'monitor-std',
        label: 'سفید و صورتی پاستلی · نمایشگر ۵ اینچ + دوربین',
        colorName: 'سفید و صورتی',
        colorHex: '#f4c7d0',
        optionGroupLabel: 'مشخصات دستگاه',
        optionValue: 'نمایشگر والدین + دوربین دید در شب + دماسنج',
        price: 6850000,
        stock: 7,
        image: monitorCareImg,
      },
    ],
    specs: [
      { label: 'صفحه‌نمایش والدین', value: '۵ اینچ رنگی با باتری قابل شارژ' },
      { label: 'دید در شب', value: 'مادون قرمز نامرئی بدون مزاحمت برای خواب نوزاد' },
      { label: 'قابلیت‌های جانبی', value: 'اعلام دمای اتاق، پخش لالایی و گفت‌وگوی دوطرفه' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
