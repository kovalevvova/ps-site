import { Building2, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { site } from "@/lib/site";

export function Contact() {
  return (
    <section
      id="contact"
      className="relative scroll-mt-24 overflow-hidden bg-navy py-20 sm:py-24 lg:py-28"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-grid opacity-30 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_78%)]" />
        <div className="absolute -left-24 top-1/4 h-80 w-80 rounded-full bg-accent/15 blur-3xl" />
        <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-[#3b82f6]/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-3 sm:px-4 md:px-6 lg:px-8">
        <div className="grid items-start gap-8 md:gap-10 lg:gap-12 md:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <Reveal>
            <SectionHeading
              align="left"
              light
              eyebrow="Свяжитесь с нами"
              title={
                <>
                  Обсудим{" "}
                  <span className="text-accent">ваш проект</span>
                </>
              }
              description="Оставьте заявку — ответим на вопросы, сориентируем по стоимости и предложим удобное время для выезда на объект."
            />

            <div className="-mt-3 space-y-2.5 sm:space-y-3">
              <a
                href={site.phoneHref}
                className="group flex items-start gap-3 sm:gap-4 rounded-xl sm:rounded-2xl border border-white/10 bg-white/[0.04] p-4 sm:p-5 transition-colors hover:border-accent/30 hover:bg-white/[0.07] min-h-[44px]"
              >
                <span className="flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-lg sm:rounded-xl bg-accent/10 text-accent">
                  <Phone className="h-4 sm:h-5 w-4 sm:w-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-white/35">
                    Телефон
                  </span>
                  <span className="mt-0.5 sm:mt-1 block text-sm sm:text-base font-bold text-white transition-colors group-hover:text-accent">
                    {site.phone}
                  </span>
                </span>
              </a>

              <div className="flex items-start gap-3 sm:gap-4 rounded-xl sm:rounded-2xl border border-white/10 bg-white/[0.04] p-4 sm:p-5 min-h-[44px]">
                <span className="flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-lg sm:rounded-xl bg-accent/10 text-accent">
                  <MapPin className="h-4 sm:h-5 w-4 sm:w-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-white/35">
                    Адрес
                  </span>
                  <span className="mt-0.5 sm:mt-1 block text-xs sm:text-sm font-semibold leading-5 sm:leading-6 text-white">
                    {site.address}
                  </span>
                </span>
              </div>

              <div className="flex items-start gap-3 sm:gap-4 rounded-xl sm:rounded-2xl border border-white/10 bg-white/[0.04] p-4 sm:p-5 min-h-[44px]">
                <span className="flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-lg sm:rounded-xl bg-accent/10 text-accent">
                  <Building2 className="h-4 sm:h-5 w-4 sm:w-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-white/35">
                    Работаем
                  </span>
                  <span className="mt-0.5 sm:mt-1 block text-xs sm:text-sm font-semibold leading-5 sm:leading-6 text-white">
                    {site.regionLabel}. Выезд на объекты по всей республике.
                  </span>
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="rounded-[1.5rem] sm:rounded-[2rem] bg-white p-5 sm:p-7 shadow-2xl">
              <div className="mb-5 sm:mb-6">
                <h3 className="text-lg sm:text-xl font-extrabold text-navy">Заказать звонок</h3>
                <p className="mt-1.5 text-xs sm:text-sm text-navy/50">
                  Заполните форму — мы перезвоним и ответим на вопросы.
                </p>
              </div>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
