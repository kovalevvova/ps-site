"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  Flame,
  KeyRound,
  MapPin,
  Phone,
  ShieldCheck,
  Video,
} from "lucide-react";
import { site } from "@/lib/site";

const protectionItems = [
  { label: "Пожарная сигнализация", note: "Контроль 24/7", icon: Flame },
  { label: "Видеонаблюдение", note: "Архив и удалённый доступ", icon: Video },
  { label: "Системы СКУД", note: "Доступ под контролем", icon: KeyRound },
];

const trustItems = [
  { label: "Лицензированная деятельность", icon: BadgeCheck },
  { label: "Гарантия на работы", icon: ShieldCheck },
  { label: "Выезд по всей Коми", icon: MapPin },
];

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden bg-navy pb-24 pt-16 sm:pt-20 lg:pb-32 lg:pt-24"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0 bg-grid opacity-50 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_78%)]" />
        <div className="absolute -left-24 top-8 h-80 w-80 rounded-full bg-accent/20 blur-3xl" />
        <div className="absolute -right-16 top-20 h-96 w-96 rounded-full bg-[#3b82f6]/10 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 md:gap-14 px-4 sm:px-5 md:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-white/70 backdrop-blur">
            <MapPin className="h-4 w-4 text-accent" aria-hidden="true" />
            {site.regionLabel}
          </span>

          <h1 className="mt-7 text-balance text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-[4.2rem]">
            Профессиональные решения в области{" "}
            <span className="text-accent">пожарной безопасности</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-white/65 sm:text-lg sm:leading-8">
            Проектируем, монтируем и обслуживаем системы пожарной сигнализации, СКУД и
            видеонаблюдения. Заправляем и проверяем огнетушители. Более 10 лет опыта и
            выезд по всей Республике Коми.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-6 py-4 text-sm font-bold text-white shadow-[0_18px_36px_-16px_rgba(233,69,96,0.9)] transition-all hover:-translate-y-0.5 hover:bg-accent-dark"
            >
              Заказать звонок
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-4 text-sm font-bold text-white transition-colors hover:bg-white/10"
            >
              Наши услуги
            </a>
          </div>

          <a
            href={site.phoneHref}
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white/55 transition-colors hover:text-white"
          >
            <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
            {site.phone}
          </a>

          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/10 pt-6">
            {trustItems.map((item) => (
              <span
                key={item.label}
                className="inline-flex items-center gap-2 text-xs font-semibold text-white/55"
              >
                <item.icon className="h-4 w-4 text-accent" aria-hidden="true" />
                {item.label}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 32, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.18, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <div
            className="absolute -inset-5 rounded-[2.75rem] bg-accent/10 blur-2xl"
            aria-hidden="true"
          />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.055] p-6 shadow-2xl backdrop-blur-xl sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/40">
                  Объект под защитой
                </p>
                <p className="mt-2 text-lg font-bold text-white">Система активна</p>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-400/10 px-3 py-1 text-[11px] font-bold text-emerald-300">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                Online
              </span>
            </div>

            <div className="my-8 flex justify-center">
              <div className="relative flex h-40 w-40 items-center justify-center rounded-full border border-white/10 bg-navy/70 shadow-inner">
                <div className="absolute inset-4 rounded-full border border-accent/20" />
                <div className="absolute inset-8 rounded-full bg-accent/10 blur-xl" />
                <ShieldCheck className="relative h-20 w-20 text-accent" strokeWidth={1.4} />
              </div>
            </div>

            <div className="space-y-3">
              {protectionItems.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.035] px-4 py-3"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                    <item.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-white">{item.label}</p>
                    <p className="mt-0.5 text-xs text-white/40">{item.note}</p>
                  </div>
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" aria-hidden="true" />
                </div>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-white/[0.07] bg-white/[0.035] px-4 py-3">
                <p className="text-xl font-extrabold text-white">10+</p>
                <p className="text-[11px] text-white/40">лет на рынке</p>
              </div>
              <div className="rounded-2xl border border-white/[0.07] bg-white/[0.035] px-4 py-3">
                <p className="text-xl font-extrabold text-white">24/7</p>
                <p className="text-[11px] text-white/40">под защитой</p>
              </div>
            </div>
          </div>

          <div className="absolute -bottom-6 -left-5 hidden animate-float rounded-2xl border border-white/10 bg-white p-4 shadow-2xl sm:block">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-navy/40">
              Опыт и масштаб
            </p>
            <p className="mt-1 text-sm font-extrabold text-navy">
              500+ объектов <span className="text-accent">по Коми</span>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
