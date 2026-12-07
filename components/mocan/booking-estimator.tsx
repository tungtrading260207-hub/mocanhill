"use client";

import { useState, useEffect, useMemo } from "react";
import {
  addDays,
  differenceInCalendarDays,
  eachDayOfInterval,
  format,
  getDay,
  nextSaturday,
  startOfDay,
} from "date-fns";
import { vi } from "date-fns/locale";
import type { DateRange } from "react-day-picker";
import {
  CalendarDays,
  Copy,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  RotateCcw,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import {
  CLEANING_TIERS,
  EXTRA_SERVICES,
  SITE_CONFIG,
  formatVnd,
  type CleaningTier,
} from "@/lib/mocan-data";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";

const STORAGE_KEY = "mocan_estimator_draft_v1";

interface PersistedDraft {
  fromIso?: string;
  toIso?: string;
  guests: number;
  quantities: Record<"charcoal" | "firewood" | "speaker", number>;
  cleaningId: CleaningTier["id"];
  note: string;
}

const DEFAULT_QUANTITIES: PersistedDraft["quantities"] = {
  charcoal: 2,
  firewood: 1,
  speaker: 1,
};

async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }
  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function BookingEstimator() {
  const [mounted, setMounted] = useState(false);
  const [today, setToday] = useState<Date | undefined>(undefined);
  const [dateRange, setDateRange] = useState<DateRange | undefined>(undefined);
  const [guests, setGuests] = useState<number>(SITE_CONFIG.defaultGuests);
  const [quantities, setQuantities] =
    useState<PersistedDraft["quantities"]>(DEFAULT_QUANTITIES);
  const [cleaningId, setCleaningId] = useState<CleaningTier["id"]>("none");
  const [note, setNote] = useState("");

  useEffect(() => {
    const now = startOfDay(new Date());
    setToday(now);

    const defaultSat = nextSaturday(now);
    const defaultRange: DateRange = {
      from: defaultSat,
      to: addDays(defaultSat, 1),
    };

    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<PersistedDraft>;
        if (typeof parsed.guests === "number") {
          setGuests(
            Math.min(
              SITE_CONFIG.maxGuests,
              Math.max(SITE_CONFIG.minGuests, parsed.guests)
            )
          );
        }
        if (parsed.quantities) {
          setQuantities({
            charcoal: Math.max(0, Math.min(20, parsed.quantities.charcoal ?? 2)),
            firewood: Math.max(0, Math.min(5, parsed.quantities.firewood ?? 1)),
            speaker: Math.max(0, Math.min(5, parsed.quantities.speaker ?? 1)),
          });
        }
        if (
          parsed.cleaningId === "none" ||
          parsed.cleaningId === "standard" ||
          parsed.cleaningId === "party"
        ) {
          setCleaningId(parsed.cleaningId);
        }
        if (typeof parsed.note === "string") {
          setNote(parsed.note.slice(0, 300));
        }
        if (parsed.fromIso) {
          const from = startOfDay(new Date(parsed.fromIso));
          const to = parsed.toIso
            ? startOfDay(new Date(parsed.toIso))
            : undefined;
          if (!Number.isNaN(from.getTime()) && from >= now) {
            setDateRange({
              from,
              to: to && !Number.isNaN(to.getTime()) && to > from ? to : undefined,
            });
            setMounted(true);
            return;
          }
        }
      }
    } catch {
      // Ignore malformed localStorage
    }

    setDateRange(defaultRange);
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    try {
      const draft: PersistedDraft = {
        fromIso: dateRange?.from?.toISOString(),
        toIso: dateRange?.to?.toISOString(),
        guests,
        quantities,
        cleaningId,
        note,
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
    } catch {
      // Ignore storage quota errors
    }
  }, [mounted, dateRange, guests, quantities, cleaningId, note]);

  const estimate = useMemo(() => {
    const from = dateRange?.from;
    const to = dateRange?.to;
    const hasValidRange = Boolean(from && to && to > from);

    let weekdayNights = 0;
    let weekendNights = 0;

    if (hasValidRange && from && to) {
      const nights = differenceInCalendarDays(to, from);
      const stayDays = eachDayOfInterval({
        start: from,
        end: addDays(to, -1),
      });
      for (const day of stayDays) {
        const dow = getDay(day);
        if (dow === 5 || dow === 6) {
          weekendNights += 1;
        } else {
          weekdayNights += 1;
        }
      }
      if (weekdayNights + weekendNights !== nights) {
        weekdayNights = nights;
        weekendNights = 0;
      }
    }

    const totalNights = weekdayNights + weekendNights;
    const stayMin =
      weekdayNights * SITE_CONFIG.weekdayRate +
      weekendNights * SITE_CONFIG.weekendRateMin;
    const stayMax =
      weekdayNights * SITE_CONFIG.weekdayRate +
      weekendNights * SITE_CONFIG.weekendRateMax;

    const extrasTotal = EXTRA_SERVICES.reduce(
      (sum, svc) => sum + quantities[svc.id] * svc.unitPrice,
      0
    );
    const cleaningTier =
      CLEANING_TIERS.find((t) => t.id === cleaningId) ?? CLEANING_TIERS[0];

    const grandMin = stayMin + extrasTotal + cleaningTier.price;
    const grandMax = stayMax + extrasTotal + cleaningTier.price;

    return {
      hasValidRange,
      totalNights,
      weekdayNights,
      weekendNights,
      stayMin,
      stayMax,
      extrasTotal,
      cleaningTier,
      grandMin,
      grandMax,
    };
  }, [dateRange, quantities, cleaningId]);

  const zaloMessage = useMemo(() => {
    const dateLine =
      dateRange?.from && dateRange?.to
        ? `${format(dateRange.from, "dd/MM/yyyy", { locale: vi })} -> ${format(
            dateRange.to,
            "dd/MM/yyyy",
            { locale: vi }
          )} (${estimate.totalNights} đêm)`
        : dateRange?.from
          ? `Từ ${format(dateRange.from, "dd/MM/yyyy", { locale: vi })} (chưa chọn ngày về)`
          : "Chưa chốt ngày cụ thể";

    const chosenExtras = EXTRA_SERVICES.filter(
      (svc) => quantities[svc.id] > 0
    ).map((svc) => `- ${svc.name}: ${quantities[svc.id]} ${svc.unitLabel}`);

    if (estimate.cleaningTier.price > 0) {
      chosenExtras.push(
        `- ${estimate.cleaningTier.label} (${formatVnd(estimate.cleaningTier.price)})`
      );
    }

    const estimateLine = estimate.hasValidRange
      ? estimate.grandMin === estimate.grandMax
        ? formatVnd(estimate.grandMin)
        : `${formatVnd(estimate.grandMin)} – ${formatVnd(estimate.grandMax)}`
      : "Cần báo giá theo ngày";

    const lines = [
      `Chào ${SITE_CONFIG.hostName} (Mộc An Hill), đoàn mình muốn hỏi lịch trống & báo giá thuê trọn khu:`,
      `• Thời gian: ${dateLine}`,
      `• Số lượng: ${guests} người`,
      chosenExtras.length > 0
        ? `• Dịch vụ thêm:\n${chosenExtras.join("\n")}`
        : "• Dịch vụ thêm: Chưa chọn thêm",
      `• Dự toán tham khảo trên web: ${estimateLine}`,
    ];

    if (note.trim()) {
      lines.push(`• Ghi chú: ${note.trim()}`);
    }

    return lines.join("\n");
  }, [dateRange, estimate, guests, quantities, note]);

  const applyWeekendPreset = (nights: 1 | 2) => {
    const base = today ?? startOfDay(new Date());
    const sat = nextSaturday(base);
    const from = nights === 2 ? addDays(sat, -1) : sat;
    const to = addDays(from, nights);
    setDateRange({ from, to });
  };

  const handleReset = () => {
    const base = today ?? startOfDay(new Date());
    const sat = nextSaturday(base);
    setDateRange({ from: sat, to: addDays(sat, 1) });
    setGuests(SITE_CONFIG.defaultGuests);
    setQuantities(DEFAULT_QUANTITIES);
    setCleaningId("none");
    setNote("");
    toast.info("Đã đặt lại bảng dự toán về mặc định");
  };

  const handleCopyOnly = async () => {
    const ok = await copyTextToClipboard(zaloMessage);
    if (ok) {
      toast.success("Đã sao chép nội dung đặt phòng!");
    } else {
      toast.error("Không thể tự sao chép, bạn vui lòng bôi đen nội dung để copy.");
    }
  };

  const handleCopyAndOpenZalo = async () => {
    const ok = await copyTextToClipboard(zaloMessage);
    if (ok) {
      toast.success("Đã copy thông tin! Đang mở Zalo Mr Tùng...");
    } else {
      toast.info("Đang mở Zalo Mr Tùng...");
    }
    window.open(SITE_CONFIG.zaloUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="du-toan" className="py-20 px-4 sm:px-6 scroll-mt-16">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
            Công cụ tính nhanh trên trình duyệt
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-3 text-balance">
            Dự toán chi phí & Đặt lịch trọn khu
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto text-sm sm:text-base">
            Chọn ngày dự kiến, số khách và dịch vụ đi kèm để xem mức chi phí tham khảo, sau đó gửi nhanh sang Zalo {SITE_CONFIG.hostName} chỉ với 1 bấm.
          </p>
          <div className="h-1 w-16 bg-emerald-500 mx-auto mt-5 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Controls */}
          <div className="lg:col-span-7 space-y-6">
            {/* Step 1: Calendar */}
            <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-2.5">
                  <CalendarDays className="w-5 h-5 text-emerald-400" />
                  <h3 className="font-bold text-base sm:text-lg">
                    1. Chọn ngày nhận – trả khu
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => applyWeekendPreset(1)}
                    className="border-zinc-700 bg-zinc-950 text-xs hover:bg-zinc-800"
                  >
                    T7–CN (1 đêm)
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => applyWeekendPreset(2)}
                    className="border-zinc-700 bg-zinc-950 text-xs hover:bg-zinc-800"
                  >
                    T6–CN (2 đêm)
                  </Button>
                </div>
              </div>

              <div className="flex justify-center overflow-x-auto pb-2">
                {mounted && today ? (
                  <Calendar
                    mode="range"
                    selected={dateRange}
                    onSelect={setDateRange}
                    locale={vi}
                    disabled={{ before: today }}
                    numberOfMonths={1}
                    className="rounded-xl border border-zinc-800 bg-zinc-950/70 p-3"
                  />
                ) : (
                  <div className="h-[310px] w-full max-w-[320px] rounded-xl border border-zinc-800 bg-zinc-950/60 animate-pulse" />
                )}
              </div>
              <p className="text-xs text-zinc-400 text-center mt-2">
                Ngày thường: ~3,5tr/đêm • Cuối tuần (T6, T7) / Lễ: ~4,5tr – 5tr/đêm
              </p>
            </div>

            {/* Step 2: Guests */}
            <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-5 sm:p-6">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <Users className="w-5 h-5 text-emerald-400" />
                  <div>
                    <h3 className="font-bold text-base sm:text-lg">
                      2. Số lượng khách dự kiến
                    </h3>
                    <p className="text-xs text-zinc-400">
                      Sức chứa tiêu chuẩn {SITE_CONFIG.capacityText}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    aria-label="Giảm số khách"
                    onClick={() =>
                      setGuests((g) => Math.max(SITE_CONFIG.minGuests, g - 1))
                    }
                    className="h-9 w-9 border-zinc-700 bg-zinc-950"
                  >
                    <Minus className="w-4 h-4" />
                  </Button>
                  <span className="w-16 text-center font-bold text-base tabular-nums">
                    {guests} người
                  </span>
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    aria-label="Tăng số khách"
                    onClick={() =>
                      setGuests((g) => Math.min(SITE_CONFIG.maxGuests, g + 1))
                    }
                    className="h-9 w-9 border-zinc-700 bg-zinc-950"
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Step 3: Extra services */}
            <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-5 sm:p-6 space-y-5">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-base sm:text-lg">
                  3. Dịch vụ thêm (tùy chọn)
                </h3>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-emerald-400 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Đặt lại
                </button>
              </div>

              <div className="space-y-3">
                {EXTRA_SERVICES.map((svc) => {
                  const qty = quantities[svc.id];
                  return (
                    <div
                      key={svc.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl bg-zinc-950/70 border border-zinc-800/80"
                    >
                      <div>
                        <p className="font-medium text-sm text-zinc-100">
                          {svc.name}{" "}
                          <span className="text-emerald-400 font-semibold">
                            ({formatVnd(svc.unitPrice)}/{svc.unitLabel})
                          </span>
                        </p>
                        {svc.note && (
                          <p className="text-xs text-zinc-400 mt-0.5">
                            {svc.note}
                          </p>
                        )}
                      </div>
                      <div className="flex items-center gap-2 self-end sm:self-center">
                        <Button
                          type="button"
                          variant="outline"
                          size="icon"
                          aria-label={`Giảm ${svc.name}`}
                          onClick={() =>
                            setQuantities((prev) => ({
                              ...prev,
                              [svc.id]: Math.max(0, prev[svc.id] - 1),
                            }))
                          }
                          className="h-8 w-8 border-zinc-700 bg-zinc-900"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </Button>
                        <span className="w-10 text-center text-sm font-semibold tabular-nums">
                          {qty}
                        </span>
                        <Button
                          type="button"
                          variant="outline"
                          size="icon"
                          aria-label={`Tăng ${svc.name}`}
                          onClick={() =>
                            setQuantities((prev) => ({
                              ...prev,
                              [svc.id]: Math.min(svc.maxQty, prev[svc.id] + 1),
                            }))
                          }
                          className="h-8 w-8 border-zinc-700 bg-zinc-900"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div>
                <p className="text-sm font-medium text-zinc-200 mb-2.5">
                  Dịch vụ dọn dẹp (rửa bát, quét nhà):
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {CLEANING_TIERS.map((tier) => {
                    const selected = cleaningId === tier.id;
                    return (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => setCleaningId(tier.id)}
                        className={`text-left p-3 rounded-xl border transition-all ${
                          selected
                            ? "border-emerald-500 bg-emerald-500/10 text-zinc-50"
                            : "border-zinc-800 bg-zinc-950/70 text-zinc-300 hover:border-zinc-700"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="text-xs font-semibold">
                            {tier.label}
                          </span>
                          <span className="text-xs font-bold text-emerald-400">
                            {tier.price === 0 ? "0đ" : formatVnd(tier.price)}
                          </span>
                        </div>
                        <p className="text-[11px] text-zinc-400 leading-snug">
                          {tier.description}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="mocan-booking-note"
                  className="block text-sm font-medium text-zinc-200 mb-2"
                >
                  Ghi chú thêm cho {SITE_CONFIG.hostName} (tùy chọn):
                </label>
                <textarea
                  id="mocan-booking-note"
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value.slice(0, 300))}
                  placeholder="Ví dụ: Đoàn có trẻ nhỏ, muốn xin check-in sớm..."
                  className="w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>
          </div>

          {/* Right Sticky Summary */}
          <div className="lg:col-span-5 lg:sticky lg:top-20">
            <div className="bg-zinc-900 border border-emerald-500/30 rounded-2xl p-6 shadow-2xl space-y-5">
              <div>
                <h3 className="text-lg font-bold text-zinc-50">
                  Bảng dự toán tạm tính
                </h3>
                <p className="text-xs text-zinc-400 mt-1">
                  Giá chính xác sẽ được {SITE_CONFIG.hostName} xác nhận theo ngày lễ/cuối tuần
                </p>
              </div>

              <div className="space-y-2.5 text-sm border-y border-zinc-800 py-4">
                <div className="flex justify-between gap-2">
                  <span className="text-zinc-400">
                    Thuê trọn khu{" "}
                    {estimate.hasValidRange
                      ? `(${estimate.totalNights} đêm)`
                      : "(chưa đủ 2 mốc ngày)"}
                  </span>
                  <span className="font-semibold text-zinc-100 text-right">
                    {estimate.hasValidRange
                      ? estimate.stayMin === estimate.stayMax
                        ? formatVnd(estimate.stayMin)
                        : `${formatVnd(estimate.stayMin)} – ${formatVnd(estimate.stayMax)}`
                      : "—"}
                  </span>
                </div>

                {estimate.hasValidRange && (
                  <p className="text-xs text-zinc-500">
                    Gồm {estimate.weekdayNights} đêm ngày thường,{" "}
                    {estimate.weekendNights} đêm cuối tuần (T6–T7)
                  </p>
                )}

                <div className="flex justify-between gap-2">
                  <span className="text-zinc-400">Dịch vụ thêm</span>
                  <span className="font-semibold text-zinc-100">
                    {formatVnd(estimate.extrasTotal)}
                  </span>
                </div>

                <div className="flex justify-between gap-2">
                  <span className="text-zinc-400">
                    Dọn dẹp ({estimate.cleaningTier.label})
                  </span>
                  <span className="font-semibold text-zinc-100">
                    {formatVnd(estimate.cleaningTier.price)}
                  </span>
                </div>
              </div>

              <div className="flex items-baseline justify-between gap-3">
                <span className="text-sm font-medium text-zinc-300">
                  Tổng ước tính
                </span>
                <span className="text-xl sm:text-2xl font-bold text-emerald-400 text-right">
                  {estimate.hasValidRange
                    ? estimate.grandMin === estimate.grandMax
                      ? formatVnd(estimate.grandMin)
                      : `${formatVnd(estimate.grandMin)} – ${formatVnd(estimate.grandMax)}`
                    : "Chọn ngày về"}
                </span>
              </div>

              <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-3.5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-medium text-zinc-400">
                    Tin nhắn mẫu gửi Zalo
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyOnly}
                    className="inline-flex items-center gap-1 text-xs text-emerald-400 hover:text-emerald-300"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    Sao chép
                  </button>
                </div>
                <pre className="text-xs text-zinc-300 whitespace-pre-wrap font-sans leading-relaxed max-h-40 overflow-y-auto">
                  {zaloMessage}
                </pre>
              </div>

              <div className="flex flex-col gap-2.5">
                <Button
                  type="button"
                  onClick={handleCopyAndOpenZalo}
                  className="w-full h-12 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-xl"
                >
                  <MessageCircle className="w-4 h-4" />
                  Copy & Mở Zalo {SITE_CONFIG.hostName}
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="w-full h-11 border-zinc-700 bg-zinc-950 hover:bg-zinc-800 text-zinc-100 rounded-xl"
                >
                  <a href={`tel:${SITE_CONFIG.phone}`}>
                    <Phone className="w-4 h-4 text-emerald-400" />
                    Gọi trực tiếp: {SITE_CONFIG.phoneFormatted}
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
