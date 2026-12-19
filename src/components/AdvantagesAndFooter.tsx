import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ChevronUp,
  ChevronDown,
  Scissors,
  Layers,
  Sparkles,
  Shirt,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { BRAND } from '../data/brand';
import { CATEGORIES, type CategoryId } from '../data/categories';
import { useStore } from '../context/StoreContext';
import { BrandLogo } from './BrandLogo';

const HIGHLIGHTS = [
  {
    id: 'h-1',
    title: 'شومیز و شلوار خاص',
    desc: 'تمرکز بر مدل‌های زنانه متمایز',
    icon: Shirt,
  },
  {
    id: 'h-2',
    title: 'قابلیت ترکیب استایل',
    desc: 'پیشنهاد ست‌کردن هماهنگ لباس‌ها',
    icon: Layers,
  },
  {
    id: 'h-3',
    title: 'برش مدرن و دقیق',
    desc: 'سبک کژوال، نیمه‌رسمی و ترند روز',
    icon: Scissors,
  },
  {
    id: 'h-4',
    title: 'تنوع رنگ و سایز',
    desc: 'انتخاب شفاف نسخه و موجودی نمونه',
    icon: Sparkles,
  },
  {
    id: 'h-5',
    title: 'موقعیت اصفهان',
    desc: 'هویت الهام‌گرفته از ظرافت اصیل',
    icon: MapPin,
  },
  {
    id: 'h-6',
    title: 'سبد خرید ماندگار',
    desc: 'ذخیره اختصاصی در حافظه مرورگر',
    icon: ShieldCheck,
  },
];

interface FooterAccordionGroup {
  id: string;
  title: string;
  links: { label: string; category?: CategoryId; productId?: string; action?: 'info' | 'mag' }[];
}

const FOOTER_GROUPS: FooterAccordionGroup[] = [
  {
    id: 'fg-categories',
    title: 'دسته‌بندی لباس‌ها',
    links: CATEGORIES.filter((c) => c.id !== 'all').map((c) => ({
      label: c.title,
      category: c.id,
    })),
  },
  {
    id: 'fg-featured',
    title: 'مدل‌های منتخب',
    links: [
      { label: 'شومیز پلیسه نیلوفر', productId: 'mz-shomiz-ivory' },
      { label: 'جکت کوتاه کلاسیک دیبا', productId: 'mz-jacket-lapis' },
      { label: 'بامبر کراپ ساتن آوا', productId: 'mz-bomber-sage' },
      { label: 'شلوار وایدلگ سارینا', productId: 'mz-trousers-sand' },
      { label: 'ست دو تکه بهار', productId: 'mz-set-terracotta' },
    ],
  },
  {
    id: 'fg-guide',
    title: 'راهنمای مزون',
    links: [
      { label: 'مجله استایل و مراقبت پارچه', action: 'mag' },
      { label: 'درباره پیش‌نمایش برند', action: 'info' },
    ],
  },
];

export function AdvantagesAndFooter() {
  const navigate = useNavigate();
  const { setActiveCategory, setIsPreviewInfoOpen } = useStore();
  const [openAccordion, setOpenAccordion] = useState<string | null>('fg-categories');

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLinkClick = (item: FooterAccordionGroup['links'][number]) => {
    if (item.productId) {
      navigate(`/product/${item.productId}`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (item.category) {
      setActiveCategory(item.category);
      navigate('/');
      window.setTimeout(() => {
        document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else if (item.action === 'mag') {
      navigate('/');
      window.setTimeout(() => {
        document.getElementById('magazine-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      setIsPreviewInfoOpen(true);
    }
  };

  return (
    <>
      {/* Storefront Highlights Strip */}
      <section className="py-8 sm:py-10">
        <div className="max-w-[1340px] mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 h-px bg-[var(--brand-border)]" aria-hidden="true" />
            <h2 className="text-base sm:text-xl font-extrabold text-[var(--brand-text)] whitespace-nowrap">
              ویژگی‌های {BRAND.persianName}
            </h2>
            <div className="flex-1 h-px bg-[var(--brand-border)]" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-4">
            {HIGHLIGHTS.map((item, idx) => {
              const Icon = item.icon;
              const iconTones = [
                'bg-[#147075]/12 text-[#147075]',
                'bg-[#0f2d52]/10 text-[#0f2d52]',
                'bg-[#a63a24]/11 text-[#a63a24]',
                'bg-[#236b40]/11 text-[#236b40]',
                'bg-[#9e7b2d]/14 text-[#856522]',
                'bg-[#1d8a8e]/12 text-[#147075]',
              ];
              return (
                <div
                  key={item.id}
                  className="bg-[var(--brand-surface)] rounded-2xl border border-[var(--brand-border)] p-3.5 sm:p-5 flex flex-col items-center text-center shadow-xs"
                >
                  <div
                    className={`w-11 h-11 rounded-2xl flex items-center justify-center mb-3 ${
                      iconTones[idx % iconTones.length]
                    }`}
                  >
                    <Icon className="w-5 h-5" strokeWidth={1.7} />
                  </div>
                  <h3 className="text-xs sm:text-sm font-bold text-[var(--brand-text)]">
                    {item.title}
                  </h3>
                  <p className="hidden sm:block text-[11px] text-[var(--brand-muted)] mt-1 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Royal Lapis Curved-Notch Footer */}
      <footer className="relative lapis-tile-surface text-slate-200 mt-4 pt-6 pb-24 md:pb-8">
        <div className="hidden md:flex justify-center -mt-6 mb-6">
          <button
            type="button"
            onClick={scrollToTop}
            className="bg-[var(--brand-background)] text-[var(--brand-text)] hover:text-[var(--brand-primary)] rounded-b-2xl px-6 py-2.5 inline-flex items-center gap-2 text-xs font-bold shadow-sm transition-colors cursor-pointer"
          >
            <span>بازگشت به بالا</span>
            <ChevronUp className="w-4 h-4" />
          </button>
        </div>

        <div className="max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 pb-6 border-b border-white/10">
            <Link to="/" onClick={scrollToTop}>
              <BrandLogo tone="light" />
            </Link>

            <button
              type="button"
              onClick={scrollToTop}
              className="md:hidden inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold text-white cursor-pointer"
            >
              <span>برگشت به بالا</span>
              <ChevronUp className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 py-7">
            <div className="md:col-span-5 space-y-3">
              <h3 className="text-sm font-bold text-white">
                {BRAND.persianName} ({BRAND.location}) — {BRAND.domainTitle}
              </h3>
              <p className="text-xs sm:text-sm text-[#dce2e6] leading-relaxed max-w-md">
                {BRAND.description}
              </p>
              <p className="text-xs text-[#dfd2b8]">شعار برند: «{BRAND.slogan}»</p>
            </div>

            {/* Desktop Link Columns */}
            <div className="hidden md:grid md:col-span-7 grid-cols-3 gap-6">
              {FOOTER_GROUPS.map((group) => (
                <div key={group.id}>
                  <h4 className="text-sm font-bold text-white mb-3">{group.title}</h4>
                  <ul className="space-y-2">
                    {group.links.map((lnk) => (
                      <li key={lnk.label}>
                        <button
                          type="button"
                          onClick={() => handleLinkClick(lnk)}
                          className="text-xs text-[#dce2e6] hover:text-white transition-colors cursor-pointer"
                        >
                          {lnk.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Mobile Accordion Link Groups */}
            <div className="md:hidden space-y-2.5">
              {FOOTER_GROUPS.map((group) => {
                const isOpen = openAccordion === group.id;
                return (
                  <div
                    key={group.id}
                    className="rounded-2xl bg-white/10 overflow-hidden border border-white/10"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenAccordion(isOpen ? null : group.id)}
                      aria-expanded={isOpen}
                      className="w-full px-4 py-3 flex items-center justify-between text-xs font-bold text-white cursor-pointer"
                    >
                      <span>{group.title}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <ul className="px-4 pb-3 space-y-2 border-t border-white/10 pt-2.5">
                        {group.links.map((lnk) => (
                          <li key={lnk.label}>
                            <button
                              type="button"
                              onClick={() => handleLinkClick(lnk)}
                              className="text-xs text-[#dce2e6] hover:text-white w-full text-right py-1 cursor-pointer"
                            >
                              {lnk.label}
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-4 border-t border-[var(--brand-gold)]/25 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-[#dce2e6]">
            <p>{BRAND.previewNotice}</p>
            <p dir="ltr" className="text-[var(--brand-gold-light)] font-medium">
              {BRAND.latinName} · {BRAND.location}
            </p>
          </div>
        </div>
        <div className="logo-mosaic-stripe absolute bottom-0 inset-x-0" aria-hidden="true" />
      </footer>
    </>
  );
}
