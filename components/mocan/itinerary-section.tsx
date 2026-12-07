"use client";

import { Sun, Moon, Coffee, Utensils, Flame, Waves } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const DAY_1_STEPS = [
  {
    time: "14:00 (hoặc sớm hơn)",
    icon: Sun,
    title: "Nhận khu & Hòa mình vào thiên nhiên",
    detail:
      "Check-in toàn khu 3.000m² (miễn phí check-in sớm nếu hôm trước trống đoàn). Cất đồ vào 2 phòng ngủ riêng & 1 phòng cộng đồng, pha trà ngắm đồi núi Tây Bắc.",
  },
  {
    time: "15:30 – 17:30",
    icon: Waves,
    title: "Bơi lội bể 50m³ & Giải trí",
    detail:
      "Thả mình ở bể bơi 50m³, đánh cầu lông, thi đấu Bi-a bàn Alex hoặc chơi game PlayStation / game băng 4 nút cùng cả gia đình.",
  },
  {
    time: "18:30 – 22:00",
    icon: Flame,
    title: "Tiệc BBQ ngoài trời & Đốt lửa trại",
    detail:
      "Nướng BBQ với đầy đủ vỉ, kẹp, xiên nướng có sẵn. Quây quần bên bếp lửa trại, hát loa kéo giao lưu (lưu ý loa kéo dừng trước 22h00).",
  },
] as const;

const DAY_2_STEPS = [
  {
    time: "06:30 – 08:30",
    icon: Coffee,
    title: "Đón bình minh & Không khí trong lành",
    detail:
      "Thức dậy giữa tiếng chim và cánh đồng lúa xanh ngát, thưởng thức bữa sáng nhẹ tự chuẩn bị với đầy đủ xoong nồi, bếp lẩu.",
  },
  {
    time: "09:00 – 11:30",
    icon: Utensils,
    title: "Đi chợ phiên hoặc đặt đặc sản địa phương",
    detail:
      "Trải nghiệm đi chợ phiên gần khu mua đặc sản về tự nấu, hoặc nhờ Mộc An tư vấn đặt món tại các nhà hàng ngon, giá hợp lý lân cận.",
  },
  {
    time: "12:00 (hoặc muộn hơn)",
    icon: Moon,
    title: "Thu dọn & Check-out thoải mái",
    detail:
      "Có thể chọn tự dọn hoặc thuê dịch vụ rửa bát, quét nhà (200k–500k). Miễn phí check-out muộn nếu ngày sau chưa có đoàn kế tiếp.",
  },
] as const;

export function ItinerarySection() {
  return (
    <section
      id="lich-trinh"
      className="py-20 px-4 sm:px-6 bg-zinc-900/40 border-y border-zinc-800/80 scroll-mt-16"
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <span className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
            Gợi ý trải nghiệm
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-3 text-balance">
            Lịch trình 2 ngày 1 đêm tại Mộc An Hill
          </h2>
          <p className="text-zinc-400 max-w-xl mx-auto text-sm sm:text-base">
            Phù hợp cho nhóm 6 gia đình (12–20 người) muốn tách biệt ồn ào phố thị
          </p>
          <div className="h-1 w-16 bg-emerald-500 mx-auto mt-5 rounded-full" />
        </div>

        <Tabs defaultValue="day1" className="w-full">
          <div className="flex justify-center mb-8">
            <TabsList className="bg-zinc-900 border border-zinc-800 p-1 h-auto">
              <TabsTrigger
                value="day1"
                className="px-5 py-2 text-sm data-[state=active]:bg-emerald-500 data-[state=active]:text-zinc-950 font-semibold"
              >
                Ngày 1: Tới khu & BBQ lửa trại
              </TabsTrigger>
              <TabsTrigger
                value="day2"
                className="px-5 py-2 text-sm data-[state=active]:bg-emerald-500 data-[state=active]:text-zinc-950 font-semibold"
              >
                Ngày 2: Săn mây & Chợ phiên
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="day1" className="space-y-4">
            {DAY_1_STEPS.map((step) => (
              <div
                key={step.title}
                className="flex gap-4 p-5 rounded-2xl bg-zinc-900/90 border border-zinc-800"
              >
                <div className="w-11 h-11 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center shrink-0">
                  <step.icon className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                    {step.time}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-zinc-50 mt-0.5 mb-1.5">
                    {step.title}
                  </h3>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    {step.detail}
                  </p>
                </div>
              </div>
            ))}
          </TabsContent>

          <TabsContent value="day2" className="space-y-4">
            {DAY_2_STEPS.map((step) => (
              <div
                key={step.title}
                className="flex gap-4 p-5 rounded-2xl bg-zinc-900/90 border border-zinc-800"
              >
                <div className="w-11 h-11 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center shrink-0">
                  <step.icon className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                    {step.time}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-zinc-50 mt-0.5 mb-1.5">
                    {step.title}
                  </h3>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    {step.detail}
                  </p>
                </div>
              </div>
            ))}
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
