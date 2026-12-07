"use client";

import { useEffect, useState } from "react";
import {
  CalendarCheck2,
  Coffee,
  Compass,
  ExternalLink,
  Landmark,
  MapPin,
  Sparkles,
  Trees,
  Utensils,
} from "lucide-react";
import {
  EXTRA_LOCAL_SPOTS,
  TRAVEL_GUIDE_SPOTS,
  type ExtraLocalSpot,
  type GuideCategory,
  type TravelSpot,
} from "@/lib/mocan-data";
import { Button } from "@/components/ui/button";

const FILTER_OPTIONS: {
  value: GuideCategory;
  vi: string;
  en: string;
}[] = [
  { value: "all", vi: "Tất cả (6 điểm)", en: "All (6 spots)" },
  { value: "nearby", vi: "Gần Mộc An (≤ 4km)", en: "Nearby (≤ 4km)" },
  { value: "culture", vi: "Văn hóa – Di tích", en: "Culture & History" },
  { value: "nature", vi: "Thác & Cắm trại", en: "Nature & Camping" },
];

function getSpotIcon(category: TravelSpot["category"]) {
  if (category === "culture") return Landmark;
  if (category === "nature") return Trees;
  return Compass;
}

function getExtraIcon(kind: ExtraLocalSpot["kind"]) {
  if (kind === "cafe") return Coffee;
  if (kind === "food") return Utensils;
  return Trees;
}

function getTodayLunarInfo(): { lunarDay: number; marketTextVi: string; marketTextEn: string } | null {
  try {
    const parts = new Intl.DateTimeFormat("en-u-ca-chinese", {
      day: "numeric",
    }).formatToParts(new Date());
    const dayPart = parts.find((p) => p.type === "day")?.value;
    const lunarDay = dayPart ? Number.parseInt(dayPart, 10) : NaN;
    if (Number.isNaN(lunarDay) || lunarDay < 1 || lunarDay > 30) return null;

    const isDanh = lunarDay % 5 === 3; // 3, 8, 13, 18, 23, 28
    const isChao = lunarDay % 5 === 0; // 5, 10, 15, 20, 25, 30

    if (isDanh) {
      return {
        lunarDay,
        marketTextVi: `Hôm nay (${lunarDay} âm lịch) có phiên Chợ Dạnh (cách 1,5km)!`,
        marketTextEn: `Today (Lunar day ${lunarDay}) is Dạnh Market day (1.5 km away)!`,
      };
    }
    if (isChao) {
      return {
        lunarDay,
        marketTextVi: `Hôm nay (${lunarDay} âm lịch) có phiên Chợ Chạo (cách 4km)!`,
        marketTextEn: `Today (Lunar day ${lunarDay}) is Chạo Market day (4 km away)!`,
      };
    }
    return {
      lunarDay,
      marketTextVi: `Hôm nay là ngày ${lunarDay} âm lịch • Chợ Dạnh họp ngày 3, 8 ÂL | Chợ Chạo họp ngày 5, 10 ÂL`,
      marketTextEn: `Today is Lunar day ${lunarDay} • Dạnh Market: 3rd & 8th | Chạo Market: 5th & 10th lunar days`,
    };
  } catch {
    return null;
  }
}

export function TravelGuideSection() {
  const [lang, setLang] = useState<"vi" | "en">("vi");
  const [category, setCategory] = useState<GuideCategory>("all");
  const [lunarInfo, setLunarInfo] = useState<ReturnType<typeof getTodayLunarInfo>>(null);

  useEffect(() => {
    setLunarInfo(getTodayLunarInfo());
  }, []);

  const spots = TRAVEL_GUIDE_SPOTS.slice()
    .sort((a, b) => a.order - b.order)
    .filter((spot) => category === "all" || spot.category === category);

  return (
    <section id="cam-nang" className="py-20 px-4 sm:px-6 scroll-mt-16">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
              {lang === "vi"
                ? "Cẩm nang du lịch Kim Bôi – Hòa Bình"
                : "Kim Bôi – Hòa Bình Travel Guide"}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-3 text-balance">
              {lang === "vi"
                ? "6 điểm khám phá quanh Mộc An Hill"
                : "6 Must-Visit Spots Around Mộc An Hill"}
            </h2>
            <p className="text-zinc-400 max-w-2xl text-sm sm:text-base">
              {lang === "vi"
                ? "Tổng hợp từ cẩm nang trải nghiệm thực tế: từ con suối 100m, chợ phiên vùng cao đến suối khoáng nóng Kim Bôi."
                : "Curated from the Mộc An travel guide: from the nearby forest stream and highland markets to Kim Bôi hot springs."}
            </p>
          </div>

          <div className="inline-flex self-start md:self-auto rounded-xl bg-zinc-900 border border-zinc-800 p-1">
            <button
              type="button"
              onClick={() => setLang("vi")}
              className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
                lang === "vi"
                  ? "bg-emerald-500 text-zinc-950"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              Tiếng Việt
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
                lang === "en"
                  ? "bg-emerald-500 text-zinc-950"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              English
            </button>
          </div>
        </div>

        {/* Lunar market banner */}
        {lunarInfo && (
          <div className="mb-6 flex items-center gap-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 px-4 py-3 text-xs sm:text-sm text-emerald-200">
            <CalendarCheck2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>
              {lang === "vi" ? lunarInfo.marketTextVi : lunarInfo.marketTextEn}
            </span>
          </div>
        )}

        {/* Filter pills */}
        <div className="flex flex-wrap gap-2 mb-8">
          {FILTER_OPTIONS.map((opt) => {
            const active = category === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => setCategory(opt.value)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-colors ${
                  active
                    ? "bg-emerald-500 text-zinc-950 border-emerald-500 font-semibold"
                    : "bg-zinc-900 text-zinc-300 border-zinc-800 hover:border-zinc-700"
                }`}
              >
                {lang === "vi" ? opt.vi : opt.en}
              </button>
            );
          })}
        </div>

        {/* 6 spots grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {spots.map((spot) => {
            const content = spot[lang];
            const Icon = getSpotIcon(spot.category);
            const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
              spot.mapsQuery
            )}`;

            return (
              <article
                key={spot.id}
                className="flex flex-col justify-between bg-zinc-900/90 border border-zinc-800 rounded-2xl p-6 hover:border-emerald-500/35 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-2.5">
                      <span className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-bold text-sm">
                        {spot.order}
                      </span>
                      <Icon className="w-4 h-4 text-zinc-400" />
                    </div>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-zinc-950 border border-zinc-800 text-xs text-emerald-300 font-medium">
                      <MapPin className="w-3 h-3" />
                      {spot.distanceLabel}
                    </span>
                  </div>

                  <p className="text-[11px] uppercase tracking-wider text-zinc-400 font-semibold mb-1">
                    {content.shortTag}
                  </p>
                  <h3 className="text-lg font-bold text-zinc-50 mb-2.5">
                    {content.name}
                  </h3>
                  <p className="text-sm text-zinc-300 leading-relaxed mb-4">
                    {content.description}
                  </p>

                  {content.highlights && content.highlights.length > 0 && (
                    <ul className="space-y-1.5 mb-4 p-3 rounded-xl bg-zinc-950/70 border border-zinc-800/80 text-xs text-zinc-300">
                      {content.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <Sparkles className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <Button
                  asChild
                  variant="outline"
                  size="sm"
                  className="w-full border-zinc-700 bg-zinc-950 hover:bg-zinc-800 text-zinc-200 mt-2"
                >
                  <a href={mapsHref} target="_blank" rel="noopener noreferrer">
                    {lang === "vi" ? "Tìm đường Google Maps" : "Open in Google Maps"}
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </Button>
              </article>
            );
          })}
        </div>

        {/* Extra non-competing local spots */}
        <div className="mt-12 pt-10 border-t border-zinc-800/80">
          <div className="mb-6">
            <span className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
              {lang === "vi" ? "Gợi ý mở rộng quanh khu" : "More Nearby Picks"}
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-zinc-50 mt-1">
              {lang === "vi"
                ? "Điểm dạo chơi, cà phê & đặc sản Mường tiện đường"
                : "Local Cafés, Nature & Mường Dining"}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {EXTRA_LOCAL_SPOTS.map((spot) => {
              const content = spot[lang];
              const ExtraIcon = getExtraIcon(spot.kind);
              const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                spot.mapsQuery
              )}`;
              return (
                <div
                  key={spot.id}
                  className="flex flex-col justify-between bg-zinc-900/60 border border-zinc-800/90 rounded-2xl p-5 hover:border-emerald-500/30 transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400">
                        <ExtraIcon className="w-3.5 h-3.5" />
                        {content.badge}
                      </span>
                      <span className="text-[11px] text-zinc-400">
                        {spot.areaLabel}
                      </span>
                    </div>
                    <h4 className="text-base font-bold text-zinc-100 mb-2">
                      {content.name}
                    </h4>
                    <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed mb-4">
                      {content.description}
                    </p>
                  </div>
                  <a
                    href={mapsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
                  >
                    {lang === "vi" ? "Xem trên Google Maps" : "View on Google Maps"}
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
