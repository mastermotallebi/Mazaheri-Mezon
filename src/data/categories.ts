export type CategoryId =
  | 'all'
  | 'jackets'
  | 'shomiz'
  | 'bomber'
  | 'trousers'
  | 'sets';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه مدل‌ها',
    shortTitle: 'همه',
    description: 'نمایش تمام مدل‌های نمونه پوشاک زنانه در پیش‌نمایش مزون مظاهری',
  },
  {
    id: 'jackets',
    title: 'جکت و کت زنانه',
    shortTitle: 'جکت',
    description: 'جکت‌های کوتاه کلاسیک و کت‌های نیمه‌رسمی با برش مدرن و دقیق',
  },
  {
    id: 'shomiz',
    title: 'شومیز و پیراهن',
    shortTitle: 'شومیز',
    description: 'شومیزهای خاص ابریشمی، کتان و حریر مناسب استایل روزمره و مهمانی',
  },
  {
    id: 'bomber',
    title: 'بامبر و اسپرت',
    shortTitle: 'بامبر',
    description: 'بامبرهای کراپ و اورسایز ترندی با خرج‌کار بافت و پارچه‌های لطیف',
  },
  {
    id: 'trousers',
    title: 'شلوار زنانه',
    shortTitle: 'شلوار',
    description: 'شلوارهای وایدلگ پیلی‌دار و راسته با فاق بلند و ایستایی شکیل',
  },
  {
    id: 'sets',
    title: 'ست و ترکیب استایل',
    shortTitle: 'ست‌ها',
    description: 'پیشنهادهای هماهنگ شومیز، شلوار و جکت برای ساخت یک استایل کامل',
  },
];
