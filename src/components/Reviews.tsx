"use client";

import { Star, StarHalf } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { reviews } from "@/lib/site";

function StarRating({ rating }: { rating: number }) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.5;

  return (
    <div className="flex items-center gap-0.5" aria-label={`Рейтинг: ${rating} из 5`}>
      {Array.from({ length: fullStars }).map((_, i) => (
        <Star key={`full-${i}`} className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden="true" />
      ))}
      {hasHalf && (
        <StarHalf className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden="true" />
      )}
    </div>
  );
}

export function Reviews() {
  return (
    <section id="reviews" className="scroll-mt-24 bg-mist py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Отзывы"
            title={
              <>
                Что говорят наши{" "}
                <span className="text-accent">клиенты</span>
              </>
            }
            description="Реальные отзывы компаний и организаций, с которыми мы работали по всей Республике Коми."
          />
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review, index) => (
            <Reveal key={index} delay={index * 0.06} className="h-full">
              <article className="group h-full rounded-2xl border border-navy/[0.08] bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-accent/25 hover:shadow-glow sm:p-7">
                <StarRating rating={review.rating} />
                <p className="mt-4 text-sm leading-7 text-navy/65 italic">
                  «{review.text}»
                </p>
                <div className="mt-5 flex items-center gap-3 border-t border-navy/[0.07] pt-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent/10 text-sm font-bold text-accent">
                    {review.name[0]}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-navy">{review.name}</p>
                    <p className="text-xs text-navy/45">{review.role}</p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
