"use client";

import {
  BedDouble,
  Waves,
  Gamepad2,
  Flame,
  UtensilsCrossed,
  Clock,
  Wifi,
  Car,
  Mountain,
  TreePine,
  CheckCircle2,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/mocan-data";

const QUICK_ICONS = [
  { icon: Mountain, label: "View núi cả hùng vĩ" },
  { icon: TreePine, label: "Không gian 3.000m²" },
  { icon: Waves, label: "Bể bơi 50m³" },
  { icon: Wifi, label: "Wifi & Smart TV" },
  { icon: Car, label: "Đỗ xe rộng rãi" },
  { icon: Clock, label: "Check-in linh hoạt" },
] as const;

const BENTO_GROUPS = [
  {
    icon: BedDouble,
    title: "Quy mô & Phòng nghỉ",
    subtitle: "Thuê trọn cả khu, không chung đoàn",
    items: [
      "Tổng diện tích 3.000m² giữa lưng chừng đồi, kiến trúc dân tộc Mường cổ truyền",
      "Sức chứa 6 gia đình (12–20 người cả trẻ nhỏ)",
      "2 phòng ngủ riêng biệt & 1 phòng cộng đồng rộng rãi",
      "2 khu WC sạch sẽ, đầy đủ tiện nghi",
    ],
  },
  {
    icon: Gamepad2,
    title: "Bể bơi & Giải trí",
    subtitle: "Vui chơi thoải mái cho cả người lớn & trẻ nhỏ",
    items: [
      "Bể bơi ngoài trời dung tích 50m³",
      "Bàn Bi-a Alex chuẩn giải trí",
      "Máy chơi game PlayStation & Game băng 4 nút tuổi thơ",
      "Sân chơi cầu lông, Smart TV kết nối Wifi tốc độ cao",
    ],
  },
  {
    icon: UtensilsCrossed,
    title: "Bếp nướng BBQ & Dụng cụ",
    subtitle: "Tự do nấu nướng như ở nhà",
    items: [
      "Bếp nướng BBQ ngoài trời & Bếp lửa trại sân vườn",
      "Tủ lạnh, máy lọc nước uống trực tiếp",
      "Đầy đủ xoong, nồi, bếp lẩu, bát đũa dùng thoải mái",
      "Có sẵn vỉ nướng, kẹp gắp, xiên nướng BBQ",
    ],
  },
  {
    icon: Flame,
    title: "Chính sách & Hỗ trợ",
    subtitle: "Thoải mái thời gian, minh bạch chi phí",
    items: [
      SITE_CONFIG.earlyCheckinNote,
      "Giá thuê nguyên khu ưu đãi: 3.500.000đ – 5.000.000đ/đêm (tùy ngày thường, cuối tuần, lễ tết)",
      "Hỗ trợ tư vấn đặt đồ ăn tại các nhà hàng ngon, rẻ gần khu hoặc đi chợ phiên",
    ],
  },
] as const;

export function AmenitiesSection() {
  return (
    <section
      id="tien-ich"
      className="py-20 px-4 sm:px-6 bg-zinc-900/40 border-y border-zinc-800/80 scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-16">
          {QUICK_ICONS.map((item) => (
            <div
              key={item.label}
              className="flex flex-col items-center text-center p-4 rounded-2xl bg-zinc-900/70 border border-zinc-800/80"
            >
              <div className="w-12 h-12 bg-emerald-500/10 border border-emerald-500/25 rounded-xl flex items-center justify-center mb-3">
                <item.icon className="w-5 h-5 text-emerald-400" />
              </div>
              <span className="text-xs sm:text-sm text-zinc-300 font-medium">
                {item.label}
              </span>
            </div>
          ))}
        </div>

        <div className="text-center mb-12">
          <span className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
            Chi tiết khu nghỉ dưỡng
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4 text-balance">
            Tiện ích & Không gian lưu trú
          </h2>
          <p className="text-zinc-300 max-w-3xl mx-auto text-sm sm:text-base leading-relaxed">
            {SITE_CONFIG.intro}
          </p>
          <div className="h-1 w-16 bg-emerald-500 mx-auto mt-6 rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {BENTO_GROUPS.map((group) => (
            <div
              key={group.title}
              className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-6 sm:p-7 hover:border-emerald-500/30 transition-colors"
            >
              <div className="flex items-start gap-4 mb-5">
                <div className="w-11 h-11 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center shrink-0">
                  <group.icon className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-zinc-50">
                    {group.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-400">
                    {group.subtitle}
                  </p>
                </div>
              </div>
              <ul className="space-y-3">
                {group.items.map((text) => (
                  <li
                    key={text}
                    className="flex items-start gap-2.5 text-sm text-zinc-300 leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
