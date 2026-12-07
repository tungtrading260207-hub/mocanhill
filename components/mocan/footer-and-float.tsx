"use client";

import { ArrowUp, MessageCircle, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/lib/mocan-data";

export function FooterAndFloat() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <footer className="py-12 px-4 sm:px-6 border-t border-zinc-800 bg-zinc-950">
        <div className="max-w-7xl mx-auto text-center">
          <h3 className="text-2xl font-bold mb-2 text-zinc-50">
            {SITE_CONFIG.name}
          </h3>
          <p className="text-zinc-400 mb-6 text-sm sm:text-base">
            {SITE_CONFIG.tagline}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-zinc-400">
            <a
              href={`tel:${SITE_CONFIG.phone}`}
              className="hover:text-emerald-400 transition-colors"
            >
              Host {SITE_CONFIG.hostName}: {SITE_CONFIG.phoneFormatted}
            </a>
            <span aria-hidden="true">|</span>
            <a
              href={`tel:${SITE_CONFIG.housekeeperPhone}`}
              className="hover:text-emerald-400 transition-colors"
            >
              Quản gia {SITE_CONFIG.housekeeperName}:{" "}
              {SITE_CONFIG.housekeeperPhoneFormatted}
            </a>
            <span aria-hidden="true">|</span>
            <a
              href={SITE_CONFIG.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-emerald-400 transition-colors"
            >
              Zalo đặt phòng
            </a>
          </div>
          <p className="text-zinc-600 text-xs sm:text-sm mt-8">
            &copy; {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
          </p>
        </div>
      </footer>

      <div className="fixed bottom-5 right-5 flex flex-col gap-2.5 z-40">
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Lên đầu trang"
          className="bg-zinc-900/90 border border-zinc-700 text-zinc-300 p-3 rounded-full shadow-xl hover:bg-zinc-800 hover:text-white transition-all"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
        <a
          href={`tel:${SITE_CONFIG.phone}`}
          aria-label="Gọi điện thoại"
          className="bg-zinc-100 text-zinc-950 p-3.5 rounded-full shadow-2xl hover:scale-105 transition-transform"
        >
          <Phone className="w-5 h-5" />
        </a>
        <a
          href={SITE_CONFIG.zaloUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat Zalo"
          className="bg-blue-500 text-white p-3.5 rounded-full shadow-2xl hover:scale-105 transition-transform"
        >
          <MessageCircle className="w-5 h-5" />
        </a>
      </div>
    </>
  );
}
