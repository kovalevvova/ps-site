import { Building2, CheckCircle2, MapPin, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { site } from "@/lib/site";

const benefits = [
  "Собственные монтажные бригады",
  "Официальный договор и гарантия",
  "Поддержка после сдачи объекта",
];

export function About() {
  return (
    <section id="about" className="scroll-mt-24 bg-mist py-16 sm:py-20 md:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-5 md:px-6 lg:px-8">
        <div className="grid items-center gap-10 md:gap-12 lg:gap-16 md:grid-cols-2">
          <Reveal>
            <SectionHeading
              align="left"
              eyebrow="О компании"
              title={
                <>
                  Безопасность, которой{" "}
                  <span className="text-accent">доверяют</span>
                </>
              }
              description="ООО РПСС (Региональная пожарно-спасательная служба) (РПС Сигнализация) — компания из Усинска, которая помогает бизнесу и организациям Республики Коми выполнять требования пожарной безопасности."
            />

            <div className="-mt-4 space-y-4 text-base leading-7 text-navy/60">
              <p>
                Мы проектируем и устанавливаем системы с нуля, модернизируем существующие
                объекты и берём оборудование на обслуживание. Работаем с коммерческими
                объектами, бюджетными учреждениями и частными заказчиками.
              </p>
              <p>
                Наша задача — не просто смонтировать оборудование, а сделать объект
                по-настоящему защищённым и готовым к проверкам.
              </p>
            </div>

            <ul className="mt-8 space-y-3">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-center gap-3 text-sm font-semibold text-navy/75">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                  {benefit}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="relative overflow-hidden rounded-[2rem] bg-navy p-8 shadow-2xl sm:p-10">
              <div className="pointer-events-none absolute inset-0 bg-grid opacity-30" aria-hidden="true" />
              <div
                className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-accent/20 blur-3xl"
                aria-hidden="true"
              />

              <div className="relative">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-white/60">
                  <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  География работ
                </span>

                <h3 className="mt-6 text-balance text-2xl font-extrabold leading-tight text-white sm:text-3xl">
                  Усинск — наш город.
                  <br />
                  <span className="text-accent">Республика Коми</span> — наша зона
                  ответственности.
                </h3>

                <p className="mt-4 text-sm leading-6 text-white/55">
                  Выезжаем на объекты по всей республике: от небольших офисов до
                  производственных площадок.
                </p>

                <div className="mt-8 grid grid-cols-3 gap-3">
                  <div className="rounded-2xl border border-white/10 bg-white/5 px-3 py-4 text-center">
                    <p className="text-2xl font-extrabold text-white">10+</p>
                    <p className="mt-1 text-[11px] text-white/45">лет опыта</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 px-3 py-4 text-center">
                    <p className="text-2xl font-extrabold text-white">4</p>
                    <p className="mt-1 text-[11px] text-white/45">направления</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 px-3 py-4 text-center">
                    <p className="text-2xl font-extrabold text-white">100%</p>
                    <p className="mt-1 text-[11px] text-white/45">по договору</p>
                  </div>
                </div>

                <div className="mt-8 space-y-3 border-t border-white/10 pt-6">
                  <div className="flex items-start gap-3">
                    <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-semibold text-white">ООО РПСС</p>
                      <p className="mt-0.5 text-xs text-white/45">{site.address}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-semibold text-white">Работаем официально</p>
                      <p className="mt-0.5 text-xs text-white/45">
                        Договор, закрывающие документы и гарантия на выполненные работы.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
