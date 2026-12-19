import type { CategoryId } from './categories';

import jacketTailoredImg from '../assets/images/product_jacket_tailored_1797669641853.jpg';
import shomizIvoryImg from '../assets/images/product_shomiz_ivory_1797669642826.jpg';
import bomberOliveImg from '../assets/images/product_bomber_olive_1797669643735.jpg';
import trousersBeigeImg from '../assets/images/product_trousers_beige_1797669644187.jpg';
import setSemiFormalImg from '../assets/images/product_set_semi_formal_1797669645456.jpg';
import shomizTurquoiseSvg from '../assets/images/garment_shomiz_turquoise.svg';
import jacketCamelSvg from '../assets/images/garment_jacket_camel.svg';
import bomberCharcoalSvg from '../assets/images/garment_bomber_charcoal.svg';
import trousersNavySvg from '../assets/images/garment_trousers_navy.svg';
import shomizBlushSvg from '../assets/images/garment_shomiz_blush.svg';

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
  styleCode: string;
  collectionName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  pairingNote: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'mz-shomiz-ivory',
    title: 'شومیز پلیسه ابریشمی زنانه مدل نیلوفر',
    styleCode: 'MZ-SH-104',
    collectionName: 'کالکشن نیمه‌رسمی',
    categoryId: 'shomiz',
    categoryLabel: 'شومیز و پیراهن',
    image: shomizIvoryImg,
    gallery: [shomizIvoryImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد مزون',
    bestSellerRank: 1,
    shortDescription:
      'شومیز عاجی با پلیسه‌های ظریف جلوی سینه، یقه ایستاده و دکمه‌های صدفی مناسب استایل نیمه‌رسمی و مهمانی.',
    fullDescription:
      'مدل نمایشی نیلوفر از سری شومیزهای شاخص مزون مظاهری است که با پارچه لطیف ابریشم‌پوپلین و برش تمیز در مچ آستین طراحی شده است. این مدل هم به‌تنهایی روی شلوار فاق‌بلند جلوه چشمگیری دارد و هم زیر جکت‌های کوتاه استایل هماهنگی می‌سازد.',
    pairingNote: 'پیشنهاد ترکیب: با شلوار وایدلگ شنی مدل سارینا یا جکت سرمه‌ای دیبا.',
    variants: [
      {
        id: 'sh-ivory-38',
        label: 'شیری عاجی · سایز ۳۸',
        colorName: 'شیری عاجی',
        colorHex: '#efe9dc',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۳۸ (M)',
        price: 1680000,
        stock: 6,
        image: shomizIvoryImg,
      },
      {
        id: 'sh-ivory-40',
        label: 'شیری عاجی · سایز ۴۰',
        colorName: 'شیری عاجی',
        colorHex: '#efe9dc',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۴۰ (L)',
        price: 1680000,
        stock: 4,
        image: shomizIvoryImg,
      },
      {
        id: 'sh-ivory-42',
        label: 'شیری عاجی · سایز ۴۲',
        colorName: 'شیری عاجی',
        colorHex: '#efe9dc',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۴۲ (XL)',
        price: 1680000,
        stock: 2,
        image: shomizIvoryImg,
      },
      {
        id: 'sh-blush-38',
        label: 'گلبهی ملایم · سایز ۳۸',
        colorName: 'گلبهی ملایم',
        colorHex: '#d7b1a6',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۳۸ (M)',
        price: 1680000,
        stock: 0,
        image: shomizBlushSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'ابریشم‌پوپلین لطیف با ریزش ملایم' },
      { label: 'نوع تن‌خور', value: 'راحت و متناسب (Regular Fit)' },
      { label: 'قد کار (تقریبی)', value: '۶۶ سانتی‌متر' },
      { label: 'جزئیات طراحی', value: 'پیلی‌دوزی ظریف جلو · مچ سه‌دکمه صدفی' },
      { label: 'مناسب برای', value: 'استایل نیمه‌رسمی، قرار کاری و مهمانی' },
      { label: 'نگهداری پیشنهادی', value: 'شستشوی ملایم با آب سرد و اتوکشی بخار' },
    ],
    faqs: [
      {
        question: 'آیا پارچه شومیز بدن‌نما است؟',
        answer: 'در نمونه توصیف‌شده، گرماژ پارچه به‌گونه‌ای در نظر گرفته شده که در رنگ‌های روشن ایستایی مطمئن و لطافتی متعادل داشته باشد.',
      },
      {
        question: 'برای انتخاب سایز دقیق چه معیاری مناسب است؟',
        answer: 'اندازه دور سینه و عرض سرشانه را با یک شومیز مشابه در کمد خود مقایسه کنید؛ در حالت بین دو سایز، سایز بزرگ‌تر ریزش آزادتری می‌دهد.',
      },
    ],
  },
  {
    id: 'mz-jacket-lapis',
    title: 'جکت کوتاه کلاسیک زنانه مدل دیبا',
    styleCode: 'MZ-JK-201',
    collectionName: 'کالکشن مزونی',
    categoryId: 'jackets',
    categoryLabel: 'جکت و کت زنانه',
    image: jacketTailoredImg,
    gallery: [jacketTailoredImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'مدل خاص',
    bestSellerRank: 2,
    shortDescription:
      'جکت پشمی کوتاه به رنگ سرمه‌ای لاجوردی با برش کمرخور، یقه انگلیسی دقیق و دکمه‌های برنجی مات.',
    fullDescription:
      'جکت نمونه دیبا با الهام از دوخت کلاسیک زنانه و فرم‌دهی تمیز روی سرشانه، انتخابی ماندگار برای استایل نیمه‌رسمی پاییز و بهار است. جزئیات دکمه‌های برنزی کهنه به‌زیبایی با شومیزهای روشن و شلوارهای خنثی ترکیب می‌شود.',
    pairingNote: 'پیشنهاد ترکیب: روی شومیز نیلوفر عاجی و با شلوار کرپ راسته سرو.',
    variants: [
      {
        id: 'jk-lapis-36',
        label: 'سرمه‌ای لاجوردی · سایز ۳۶',
        colorName: 'سرمه‌ای لاجوردی',
        colorHex: '#1f3246',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۳۶ (S)',
        price: 3450000,
        stock: 3,
        image: jacketTailoredImg,
      },
      {
        id: 'jk-lapis-38',
        label: 'سرمه‌ای لاجوردی · سایز ۳۸',
        colorName: 'سرمه‌ای لاجوردی',
        colorHex: '#1f3246',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۳۸ (M)',
        price: 3450000,
        stock: 5,
        image: jacketTailoredImg,
      },
      {
        id: 'jk-lapis-40',
        label: 'سرمه‌ای لاجوردی · سایز ۴۰',
        colorName: 'سرمه‌ای لاجوردی',
        colorHex: '#1f3246',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۴۰ (L)',
        price: 3450000,
        stock: 4,
        image: jacketTailoredImg,
      },
      {
        id: 'jk-camel-38',
        label: 'شتر‌ی‌گرم · سایز ۳۸',
        colorName: 'شتری گرم',
        colorHex: '#b08960',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۳۸ (M)',
        price: 3390000,
        stock: 2,
        image: jacketCamelSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'فوتر ظریف مخلوط پشم با آستر داخلی نرم' },
      { label: 'نوع تن‌خور', value: 'ساختارمند و خوش‌فرم (Tailored Fit)' },
      { label: 'قد کار (تقریبی)', value: '۶۰ سانتی‌متر' },
      { label: 'جزئیات طراحی', value: 'سه دکمه برنجی مات · جیب فیلتو و بند مچ' },
      { label: 'مناسب برای', value: 'محیط کاری، دیدارهای رسمی و مهمانی‌های عصر' },
      { label: 'نگهداری پیشنهادی', value: 'خشکشویی ملایم برای حفظ ایستایی سرشانه' },
    ],
    faqs: [
      {
        question: 'آیا جکت دیبا آسترکشی کامل دارد؟',
        answer: 'در طراحی نمونه این مدل، آستر داخلی سبک برای ایستایی بهتر و پوشیدن راحت روی شومیز در نظر گرفته شده است.',
      },
    ],
  },
  {
    id: 'mz-trousers-sand',
    title: 'شلوار وایدلگ پیلی‌دار مدل سارینا',
    styleCode: 'MZ-TR-302',
    collectionName: 'کالکشن روزمره و مدرن',
    categoryId: 'trousers',
    categoryLabel: 'شلوار زنانه',
    image: trousersBeigeImg,
    gallery: [trousersBeigeImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'شلوار فاق‌بلند دمپاگشاد به رنگ شنی گرم با خط اتوی مشخص و پیلی دوبل در قسمت کمر.',
    fullDescription:
      'شلوار نمایشی سارینا با ترکیب لینن‌ویسکوز باکیفیت و تن‌خور آزاد، یکی از کاربردی‌ترین آیتم‌ها برای ساخت استایل‌های کژوال‌شیک و نیمه‌رسمی است. رنگ خنثی و گرم این مدل به شما امکان می‌دهد به‌سادگی با انواع شومیز و بامبر ست کنید.',
    pairingNote: 'پیشنهاد ترکیب: با بامبر زیتونی آوا برای استایل کژوال یا شومیز نیلوفر برای استایل رسمی‌تر.',
    variants: [
      {
        id: 'tr-sand-36',
        label: 'شنی گرم · سایز ۳۶',
        colorName: 'شنی گرم',
        colorHex: '#b39a7c',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۳۶ (S)',
        price: 1890000,
        stock: 5,
        image: trousersBeigeImg,
      },
      {
        id: 'tr-sand-38',
        label: 'شنی گرم · سایز ۳۸',
        colorName: 'شنی گرم',
        colorHex: '#b39a7c',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۳۸ (M)',
        price: 1890000,
        stock: 7,
        image: trousersBeigeImg,
      },
      {
        id: 'tr-sand-40',
        label: 'شنی گرم · سایز ۴۰',
        colorName: 'شنی گرم',
        colorHex: '#b39a7c',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۴۰ (L)',
        price: 1890000,
        stock: 4,
        image: trousersBeigeImg,
      },
      {
        id: 'tr-sand-42',
        label: 'شنی گرم · سایز ۴۲',
        colorName: 'شنی گرم',
        colorHex: '#b39a7c',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۴۲ (XL)',
        price: 1890000,
        stock: 0,
        image: trousersBeigeImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'لینن‌ویسکوز بافت‌دار و تنفس‌پذیر' },
      { label: 'نوع تن‌خور', value: 'فاق‌بلند وایدلگ با پیلی جلو' },
      { label: 'قد کار (تقریبی)', value: '۱۰۵ سانتی‌متر' },
      { label: 'جزئیات طراحی', value: 'جیب جانبی کاربردی · پل کمربند و قزن مخفی' },
      { label: 'مناسب برای', value: 'استایل روزمره شیک، کافه و دورهمی‌های نیمه‌رسمی' },
    ],
    faqs: [
      {
        question: 'آیا قد شلوار برای کفش تخت یا پاشنه‌دار مناسب است؟',
        answer: 'مدل نمونه با قد ۱۰۵ سانتی‌متر روی کفش تخت ایستایی کشیده و با نیم‌پاشنه فرم رسمی‌تری ایجاد می‌کند.',
      },
    ],
  },
  {
    id: 'mz-bomber-sage',
    title: 'بامبر کراپ ساتن زنانه مدل آوا',
    styleCode: 'MZ-BM-401',
    collectionName: 'کالکشن ترند و کژوال',
    categoryId: 'bomber',
    categoryLabel: 'بامبر و اسپرت',
    image: bomberOliveImg,
    gallery: [bomberOliveImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'ترند فصل',
    bestSellerRank: 4,
    shortDescription:
      'بامبر زنانه با درخشش ملایم ساتن‌تویل به رنگ زیتونی مریم‌گلی، زیپ برنز مات و خرج‌کار بافت هم‌رنگ.',
    fullDescription:
      'بامبر نمایشی آوا تعریف تازه‌ای از استایل کژوال زنانه ارائه می‌دهد. یقه و مچ کش‌باف هم‌رنگ و قد کوتاه متعادل، این لباس را برای لایه‌پوشی روی شومیز و شلوارهای فاق‌بلند بسیار خوش‌فرم می‌کند.',
    pairingNote: 'پیشنهاد ترکیب: روی شومیز روشن و شلوار شنی سارینا یا جین راسته.',
    variants: [
      {
        id: 'bm-sage-38',
        label: 'زیتونی مریم‌گلی · سایز ۳۸',
        colorName: 'زیتونی مریم‌گلی',
        colorHex: '#7d8370',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۳۸ (M)',
        price: 2680000,
        stock: 5,
        image: bomberOliveImg,
      },
      {
        id: 'bm-sage-40',
        label: 'زیتونی مریم‌گلی · سایز ۴۰',
        colorName: 'زیتونی مریم‌گلی',
        colorHex: '#7d8370',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۴۰ (L)',
        price: 2680000,
        stock: 3,
        image: bomberOliveImg,
      },
      {
        id: 'bm-charcoal-40',
        label: 'ذغالی مات · سایز ۴۰',
        colorName: 'ذغالی مات',
        colorHex: '#30363e',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۴۰ (L)',
        price: 2680000,
        stock: 4,
        image: bomberCharcoalSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'ساتن‌تویل مات بادوام با لطافت ملایم' },
      { label: 'نوع تن‌خور', value: 'آزاد و متعادل (Cropped Relaxed)' },
      { label: 'قد کار (تقریبی)', value: '۵۸ سانتی‌متر' },
      { label: 'جزئیات طراحی', value: 'زیپ فلزی برنز مات · جیب زیپ‌دار کناری' },
      { label: 'مناسب برای', value: 'استایل روزمره، سفر و قرارهای دوستانه' },
    ],
    faqs: [
      {
        question: 'برای چه فصل‌هایی مناسب است؟',
        answer: 'در این پیش‌نمایش، ضخامت پارچه ساتن‌تویل برای روزهای بهاری، پاییزی و عصرهای خنک مناسب در نظر گرفته شده است.',
      },
    ],
  },
  {
    id: 'mz-set-terracotta',
    title: 'ست دو تکه شومیز و شلوار مدل بهار',
    styleCode: 'MZ-ST-501',
    collectionName: 'پیشنهاد ترکیب استایل',
    categoryId: 'sets',
    categoryLabel: 'ست و ترکیب استایل',
    image: setSemiFormalImg,
    gallery: [setSemiFormalImg, trousersBeigeImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'ست هماهنگ',
    bestSellerRank: 5,
    shortDescription:
      'ترکیب هماهنگ شومیز آجری‌ملایم با ریزش نرم و شلوار راسته کرم روشن برای استایلی شیک و بی‌دردسر.',
    fullDescription:
      'مزون مظاهری با تمرکز بر ترکیب‌پذیری شومیز و شلوارهای خاص، این ست نمایشی را بر اساس تضاد دلنشین رنگ گرم آجری و کرم روشن پیشنهاد می‌دهد. هر دو قطعه به‌صورت هماهنگ در استایل‌های نیمه‌رسمی و مهمانی می‌درخشند.',
    pairingNote: 'پیشنهاد ترکیب: با کیف دستی چرم کرم و اکسسوری طلایی مات.',
    variants: [
      {
        id: 'st-bahar-38',
        label: 'آجری و کرم · سایز ۳۸',
        colorName: 'آجری و کرم',
        colorHex: '#a34a35',
        optionGroupLabel: 'انتخاب سایز ست',
        optionValue: 'سایز ۳۸ (M)',
        price: 3420000,
        stock: 4,
        image: setSemiFormalImg,
      },
      {
        id: 'st-bahar-40',
        label: 'آجری و کرم · سایز ۴۰',
        colorName: 'آجری و کرم',
        colorHex: '#a34a35',
        optionGroupLabel: 'انتخاب سایز ست',
        optionValue: 'سایز ۴۰ (L)',
        price: 3420000,
        stock: 3,
        image: setSemiFormalImg,
      },
      {
        id: 'st-bahar-42',
        label: 'آجری و کرم · سایز ۴۲',
        colorName: 'آجری و کرم',
        colorHex: '#a34a35',
        optionGroupLabel: 'انتخاب سایز ست',
        optionValue: 'سایز ۴۲ (XL)',
        price: 3420000,
        stock: 2,
        image: setSemiFormalImg,
      },
    ],
    specs: [
      { label: 'اجزای ست', value: 'شومیز آستین‌بلند آجری + شلوار راسته کرم' },
      { label: 'جنس پارچه (نمونه)', value: 'شومیز کرپ‌نخی لطیف · شلوار کرپ مازراتی سبک' },
      { label: 'نوع تن‌خور', value: 'متوازن و شکیل (Semi-Formal Fit)' },
      { label: 'مناسب برای', value: 'مهمانی‌های عصر، دورهمی و استایل شهری خاص' },
    ],
    faqs: [
      {
        question: 'آیا امکان انتخاب سایز متفاوت برای بالاتنه و پایین‌تنه وجود دارد؟',
        answer: 'در نسخه نهایی فروشگاه امکان انتخاب سایز مجزا یا سفارش تکی هر قطعه می‌تواند اضافه شود؛ در این پیش‌نمایش ست با سایز واحد نمایش داده می‌شود.',
      },
    ],
  },
  {
    id: 'mz-shomiz-turquoise',
    title: 'شومیز آستین‌حجم‌دار کتان مدل فیروزه',
    styleCode: 'MZ-SH-108',
    collectionName: 'الهام از اصفهان',
    categoryId: 'shomiz',
    categoryLabel: 'شومیز و پیراهن',
    image: shomizTurquoiseSvg,
    gallery: [shomizTurquoiseSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'شومیز کتان تنفس‌پذیر با رنگ فیروزه‌ای عمیق، آستین کمی حجم‌دار و دکمه‌های صدفی روشن.',
    fullDescription:
      'با الهام از رنگ کاشی‌های فیروزه‌ای اصفهان، مدل نمایشی فیروزه انتخابی متفاوت برای دوستداران رنگ‌های اصیل در استایل مدرن روزانه است.',
    pairingNote: 'پیشنهاد ترکیب: با شلوار شنی یا کرم روشن برای ایجاد کنتراست چشم‌نواز.',
    variants: [
      {
        id: 'sh-turq-36',
        label: 'فیروزه‌ای عمیق · سایز ۳۶',
        colorName: 'فیروزه‌ای عمیق',
        colorHex: '#276f76',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۳۶ (S)',
        price: 1520000,
        stock: 5,
        image: shomizTurquoiseSvg,
      },
      {
        id: 'sh-turq-38',
        label: 'فیروزه‌ای عمیق · سایز ۳۸',
        colorName: 'فیروزه‌ای عمیق',
        colorHex: '#276f76',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۳۸ (M)',
        price: 1520000,
        stock: 6,
        image: shomizTurquoiseSvg,
      },
      {
        id: 'sh-turq-40',
        label: 'فیروزه‌ای عمیق · سایز ۴۰',
        colorName: 'فیروزه‌ای عمیق',
        colorHex: '#276f76',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۴۰ (L)',
        price: 1520000,
        stock: 3,
        image: shomizTurquoiseSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'کتان‌نخی با ایستایی لطیف' },
      { label: 'فرم آستین', value: 'آستین حجم‌دار با مچ دکمه‌دار' },
      { label: 'قد کار (تقریبی)', value: '۶۸ سانتی‌متر' },
      { label: 'نوع تصویر', value: 'تصویرسازی نمایشی (تصویر واقعی جایگزین می‌شود)' },
    ],
    faqs: [],
  },
  {
    id: 'mz-jacket-camel',
    title: 'کت نیمه‌رسمی تک‌دکمه مدل نگین',
    styleCode: 'MZ-JK-205',
    collectionName: 'کالکشن مزونی',
    categoryId: 'jackets',
    categoryLabel: 'جکت و کت زنانه',
    image: jacketCamelSvg,
    gallery: [jacketCamelSvg],
    hasVariants: true,
    bestSellerRank: 7,
    shortDescription:
      'کت تک‌دکمه به رنگ شتری گرم با یقه انگلیسی باریک و جیب‌های دردار کلاسیک.',
    fullDescription:
      'مدل نمایشی نگین یک کت خوش‌فرم و چندمنظوره برای ترکیب با شومیزهای روشن و شلوارهای راسته سرمه‌ای یا مشکی است.',
    pairingNote: 'پیشنهاد ترکیب: با شلوار راسته سرمه‌ای سرو و شومیز نیلوفر عاجی.',
    variants: [
      {
        id: 'jk-neg-38',
        label: 'شتری گرم · سایز ۳۸',
        colorName: 'شتری گرم',
        colorHex: '#b08960',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۳۸ (M)',
        price: 3150000,
        stock: 4,
        image: jacketCamelSvg,
      },
      {
        id: 'jk-neg-40',
        label: 'شتری گرم · سایز ۴۰',
        colorName: 'شتری گرم',
        colorHex: '#b08960',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۴۰ (L)',
        price: 3150000,
        stock: 3,
        image: jacketCamelSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'کرپ‌دیور باکیفیت با آستر سبک' },
      { label: 'قد کار (تقریبی)', value: '۷۰ سانتی‌متر' },
      { label: 'جزئیات طراحی', value: 'تک‌دکمه طلایی‌مات · جیب دردار کلاسیک' },
      { label: 'نوع تصویر', value: 'تصویرسازی نمایشی (تصویر واقعی جایگزین می‌شود)' },
    ],
    faqs: [],
  },
  {
    id: 'mz-bomber-charcoal',
    title: 'بامبر اورسایز زیپ‌دار مدل رادین',
    styleCode: 'MZ-BM-404',
    collectionName: 'کالکشن ترند و کژوال',
    categoryId: 'bomber',
    categoryLabel: 'بامبر و اسپرت',
    image: bomberCharcoalSvg,
    gallery: [bomberCharcoalSvg],
    hasVariants: true,
    bestSellerRank: 8,
    shortDescription:
      'بامبر ذغالی با برش اورسایز مدرن، جیب زیپ‌دار روی آستین و زیپ برنز مات.',
    fullDescription:
      'مدل نمایشی رادین با رنگ خنثی ذغالی و فرم راحت، انتخابی کاربردی برای استایل‌های خیابانی مدرن و کژوال روزمره است.',
    pairingNote: 'پیشنهاد ترکیب: روی شومیز سفید یا فیروزه‌ای با شلوار دمپاگشاد.',
    variants: [
      {
        id: 'bm-rad-fs1',
        label: 'ذغالی مات · فری‌سایز ۱ (۳۶ تا ۴۰)',
        colorName: 'ذغالی مات',
        colorHex: '#30363e',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'فری‌سایز ۱ (۳۶-۴۰)',
        price: 2490000,
        stock: 6,
        image: bomberCharcoalSvg,
      },
      {
        id: 'bm-rad-fs2',
        label: 'ذغالی مات · فری‌سایز ۲ (۴۰ تا ۴۴)',
        colorName: 'ذغالی مات',
        colorHex: '#30363e',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'فری‌سایز ۲ (۴۰-۴۴)',
        price: 2490000,
        stock: 4,
        image: bomberCharcoalSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'پارچه شمعی مات ضدباد سبک' },
      { label: 'نوع تن‌خور', value: 'اورسایز راحت (Oversized Fit)' },
      { label: 'جزئیات طراحی', value: 'جیب کاربردی روی آستین · مچ کش‌باف' },
      { label: 'نوع تصویر', value: 'تصویرسازی نمایشی (تصویر واقعی جایگزین می‌شود)' },
    ],
    faqs: [],
  },
  {
    id: 'mz-trousers-navy',
    title: 'شلوار راسته کرپ قدنود مدل سرو',
    styleCode: 'MZ-TR-306',
    collectionName: 'کالکشن نیمه‌رسمی',
    categoryId: 'trousers',
    categoryLabel: 'شلوار زنانه',
    image: trousersNavySvg,
    gallery: [trousersNavySvg],
    hasVariants: true,
    bestSellerRank: 9,
    shortDescription:
      'شلوار راسته سرمه‌ای عمیق با خط اتوی دقیق و برش تمیز مناسب استایل اداری و نیمه‌رسمی.',
    fullDescription:
      'مدل نمایشی سرو پایه ثابت کمد لباس نیمه‌رسمی است و به‌دلیل رنگ لاجوردی تیره، هماهنگی چشمگیری با شومیزهای روشن، گلبهی و شتری دارد.',
    pairingNote: 'پیشنهاد ترکیب: با کت نگین شتری یا شومیز نیلوفر عاجی.',
    variants: [
      {
        id: 'tr-navy-36',
        label: 'سرمه‌ای عمیق · سایز ۳۶',
        colorName: 'سرمه‌ای عمیق',
        colorHex: '#162b3e',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۳۶ (S)',
        price: 1750000,
        stock: 5,
        image: trousersNavySvg,
      },
      {
        id: 'tr-navy-38',
        label: 'سرمه‌ای عمیق · سایز ۳۸',
        colorName: 'سرمه‌ای عمیق',
        colorHex: '#162b3e',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۳۸ (M)',
        price: 1750000,
        stock: 8,
        image: trousersNavySvg,
      },
      {
        id: 'tr-navy-40',
        label: 'سرمه‌ای عمیق · سایز ۴۰',
        colorName: 'سرمه‌ای عمیق',
        colorHex: '#162b3e',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۴۰ (L)',
        price: 1750000,
        stock: 4,
        image: trousersNavySvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'کرپ مازراتی درجه یک با ریزش منظم' },
      { label: 'نوع تن‌خور', value: 'راسته قدنود (Straight Cropped)' },
      { label: 'قد کار (تقریبی)', value: '۹۴ سانتی‌متر' },
      { label: 'نوع تصویر', value: 'تصویرسازی نمایشی (تصویر واقعی جایگزین می‌شود)' },
    ],
    faqs: [],
  },
  {
    id: 'mz-shomiz-blush',
    title: 'شومیز یقه کراواتی حریر مدل یاس',
    styleCode: 'MZ-SH-112',
    collectionName: 'کالکشن نیمه‌رسمی',
    categoryId: 'shomiz',
    categoryLabel: 'شومیز و پیراهن',
    image: shomizBlushSvg,
    gallery: [shomizBlushSvg],
    hasVariants: false,
    shortDescription:
      'شومیز لطیف حریر با یقه کراواتی ظریف به رنگ گلبهی خاکی مناسب استایل زنانه و مهمانی.',
    fullDescription:
      'مدل نمایشی یاس با گره ظریف یقه کراواتی و آستین‌های روان، حس لطافت و وقار را در کنار شلوارهای فاق‌بلند یا زیر جکت‌های کلاسیک برجسته می‌کند.',
    pairingNote: 'پیشنهاد ترکیب: با شلوار راسته سرمه‌ای سرو یا جکت کلاسیک دیبا.',
    variants: [
      {
        id: 'sh-blush-std',
        label: 'گلبهی خاکی · فری‌سایز (۳۶ تا ۴۲)',
        colorName: 'گلبهی خاکی',
        colorHex: '#d7b1a6',
        optionGroupLabel: 'سایز',
        optionValue: 'فری‌سایز (۳۶-۴۲)',
        price: 1590000,
        stock: 6,
        image: shomizBlushSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'حریر کرپ مات با ریزش لطیف' },
      { label: 'جزئیات طراحی', value: 'یقه کراواتی قابل گره‌زدن · مچ باریک' },
      { label: 'قد کار (تقریبی)', value: '۶۵ سانتی‌متر' },
      { label: 'نوع تصویر', value: 'تصویرسازی نمایشی (تصویر واقعی جایگزین می‌شود)' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
