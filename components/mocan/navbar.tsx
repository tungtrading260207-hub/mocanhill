"use client";

import { useState, useEffect } from "react";
import { Menu, Phone, MessageCircle, Mountain } from "lucide-react";
import { SITE_CONFIG } from "@/lib/mocan-data";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

const NAV_LINKS = [
  { href: "#khong-gian", label: "Không gian" },
  { href: "#tien-ich", label: "Tiện ích" },
  { href: "#du-toan", label: "Dự toán & Đặt lịch" },
  { href: "#lich-trinh", label: "Trải nghiệm 2N1Đ" },
  { href: "#cam-nang", label: "Cẩm nang" },
  { href: "#vi-tri", label: "Vị trí & Hỏi đáp" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-zinc-950/90 backdrop-blur-xl border-b border-zinc-800/80 shadow-lg shadow-black/20"
          : "bg-gradient-to-b from-zinc-950/80 to-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <a
          href="#"
          className="flex items-center gap-2.5 text-zinc-50 font-bold tracking-tight text-lg shrink-0"
        >
          <span className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
            <Mountain className="w-4 h-4" />
          </span>
          <span>{SITE_CONFIG.name}</span>
        </a>

        <nav
          aria-label="Điều hướng chính"
          className="hidden lg:flex items-center gap-7 text-sm text-zinc-300"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-emerald-400 transition-colors whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden sm:flex items-center gap-2.5">
          <Button
            asChild
            variant="outline"
            size="sm"
            className="border-zinc-700 bg-zinc-900/70 text-zinc-100 hover:bg-zinc-800 hover:text-white"
          >
            <a href={`tel:${SITE_CONFIG.phone}`}>
              <Phone className="w-3.5 h-3.5 text-emerald-400" />
              {SITE_CONFIG.phoneFormatted}
            </a>
          </Button>
          <Button
            asChild
            size="sm"
            className="bg-emerald-500 hover:bg-emerald-600 text-zinc-950 font-semibold"
          >
            <a
              href={SITE_CONFIG.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              Chat Zalo
            </a>
          </Button>
        </div>

        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden text-zinc-200 hover:bg-zinc-800"
              aria-label="Mở menu điều hướng"
            >
              <Menu className="w-5 h-5" />
            </Button>
          </SheetTrigger>
          <SheetContent
            side="right"
            className="bg-zinc-950 border-zinc-800 text-zinc-100 w-72"
          >
            <SheetHeader className="text-left border-b border-zinc-800 pb-4">
              <SheetTitle className="flex items-center gap-2 text-zinc-50">
                <Mountain className="w-5 h-5 text-emerald-400" />
                {SITE_CONFIG.name}
              </SheetTitle>
            </SheetHeader>
            <nav className="flex flex-col gap-1 mt-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2.5 rounded-lg text-zinc-300 hover:text-emerald-400 hover:bg-zinc-900 transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="mt-6 pt-6 border-t border-zinc-800 flex flex-col gap-3">
              <Button
                asChild
                className="w-full bg-zinc-100 text-zinc-950 hover:bg-zinc-200 font-semibold"
              >
                <a href={`tel:${SITE_CONFIG.phone}`}>
                  <Phone className="w-4 h-4" />
                  Gọi {SITE_CONFIG.phoneFormatted}
                </a>
              </Button>
              <Button
                asChild
                className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold"
              >
                <a
                  href={SITE_CONFIG.zaloUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="w-4 h-4" />
                  Chat Zalo {SITE_CONFIG.hostName}
                </a>
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
