"use client";

import { MapPin } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/site";

export function Map() {
  return (
    <section id="map" className="scroll-mt-24 bg-mist py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-3 sm:px-4 md:px-6 lg:px-8">
        <Reveal>
          <div className="mb-6 sm:mb-8 flex items-center gap-2 sm:gap-3">
            <MapPin className="h-4 sm:h-5 w-4 sm:w-5 text-accent" aria-hidden="true" />
            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-navy">
              Наш офис
            </h2>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="overflow-hidden rounded-[1.5rem] sm:rounded-3xl border border-navy/[0.08] shadow-soft">
            <iframe
              src="https://yandex.ru/map-widget/v1/?um=constructor%3Aa0c8c4d4e0a5d1f3b2e7c6f5d4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4&amp;source=constructor&amp;ll=57.5431%2C65.9959&amp;z=16&amp;pt=57.5431%2C65.9959%2Cpm2rdm&amp;text=%D0%A3%D1%81%D0%B8%D0%BD%D1%81%D0%BA%2C%20%D1%83%D0%BB%20%D0%9F%D1%80%D0%BE%D0%BC%D1%8B%D1%88%D0%BB%D0%B5%D0%BD%D0%BD%D0%B0%D1%8F%2C%2019"
              width="100%"
              height="350"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`Карта расположения офиса ООО РПСС в Усинске`}
              className="w-full"
            />
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-5 sm:mt-6 flex flex-col gap-1.5 sm:gap-2 text-xs sm:text-sm text-navy/60 sm:flex-row sm:items-center sm:gap-5 sm:gap-6">
            <span className="inline-flex items-center gap-1.5 sm:gap-2">
              <MapPin className="h-3.5 sm:h-4 w-3.5 sm:w-4 text-accent" aria-hidden="true" />
              {site.address}
            </span>
            <span>
              Телефон: <a href={site.phoneHref} className="font-bold text-accent hover:underline">{site.phone}</a>
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
