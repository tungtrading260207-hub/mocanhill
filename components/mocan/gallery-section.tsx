"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand } from "lucide-react";
import {
  GALLERY_ITEMS,
  type GalleryCategory,
} from "@/lib/mocan-data";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";

const CATEGORY_TABS: { value: GalleryCategory; label: string }[] = [
  { value: "all", label: "Tất cả (9)" },
  { value: "overview", label: "Toàn cảnh & Kiến trúc" },
  { value: "living", label: "Sinh hoạt & Nghỉ ngơi" },
  { value: "nature", label: "Thiên nhiên & Sân vườn" },
];

export function GallerySection() {
  const [category, setCategory] = useState<GalleryCategory>("all");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filteredItems =
    category === "all"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === category);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + filteredItems.length) % filteredItems.length;
    });
  }, [filteredItems.length]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % filteredItems.length;
    });
  }, [filteredItems.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, handlePrev, handleNext]);

  const currentItem =
    activeIndex !== null ? filteredItems[activeIndex] ?? null : null;

  return (
    <section id="khong-gian" className="py-20 px-4 sm:px-6 scroll-mt-16">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10 text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
            Thư viện ảnh thực tế
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-3 text-balance">
            Không gian Mộc An Hill
          </h2>
          <p className="text-zinc-400 max-w-xl mx-auto text-sm sm:text-base">
            Bấm vào từng ảnh để xem phóng to toàn màn hình và lướt xem chi tiết khuôn viên 3.000m²
          </p>
          <div className="h-1 w-16 bg-emerald-500 mx-auto mt-5 rounded-full" />
        </div>

        <div className="flex justify-center mb-8">
          <Tabs
            value={category}
            onValueChange={(val) => {
              setCategory(val as GalleryCategory);
              setActiveIndex(null);
            }}
          >
            <TabsList className="bg-zinc-900 border border-zinc-800 h-auto flex-wrap justify-center p-1 gap-1">
              {CATEGORY_TABS.map((tab) => (
                <TabsTrigger
                  key={tab.value}
                  value={tab.value}
                  className="text-xs sm:text-sm px-3 py-1.5 data-[state=active]:bg-emerald-500 data-[state=active]:text-zinc-950 font-medium"
                >
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="group relative overflow-hidden rounded-2xl aspect-[4/3] bg-zinc-900 border border-zinc-800/80 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transform group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/85 via-zinc-950/15 to-transparent opacity-80 sm:opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4">
                <div className="self-end w-8 h-8 rounded-full bg-zinc-950/70 border border-zinc-700 flex items-center justify-center text-zinc-200">
                  <Expand className="w-4 h-4" />
                </div>
                <p className="text-sm font-medium text-zinc-100">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>

        <Dialog
          open={activeIndex !== null}
          onOpenChange={(open) => {
            if (!open) setActiveIndex(null);
          }}
        >
          <DialogContent className="max-w-4xl w-[95vw] bg-zinc-950 border-zinc-800 p-2 sm:p-4">
            <DialogTitle className="sr-only">
              {currentItem ? currentItem.alt : "Xem ảnh Mộc An Hill"}
            </DialogTitle>
            {currentItem && (
              <div className="relative">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-zinc-900">
                  <Image
                    src={currentItem.src}
                    alt={currentItem.alt}
                    fill
                    sizes="95vw"
                    className="object-contain"
                  />
                </div>

                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Ảnh trước"
                      className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-zinc-950/80 border border-zinc-700 text-zinc-100 flex items-center justify-center hover:bg-zinc-800 transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Ảnh tiếp theo"
                      className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-zinc-950/80 border border-zinc-700 text-zinc-100 flex items-center justify-center hover:bg-zinc-800 transition-colors"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}

                <div className="flex items-center justify-between gap-4 pt-3 px-1 text-sm text-zinc-300">
                  <span>{currentItem.caption}</span>
                  <span className="text-xs text-zinc-500 shrink-0">
                    {(activeIndex ?? 0) + 1} / {filteredItems.length}
                  </span>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
