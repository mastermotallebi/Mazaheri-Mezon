import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'sparkles'
  | 'shirt'
  | 'layers'
  | 'scissors'
  | 'wind'
  | 'swatch'
  | 'gem'
  | 'mapPin';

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
    id: 'story-new-shomiz',
    title: 'شومیز خاص',
    icon: 'shirt',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'شومیز پلیسه ابریشمی مدل نیلوفر',
        caption: 'پلیسه‌های دقیق جلوی کار و دکمه‌های صدفی، مناسب استایل‌های نیمه‌رسمی و خاص.',
        accentLabel: 'انتخاب مزون',
        targetProductId: 'mz-shomiz-ivory',
        gradientClass: 'from-[#0f2d52] via-[#147075] to-[#0f2d52]',
      },
      {
        id: 'st-1-2',
        headline: 'قابلیت ترکیب با شلوارهای فاق‌بلند',
        caption: 'به‌سادگی زیر جکت کلاسیک دیبا یا روی شلوار وایدلگ سارینا ست می‌شود.',
        accentLabel: 'پیشنهاد استایل',
        targetProductId: 'mz-trousers-sand',
        gradientClass: 'from-[#0f2d52] via-[#173e6e] to-[#1d8a8e]',
      },
    ],
  },
  {
    id: 'story-jackets',
    title: 'جکت مزونی',
    icon: 'scissors',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-2-1',
        headline: 'جکت کوتاه کلاسیک مدل دیبا',
        caption: 'دوخت دقیق، یقه انگلیسی ساختارمند و دکمه‌های برنجی مات با الهام از ظرافت اصیل.',
        accentLabel: 'برش کلاسیک',
        targetProductId: 'mz-jacket-lapis',
        gradientClass: 'from-[#0f2d52] via-[#173e6e] to-[#23568f]',
      },
    ],
  },
  {
    id: 'story-bomber',
    title: 'بامبر ترند',
    icon: 'wind',
    slides: [
      {
        id: 'st-3-1',
        headline: 'بامبر کراپ ساتن مدل آوا',
        caption: 'ترکیب لطافت ساتن‌تویل زیتونی با یقه و مچ کش‌باف برای استایل‌های کژوال مدرن.',
        accentLabel: 'ترند روز',
        targetProductId: 'mz-bomber-sage',
        gradientClass: 'from-[#16422a] via-[#236b40] to-[#0f2d52]',
      },
    ],
  },
  {
    id: 'story-trousers',
    title: 'شلوار واید',
    icon: 'layers',
    slides: [
      {
        id: 'st-4-1',
        headline: 'شلوار وایدلگ پیلی‌دار سارینا',
        caption: 'ریزش پارچه لینن‌ویسکوز و فاق بلند برای کشیده‌تر دیده‌شدن فرم استایل.',
        accentLabel: 'ایستایی عالی',
        targetProductId: 'mz-trousers-sand',
        gradientClass: 'from-[#594418] via-[#8c6b27] to-[#0f2d52]',
      },
    ],
  },
  {
    id: 'story-sets',
    title: 'ست هماهنگ',
    icon: 'sparkles',
    badge: 'پیشنهاد',
    slides: [
      {
        id: 'st-5-1',
        headline: 'ست دو تکه شومیز و شلوار بهار',
        caption: 'هماهنگی رنگی آجری گرم و کرم روشن برای استایلی متمایز و آماده پوشیدن.',
        accentLabel: 'ترکیب استایل',
        targetProductId: 'mz-set-terracotta',
        gradientClass: 'from-[#5e2115] via-[#a63a24] to-[#0f2d52]',
      },
    ],
  },
  {
    id: 'story-palette',
    title: 'رنگ فیروزه',
    icon: 'swatch',
    slides: [
      {
        id: 'st-6-1',
        headline: 'شومیز کتان مدل فیروزه',
        caption: 'رنگ‌مایه برگرفته از کاشی‌کاری‌های اصفهان در قالب برشی مدرن و زنانه.',
        accentLabel: 'الهام از اصفهان',
        targetProductId: 'mz-shomiz-turquoise',
        gradientClass: 'from-[#0d4d52] via-[#1d8a8e] to-[#0f2d52]',
      },
    ],
  },
  {
    id: 'story-formal',
    title: 'نیمه‌رسمی',
    icon: 'gem',
    slides: [
      {
        id: 'st-7-1',
        headline: 'شلوار راسته کرپ مدل سرو',
        caption: 'پایه کاربردی برای ترکیب با کت نگین شتری یا شومیز حریر یاس.',
        accentLabel: 'کمد کپسولی',
        targetProductId: 'mz-trousers-navy',
        gradientClass: 'from-[#0f2d52] via-[#173e6e] to-[#0b213d]',
      },
    ],
  },
  {
    id: 'story-isfahan',
    title: 'مزون اصفهان',
    icon: 'mapPin',
    slides: [
      {
        id: 'st-8-1',
        headline: 'هویت مزون مظاهری در اصفهان',
        caption: 'تمرکز بر انتخاب پوشاک زنانه خاص، ظریف و متمایز برای تکمیل استایل شخصی شما.',
        accentLabel: 'اصفهان',
        targetProductId: 'mz-jacket-lapis',
        gradientClass: 'from-[#0f2d52] via-[#147075] to-[#9e7b2d]',
      },
    ],
  },
];
