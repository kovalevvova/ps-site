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

  // Сохраняем предыдущий overflow body при закрытии
  const prevOverflowRef = useRef<string>("");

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

    // Сохраняем текущий overflow body, если ещё не сохранён
    if (prevOverflowRef.current === "") {
      prevOverflowRef.current = document.body.style.overflow || "auto";
    }
    // Блокируем скролл body
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
      // Восстанавливаем предыдущий overflow body
      document.body.style.overflow = prevOverflowRef.current || "auto";
      prevOverflowRef.current = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 border-b border-white/10 bg-navy/90 backdrop-blur-xl transition-shadow duration-300 ${
        scrolled ? "shadow-[0_18px_40px_-24px_rgba(0,0,0,0.8)]" : ""
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-3 px-4 sm:gap-4 sm:px-5 md:px-6 lg:px-8">
        <Logo />

        {/* Десктоп навигация */}
        <nav
          ref={navRef}
          className="hidden items-center gap-1 md:flex"
          aria-label="Основная навигация"
        >
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative px-3 py-2 text-sm font-semibold text-white/65 transition-colors hover:text-white md:px-4"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:gap-4 lg:flex">
          <a
            href={site.phoneHref}
            className="hidden items-center gap-2 text-sm font-bold text-white/80 transition-colors hover:text-accent xl:flex"
          >
            <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
            {site.phone}
          </a>
          <a
            href="#contact"
            className="animate-cta-pulse inline-flex items-center justify-center rounded-xl bg-accent px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-accent-dark sm:px-5 sm:py-3"
          >
            Заказать звонок
          </a>
        </div>

        {/* Мобильная кнопка */}
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white transition-colors hover:bg-white/10 lg:hidden"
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
          className="fixed inset-x-0 top-20 z-[100] border-t border-white/10 bg-navy lg:hidden"
        >
          <nav className="flex flex-col px-4 pb-6 pt-4" aria-label="Мобильная навигация">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-white/[0.08] py-4 text-sm font-semibold text-white/75 transition-colors hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-5 flex flex-col gap-3">
              <a
                href={site.phoneHref}
                className="inline-flex items-center gap-2 text-sm font-bold text-white/80"
              >
                <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
                {site.phone}
              </a>
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center rounded-xl bg-accent px-5 py-3 text-sm font-bold text-white"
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
