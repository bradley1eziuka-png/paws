import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import type { CustomerReview } from "@/lib/reviews";
import { cn } from "@/lib/utils";

// Google's brand colours; used only for the star rating and the small "G" mark.
const STAR_GOLD = "#FBBC04";

// Initial-letter avatars. Colours are dark enough for white text (≥ 4.5:1).
const AVATAR_COLORS = [
  "#1A73E8",
  "#188038",
  "#B45309",
  "#9334E6",
  "#D93025",
  "#007B83",
  "#5F6368",
  "#A50E5C",
];

function initials(name: string) {
  const parts = name.trim().split(/\s+/);
  return (
    (parts[0]?.[0] ?? "") + (parts.length > 1 ? (parts.at(-1)?.[0] ?? "") : "")
  ).toUpperCase();
}

export function GoogleG({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden className={className}>
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
      />
      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
      />
      <path
        fill="#FBBC05"
        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
      />
    </svg>
  );
}

export function Stars({
  rating = 5,
  className,
  decorative = false,
}: {
  rating?: number;
  className?: string;
  /** Hide from assistive tech (use when adjacent text already says what this is). */
  decorative?: boolean;
}) {
  return (
    <span
      {...(decorative
        ? { "aria-hidden": true }
        : { role: "img", "aria-label": `${rating} out of 5 stars` })}
      className={cn("inline-flex gap-0.5", className)}
    >
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 24 24" aria-hidden className="size-5" fill={STAR_GOLD}>
          <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
        </svg>
      ))}
    </span>
  );
}

function ReviewCard({ review, index }: { review: CustomerReview; index: number }) {
  return (
    <li className="flex shrink-0 basis-full snap-start md:basis-[calc((100%-1.5rem)/2)] lg:basis-[calc((100%-3rem)/3)]">
      <article className="flex w-full flex-col rounded-2xl border border-[#dadce0] bg-white p-6 shadow-[0_1px_3px_rgba(60,64,67,0.15),0_1px_2px_rgba(60,64,67,0.1)]">
        <header className="flex items-center gap-3">
          <span
            aria-hidden
            className="flex size-11 shrink-0 items-center justify-center rounded-full text-base font-medium text-white"
            style={{ backgroundColor: AVATAR_COLORS[index % AVATAR_COLORS.length]! }}
          >
            {initials(review.name)}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[0.95rem] font-bold text-[#202124]">{review.name}</p>
            <p className="text-xs text-[#5f6368]">Google review</p>
          </div>
          <GoogleG className="size-5 shrink-0" />
        </header>
        <Stars rating={review.rating} className="mt-4" />
        <blockquote className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-[#3c4043]">
          {review.text}
        </blockquote>
        {review.excerpt && <p className="mt-3 text-xs italic text-[#5f6368]">Review excerpt</p>}
      </article>
    </li>
  );
}

const arrowBtn =
  "inline-flex size-11 items-center justify-center rounded-full border border-[#dadce0] bg-white text-[#202124] shadow-sm transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 aria-disabled:cursor-default aria-disabled:opacity-40 aria-disabled:hover:bg-white";

/**
 * Dependency-free review carousel built on native scroll-snap: swipe works on
 * touch devices, every review is in the server-rendered HTML, and nothing
 * auto-advances. 1 card per view on phones, 2 on tablets, 3 on desktop (set by
 * the card widths in ReviewCard); the buttons and dots page by whatever fits.
 */
export function ReviewCarousel({
  reviews,
  label = "Customer reviews",
}: {
  reviews: CustomerReview[];
  label?: string;
}) {
  const scroller = useRef<HTMLUListElement>(null);
  const [view, setView] = useState({ page: 0, pages: reviews.length, perView: 1 });

  const geometry = useCallback(() => {
    const el = scroller.current;
    const first = el?.firstElementChild as HTMLElement | null | undefined;
    if (!el || !first) return null;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const step = first.offsetWidth + gap;
    const perView = Math.max(1, Math.round((el.clientWidth + gap) / step));
    const maxIndex = Math.max(0, reviews.length - perView);
    return { el, step, perView, maxIndex, pages: Math.ceil(reviews.length / perView) };
  }, [reviews.length]);

  const measure = useCallback(() => {
    const g = geometry();
    if (!g) return;
    const index = Math.min(g.maxIndex, Math.max(0, Math.round(g.el.scrollLeft / g.step)));
    const page = index >= g.maxIndex ? g.pages - 1 : Math.round(index / g.perView);
    setView((v) =>
      v.page === page && v.pages === g.pages && v.perView === g.perView
        ? v
        : { page, pages: g.pages, perView: g.perView },
    );
  }, [geometry]);

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    const ro = new ResizeObserver(onScroll);
    ro.observe(el);
    measure();
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("scroll", onScroll);
      ro.disconnect();
    };
  }, [measure]);

  const goToPage = (page: number) => {
    const g = geometry();
    if (!g) return;
    const p = Math.min(g.pages - 1, Math.max(0, page));
    const index = Math.min(g.maxIndex, p * g.perView);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    g.el.scrollTo({ left: index * g.step, behavior: reduce ? "auto" : "smooth" });
  };

  const atStart = view.page <= 0;
  const atEnd = view.page >= view.pages - 1;

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goToPage(view.page + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goToPage(view.page - 1);
    }
  };

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label}>
      <ul
        ref={scroller}
        tabIndex={0}
        onKeyDown={onKeyDown}
        aria-label={`${label}, use the left and right arrow keys to browse`}
        className="flex snap-x snap-mandatory gap-6 overflow-x-auto overscroll-x-contain scroll-smooth pb-3 pt-1 [scrollbar-width:none] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 [&::-webkit-scrollbar]:hidden"
      >
        {reviews.map((r, i) => (
          <ReviewCard key={r.name} review={r} index={i} />
        ))}
      </ul>

      {view.pages > 1 && (
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-3">
          <button
            type="button"
            aria-label="Previous reviews"
            aria-disabled={atStart}
            onClick={() => !atStart && goToPage(view.page - 1)}
            className={arrowBtn}
          >
            <ChevronLeft className="size-5" aria-hidden />
          </button>
          <div
            className="order-last flex w-full flex-wrap items-center justify-center sm:order-none sm:w-auto sm:gap-2"
            role="group"
            aria-label="Choose reviews"
          >
            {Array.from({ length: view.pages }, (_, p) => (
              <button
                key={p}
                type="button"
                aria-label={`Go to reviews page ${p + 1} of ${view.pages}`}
                aria-current={p === view.page ? "true" : undefined}
                tabIndex={-1}
                onClick={() => goToPage(p)}
                className="flex h-6 w-[18px] items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:w-6"
              >
                <span
                  className={cn(
                    "block rounded-full transition-all",
                    p === view.page ? "h-2.5 w-4 bg-primary sm:w-6" : "size-2.5 bg-[#bdc1c6]",
                  )}
                />
              </button>
            ))}
          </div>
          <button
            type="button"
            aria-label="Next reviews"
            aria-disabled={atEnd}
            onClick={() => !atEnd && goToPage(view.page + 1)}
            className={arrowBtn}
          >
            <ChevronRight className="size-5" aria-hidden />
          </button>
        </div>
      )}
    </div>
  );
}
