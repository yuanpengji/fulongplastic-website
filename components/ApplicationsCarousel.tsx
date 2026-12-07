"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { Locale } from "@/lib/content";

type ApplicationSlide = {
  image: string;
  zh: string;
  en: string;
  alt: { zh: string; en: string };
};

export function ApplicationsCarousel({ items, locale }: { items: ApplicationSlide[]; locale: Locale }) {
  const [index, setIndex] = useState(0);
  const count = items.length;

  useEffect(() => {
    if (count < 2) return;

    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % count);
    }, 8000);

    return () => window.clearInterval(timer);
  }, [count]);

  function move(direction: number) {
    if (count < 2) return;
    setIndex((current) => (current + direction + count) % count);
  }

  return (
    <div data-applications-carousel className="group relative mt-8 overflow-hidden rounded-lg border border-line bg-black">
      <div data-applications-track className="flex transition-transform duration-500 ease-out" style={{ transform: `translateX(${-index * 100}%)` }}>
        {items.map((item) => (
          <figure key={item.image} className="flex h-[300px] w-full shrink-0 flex-col md:h-[380px] lg:h-[460px]">
            <div className="relative min-h-0 flex-1">
              <Image src={item.image} alt={item.alt[locale]} fill className="object-contain" sizes="100vw" />
            </div>
            <figcaption className="shrink-0 px-4 py-3 text-center text-sm font-semibold text-slate-100">{item[locale]}</figcaption>
          </figure>
        ))}
      </div>
      <button type="button" data-applications-prev aria-label={locale === "zh" ? "上一张" : "Previous"} onClick={() => move(-1)} className="absolute left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-black/70 text-2xl text-slate-100">
        &#8249;
      </button>
      <button type="button" data-applications-next aria-label={locale === "zh" ? "下一张" : "Next"} onClick={() => move(1)} className="absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-black/70 text-2xl text-slate-100">
        &#8250;
      </button>
    </div>
  );
}
