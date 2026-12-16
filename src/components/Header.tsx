"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { Logo } from "@/components/Logo";
import { navigation, site } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Закрытие меню при клике вне его области
  useEffect(() => {
    if (!open) return;

    const onClick = (e: MouseEvent) => {
      const target = e.target as Node;
      const navEl = navRef.current;
      if (navEl && !navEl.contains(target)) {
        setOpen(false);
      }
    };

    // Закрытие по Escape
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Управление скроллом body при изменении состояния меню
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 border-b border-white/10 bg-navy/90 backdrop-blur-xl transition-shadow duration-300 ${
        scrolled ? "shadow-[0_18px_40px_-24px_rgba(0,0,0,0.8)]" : ""
      }`}
    >
      <div className="mx-auto flex h-16 sm:h-20 max-w-7xl items-center justify-between gap-2 sm:gap-3 md:gap-4 px-3 sm:px-4 md:px-6 lg:px-8">
        <Logo />

        {/* Десктоп навигация */}
        <nav
          ref={navRef}
          className="hidden items-center gap-0.5 sm:gap-1 md:flex"
          aria-label="Основная навигация"
        >
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative px-2 py-1.5 text-xs sm:text-sm font-semibold text-white/65 transition-colors hover:text-white md:px-3 md:py-2 lg:px-4"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 sm:gap-3 md:gap-4 lg:flex">
          <a
            href={site.phoneHref}
            className="hidden items-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-bold text-white/80 transition-colors hover:text-accent xl:flex"
          >
            <Phone className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-accent" aria-hidden="true" />
            {site.phone}
          </a>
          <a
            href="#contact"
            className="animate-cta-pulse inline-flex items-center justify-center rounded-xl bg-accent px-3 py-2 sm:px-4 sm:py-2.5 text-xs sm:text-sm font-bold text-white transition-colors hover:bg-accent-dark min-h-[44px] min-w-[44px]"
          >
            Заказать звонок
          </a>
        </div>

        {/* Мобильная кнопка */}
        <button
          type="button"
          className="inline-flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white transition-colors hover:bg-white/10 lg:hidden min-h-[44px] min-w-[44px]"
          aria-label={open ? "Закрыть меню" : "Открыть меню"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Мобильная навигация — полноэкранный оверлей */}
      {open && (
        <div
          id="mobile-navigation"
          ref={navRef}
          className="fixed inset-x-0 top-16 sm:top-20 z-[100] border-t border-white/10 bg-navy shadow-2xl lg:hidden"
        >
          <nav className="flex flex-col px-3 sm:px-4 pb-5 sm:pb-6 pt-3 sm:pt-4" aria-label="Мобильная навигация">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-white/[0.08] py-3.5 sm:py-4 text-sm font-semibold text-white/75 transition-colors hover:text-white min-h-[44px] flex items-center"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-4 sm:mt-5 flex flex-col gap-2.5 sm:gap-3 px-1">
              <a
                href={site.phoneHref}
                className="inline-flex items-center gap-2 text-sm font-bold text-white/80 min-h-[44px] px-2"
              >
                <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
                {site.phone}
              </a>
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center rounded-xl bg-accent px-4 sm:px-5 py-2.5 sm:py-3 text-sm font-bold text-white min-h-[44px]"
              >
                Заказать звонок
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
