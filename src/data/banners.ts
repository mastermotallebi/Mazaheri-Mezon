import type { CategoryId } from './categories';

import heroEditorialImg from '../assets/images/hero_mazaheri_editorial_1797669643195.jpg';
import jacketTailoredImg from '../assets/images/product_jacket_tailored_1797669641853.jpg';
import shomizIvoryImg from '../assets/images/product_shomiz_ivory_1797669642826.jpg';
import bomberOliveImg from '../assets/images/product_bomber_olive_1797669643735.jpg';
import trousersBeigeImg from '../assets/images/product_trousers_beige_1797669644187.jpg';
import setSemiFormalImg from '../assets/images/product_set_semi_formal_1797669645456.jpg';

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
  imagePosition?: string;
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

export interface StyleHighlightItem {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-collection',
    eyebrow: 'کالکشن منتخب مزون مظاهری · اصفهان',
    title: 'ظرافت مدرن در پوشاک زنانه',
    subtitle: 'ترکیب هماهنگ شومیز، جکت، بامبر و شلوارهای خاص با فرم‌دهی دقیق و استایل متمایز',
    ctaLabel: 'مشاهده کلکسیون',
    targetCategory: 'all',
    image: heroEditorialImg,
    gradientBg: 'from-[#0f2d52] via-[#147075]/85 to-[#0f2d52]/40',
    imagePosition: 'object-left',
  },
  {
    id: 'slide-shomiz',
    eyebrow: 'جزئیات ظریف و لطیف',
    title: 'شومیزهای خاص نیمه‌رسمی',
    subtitle: 'پلیسه‌های منظم، دکمه‌های صدفی و برش‌هایی که با شلوارهای فاق‌بلند کامل می‌شوند',
    ctaLabel: 'بررسی شومیز نیلوفر',
    targetProductId: 'mz-shomiz-ivory',
    image: shomizIvoryImg,
    gradientBg: 'from-[#0f2d52] via-[#173e6e] to-[#1d8a8e]',
    imagePosition: 'object-center',
  },
  {
    id: 'slide-sets',
    eyebrow: 'هنر ترکیب استایل',
    title: 'ست‌های هماهنگ شومیز و شلوار',
    subtitle: 'هماهنگی رنگی گرم و طبیعی برای خلق استایلی متمایز در مهمانی‌ها و دیدارهای روزمره',
    ctaLabel: 'مشاهده ست مدل بهار',
    targetProductId: 'mz-set-terracotta',
    image: setSemiFormalImg,
    gradientBg: 'from-[#0f2d52] via-[#782c1d] to-[#9e7b2d]',
    imagePosition: 'object-center',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-shomiz',
    tag: 'استایل لطیف',
    title: 'شومیز و پیراهن',
    subtitle: 'مدل‌های پلیسه و کتان خاص',
    categoryId: 'shomiz',
    image: shomizIvoryImg,
    surfaceGradient: 'from-[#0d565b] via-[#147075] to-[#1d8a8e]',
  },
  {
    id: 'quad-jackets',
    tag: 'برش کلاسیک',
    title: 'جکت و کت زنانه',
    subtitle: 'فرم‌دهی شکیل و نیمه‌رسمی',
    categoryId: 'jackets',
    image: jacketTailoredImg,
    surfaceGradient: 'from-[#0f2d52] via-[#173e6e] to-[#23568f]',
  },
  {
    id: 'quad-bomber',
    tag: 'ترند و مدرن',
    title: 'بامبر و اسپرت',
    subtitle: 'کراپ و اورسایز خوش‌فرم',
    categoryId: 'bomber',
    image: bomberOliveImg,
    surfaceGradient: 'from-[#184c30] via-[#236b40] to-[#2b7a4b]',
  },
  {
    id: 'quad-trousers',
    tag: 'ایستایی کامل',
    title: 'شلوارهای خاص',
    subtitle: 'وایدلگ پیلی‌دار و راسته',
    categoryId: 'trousers',
    image: trousersBeigeImg,
    surfaceGradient: 'from-[#6b2618] via-[#8a2e1b] to-[#a63a24]',
  },
];

export const STYLE_HIGHLIGHTS_ROW_1: StyleHighlightItem[] = [
  { id: 'sh-1', name: 'ابریشم‌پوپلین', subtitle: 'درخشش ملایم و لطیف' },
  { id: 'sh-2', name: 'لینن‌ویسکوز', subtitle: 'تنفس‌پذیر با ریزش طبیعی' },
  { id: 'sh-3', name: 'ساتن‌تویل مات', subtitle: 'مناسب بامبرهای ترندی' },
  { id: 'sh-4', name: 'کرپ مازراتی', subtitle: 'ایستایی دقیق شلوار' },
  { id: 'sh-5', name: 'فوتر پشمی ظریف', subtitle: 'برش کلاسیک جکت‌ها' },
  { id: 'sh-6', name: 'حریر کرپ', subtitle: 'سبک و لطیف برای مهمانی' },
];

export const STYLE_HIGHLIGHTS_ROW_2: StyleHighlightItem[] = [
  { id: 'st-1', name: 'مینیمال مدرن', subtitle: 'خطوط تمیز و رنگ‌های خنثی' },
  { id: 'st-2', name: 'کژوال شیک', subtitle: 'آسایش در کنار ظاهری آراسته' },
  { id: 'st-3', name: 'نیمه‌رسمی', subtitle: 'مناسب دیدار کاری و مهمانی' },
  { id: 'st-4', name: 'لایه‌پوشی هوشمند', subtitle: 'ترکیب شومیز، جکت و بامبر' },
  { id: 'st-5', name: 'پالت اصفهان', subtitle: 'الهام از فیروزه‌ای، لاجوردی و عاجی' },
  { id: 'st-6', name: 'ترکیب آزاد', subtitle: 'قابلیت ست‌کردن تمام آیتم‌ها' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-shomiz-trousers',
    title: 'شومیز و شلوارهای خاص',
    subtitle: 'ترکیب‌های هماهنگ برای ساخت استایل شخصی شما',
    categoryId: 'sets',
    image: setSemiFormalImg,
  },
  {
    id: 'spot-jackets-bomber',
    title: 'جکت و بامبرهای ترند فصل',
    subtitle: 'از دوخت کلاسیک تا فرم‌های کژوال و آزاد',
    categoryId: 'jackets',
    image: jacketTailoredImg,
  },
];
