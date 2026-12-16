"use client";

import { ArrowUpRight, Calendar, MapPin, Ruler } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { portfolio } from "@/lib/site";

const categoryColors: Record<string, string> = {
  "Пожарная сигнализация": "bg-red-100 text-red-700",
  "СКУД и видеонаблюдение": "bg-blue-100 text-blue-700",
  Огнетушители: "bg-orange-100 text-orange-700",
  Видеонаблюдение: "bg-purple-100 text-purple-700",
  Комплекс: "bg-emerald-100 text-emerald-700",
};

export function Portfolio() {
  return (
    <section id="portfolio" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-3 sm:px-4 md:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Проекты"
            title={
              <>
                Наши{" "}
                <span className="text-accent">реализованные проекты</span>
              </>
            }
            description="Реальные объекты, с которыми мы работали. Каждый проект — это индивидуальный подход и контроль качества на каждом этапе."
          />
        </Reveal>

        <div className="grid gap-4 sm:gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {portfolio.map((project, index) => (
            <Reveal key={index} delay={index * 0.06} className="h-full">
              <article className="group relative h-full overflow-hidden rounded-xl sm:rounded-2xl border border-navy/[0.08] bg-mist p-4 sm:p-5 md:p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/25 hover:bg-white hover:shadow-soft">
                {/* Category badge */}
                <div className="mb-4 flex items-center gap-3">
                  <span
                    className={`inline-flex items-center rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.1em] ${
                      categoryColors[project.category] || "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {project.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-navy/40">
                    <Calendar className="h-3 w-3" aria-hidden="true" />
                    {project.year}
                  </span>
                </div>

                <h3 className="text-lg font-extrabold text-navy transition-colors group-hover:text-accent">
                  {project.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-navy/55">{project.description}</p>

                <div className="mt-5 flex items-center gap-4 text-xs text-navy/40">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3 w-3" aria-hidden="true" />
                    {project.location}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Ruler className="h-3 w-3" aria-hidden="true" />
                    {project.area}
                  </span>
                </div>

                {/* Hover overlay with arrow */}
                <div className="absolute right-4 bottom-4 rounded-full bg-accent p-2 opacity-0 shadow-lg transition-all duration-300 group-hover:opacity-100">
                  <ArrowUpRight className="h-4 w-4 text-white" aria-hidden="true" />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
