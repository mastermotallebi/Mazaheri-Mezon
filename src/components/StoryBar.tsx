import { useRef } from 'react';
import {
  Sparkles,
  Shirt,
  Layers,
  Scissors,
  Wind,
  Palette,
  Gem,
  MapPin,
} from 'lucide-react';
import { STORIES, type StoryIconKey } from '../data/stories';
import { useStore } from '../context/StoreContext';

const STORY_ICON_MAP: Record<StoryIconKey, typeof Shirt> = {
  sparkles: Sparkles,
  shirt: Shirt,
  layers: Layers,
  scissors: Scissors,
  wind: Wind,
  swatch: Palette,
  gem: Gem,
  mapPin: MapPin,
};

export function StoryBar() {
  const { setActiveStoryId } = useStore();
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const handleOpenStory = (storyId: string) => {
    setActiveStoryId(storyId);
  };

  return (
    <section aria-label="استوری‌های منتخب مزون مظاهری" className="py-4 sm:py-5">
      <div className="max-w-[1380px] mx-auto">
        <div className="overflow-x-auto no-scrollbar">
          {/* w-max + mx-auto centers the group when it fits, while keeping start/end 100% reachable when scrolling */}
          <div className="flex items-start gap-4 sm:gap-6 w-max mx-auto px-4 sm:px-6 pt-1 pb-2">
            {STORIES.map((story) => {
              const IconComponent = STORY_ICON_MAP[story.icon];
              return (
                <button
                  key={story.id}
                  ref={(el) => {
                    triggerRefs.current[story.id] = el;
                  }}
                  type="button"
                  data-story-trigger={story.id}
                  onClick={() => handleOpenStory(story.id)}
                  className="group flex flex-col items-center w-[76px] sm:w-[86px] shrink-0 focus:outline-none cursor-pointer"
                >
                  {/* Circular Story Frame with mosaic ring echoing the exact Mazaheri logo wheel */}
                  <div
                    dir="ltr"
                    className="relative flex items-center justify-center w-[74px] h-[74px] sm:w-[84px] sm:h-[84px] rounded-full p-[3px] logo-story-ring shadow-[0_6px_18px_rgba(15,45,82,0.18)] transition-transform duration-200 group-hover:scale-[1.04] group-focus-visible:outline-2 group-focus-visible:outline-[var(--brand-primary)]"
                  >
                    <div className="w-full h-full rounded-full p-[2px] bg-[var(--brand-background)]">
                      <div className="w-full h-full rounded-full bg-[var(--brand-dark)] text-[#f4f1e8] flex items-center justify-center">
                        <IconComponent
                          className="w-7 h-7 sm:w-8 sm:h-8 shrink-0 text-[var(--brand-gold-light)]"
                          strokeWidth={1.6}
                          aria-hidden="true"
                        />
                      </div>
                    </div>

                    {story.badge && (
                      <span
                        dir="rtl"
                        className={`absolute -bottom-2 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-md text-white text-[10px] font-bold leading-none shadow-sm whitespace-nowrap ${
                          story.badge === 'پیشنهاد'
                            ? 'bg-[var(--brand-secondary)]'
                            : 'bg-[var(--brand-accent-warm)]'
                        }`}
                      >
                        {story.badge}
                      </span>
                    )}
                  </div>

                  <span className="mt-3 text-[11px] sm:text-xs font-medium text-[var(--brand-text)] text-center leading-tight line-clamp-1 w-full">
                    {story.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
