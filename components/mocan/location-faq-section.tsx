"use client";

import { useState } from "react";
import {
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  ShieldAlert,
  UserCheck,
} from "lucide-react";
import { FAQ_ITEMS, HOUSE_RULES, SITE_CONFIG } from "@/lib/mocan-data";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";

export function LocationFaqSection() {
  const [rulesLang, setRulesLang] = useState<"vi" | "en">("vi");
  const currentRules = HOUSE_RULES[rulesLang];

  return (
    <section id="vi-tri" className="py-20 px-4 sm:px-6 scroll-mt-16">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Location & Contact */}
        <div className="lg:col-span-5 space-y-5">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
              Vị trí & Liên hệ
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold mt-2 mb-3">
              Tìm đường tới {SITE_CONFIG.name}
            </h2>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Khu nghỉ dưỡng nằm giữa lưng chừng đồi núi rừng Tây Bắc. Nhắn Zalo
              hoặc gọi trực tiếp để {SITE_CONFIG.hostName} gửi định vị chính xác
              và hướng dẫn cung đường thuận tiện nhất cho xe gia đình.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900">
            <div className="aspect-[16/10] w-full bg-zinc-950">
              <iframe
                title="Bản đồ Mộc An Hill"
                src={SITE_CONFIG.mapsEmbedUrl}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="p-4 flex items-center justify-between gap-3 border-t border-zinc-800">
              <div className="flex items-center gap-2 text-sm text-zinc-200">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Mộc An Hill • Tây Bắc</span>
              </div>
              <Button
                asChild
                size="sm"
                variant="outline"
                className="border-zinc-700 bg-zinc-950 hover:bg-zinc-800 text-xs"
              >
                <a
                  href={SITE_CONFIG.mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Mở Google Maps
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </Button>
            </div>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-4">
            <div>
              <p className="text-sm font-semibold text-zinc-100">
                Đặt lịch & Tư vấn ({SITE_CONFIG.hostName} – Host):
              </p>
              <div className="flex flex-col sm:flex-row gap-2.5 mt-2.5">
                <Button
                  asChild
                  className="flex-1 bg-zinc-100 text-zinc-950 hover:bg-zinc-200 font-semibold"
                >
                  <a href={`tel:${SITE_CONFIG.phone}`}>
                    <Phone className="w-4 h-4" />
                    {SITE_CONFIG.phoneFormatted}
                  </a>
                </Button>
                <Button
                  asChild
                  className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-semibold"
                >
                  <a
                    href={SITE_CONFIG.zaloUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Chat Zalo
                  </a>
                </Button>
              </div>
            </div>

            <div className="pt-3 border-t border-zinc-800 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <UserCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <div>
                  <p className="text-xs text-zinc-400">
                    Hỗ trợ trực tiếp tại khu
                  </p>
                  <p className="text-sm font-semibold text-zinc-100">
                    {SITE_CONFIG.housekeeperName} (Quản gia)
                  </p>
                </div>
              </div>
              <Button
                asChild
                size="sm"
                variant="outline"
                className="border-zinc-700 bg-zinc-950 hover:bg-zinc-800 text-zinc-100"
              >
                <a href={`tel:${SITE_CONFIG.housekeeperPhone}`}>
                  <Phone className="w-3.5 h-3.5 text-emerald-400" />
                  {SITE_CONFIG.housekeeperPhoneFormatted}
                </a>
              </Button>
            </div>
          </div>
        </div>

        {/* FAQ & House Rules */}
        <div id="hoi-dap" className="lg:col-span-7 scroll-mt-20">
          <span className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
            Thông tin cần biết
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold mt-2 mb-5">
            Hỏi đáp & Nội quy lưu trú
          </h2>

          <Tabs defaultValue="faq" className="w-full">
            <TabsList className="bg-zinc-900 border border-zinc-800 p-1 h-auto mb-5">
              <TabsTrigger
                value="faq"
                className="px-4 py-2 text-xs sm:text-sm data-[state=active]:bg-emerald-500 data-[state=active]:text-zinc-950 font-semibold"
              >
                Câu hỏi thường gặp
              </TabsTrigger>
              <TabsTrigger
                value="rules"
                className="px-4 py-2 text-xs sm:text-sm data-[state=active]:bg-emerald-500 data-[state=active]:text-zinc-950 font-semibold"
              >
                Nội quy lưu trú (VI / EN)
              </TabsTrigger>
            </TabsList>

            <TabsContent value="faq">
              <Accordion
                type="single"
                collapsible
                defaultValue={FAQ_ITEMS[0].id}
                className="bg-zinc-900/90 border border-zinc-800 rounded-2xl px-5 sm:px-6"
              >
                {FAQ_ITEMS.map((item) => (
                  <AccordionItem
                    key={item.id}
                    value={item.id}
                    className="border-zinc-800"
                  >
                    <AccordionTrigger className="text-left text-sm sm:text-base font-semibold text-zinc-100 hover:no-underline hover:text-emerald-400 py-5">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-sm text-zinc-300 leading-relaxed pb-5">
                      {item.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </TabsContent>

            <TabsContent value="rules">
              <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-5 sm:p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-zinc-800">
                  <div>
                    <p className="text-sm italic text-emerald-400 font-medium">
                      {currentRules.motto}
                    </p>
                    <p className="text-xs sm:text-sm text-zinc-300 mt-1">
                      {currentRules.subtitle}
                    </p>
                  </div>

                  <div className="inline-flex rounded-lg bg-zinc-950 border border-zinc-800 p-0.5">
                    <button
                      type="button"
                      onClick={() => setRulesLang("vi")}
                      className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors ${
                        rulesLang === "vi"
                          ? "bg-emerald-500 text-zinc-950"
                          : "text-zinc-400 hover:text-zinc-200"
                      }`}
                    >
                      Tiếng Việt
                    </button>
                    <button
                      type="button"
                      onClick={() => setRulesLang("en")}
                      className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors ${
                        rulesLang === "en"
                          ? "bg-emerald-500 text-zinc-950"
                          : "text-zinc-400 hover:text-zinc-200"
                      }`}
                    >
                      English
                    </button>
                  </div>
                </div>

                <div className="space-y-4">
                  {currentRules.groups.map((group) => (
                    <div
                      key={group.title}
                      className="rounded-xl bg-zinc-950/70 border border-zinc-800/80 p-4"
                    >
                      <h3 className="text-sm sm:text-base font-bold text-zinc-100 flex items-center gap-2 mb-2.5">
                        <ShieldAlert className="w-4 h-4 text-emerald-400 shrink-0" />
                        {group.title}
                      </h3>
                      <ul className="space-y-2 text-xs sm:text-sm text-zinc-300 leading-relaxed list-disc list-inside">
                        {group.items.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed pt-2 border-t border-zinc-800">
                  {currentRules.closing}
                </p>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </section>
  );
}
