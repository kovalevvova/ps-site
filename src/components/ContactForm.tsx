"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Send } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const schema = z.object({
  name: z.string().trim().min(2, "Укажите имя"),
  phone: z
    .string()
    .trim()
    .min(10, "Укажите телефон")
    .regex(/^[+\d\s()\-]{10,20}$/, "Проверьте номер телефона"),
  message: z.string().trim().max(1000, "Слишком длинное сообщение").optional(),
});

type FormValues = z.infer<typeof schema>;

const inputClass =
  "w-full rounded-xl border bg-white px-4 py-3 text-sm text-navy outline-none transition placeholder:text-navy/35 focus:border-accent focus:ring-4 focus:ring-accent/10";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      phone: "",
      message: "",
    },
  });

  const onSubmit = () => {
    setSubmitted(true);
    reset();
  };

  if (submitted) {
    return (
      <div className="flex min-h-[430px] flex-col items-center justify-center text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-500">
          <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
        </span>
        <h3 className="mt-6 text-2xl font-extrabold text-navy">Заявка отправлена</h3>
        <p className="mt-3 max-w-sm text-sm leading-6 text-navy/55">
          Спасибо! Мы свяжемся с вами в ближайшее время, чтобы уточнить задачу и
          предложить решение.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 inline-flex items-center justify-center rounded-xl border border-navy/10 px-5 py-3 text-sm font-bold text-navy transition-colors hover:border-accent/30 hover:text-accent"
        >
          Отправить ещё одну заявку
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-3.5 sm:space-y-5" noValidate>
      <div>
        <label htmlFor="name" className="mb-1.5 sm:mb-2 block text-xs sm:text-sm font-bold text-navy">
          Ваше имя <span className="text-accent">*</span>
        </label>
        <input
          id="name"
          type="text"
          autoComplete="name"
          placeholder="Как к вам обращаться"
          className={`${inputClass} ${errors.name ? "border-accent" : "border-navy/10"}`}
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? "name-error" : undefined}
          {...register("name")}
        />
        {errors.name && (
          <p id="name-error" className="mt-1 sm:mt-1.5 text-[11px] sm:text-xs font-semibold text-accent">
            {errors.name.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="phone" className="mb-1.5 sm:mb-2 block text-xs sm:text-sm font-bold text-navy">
          Телефон <span className="text-accent">*</span>
        </label>
        <input
          id="phone"
          type="tel"
          autoComplete="tel"
          placeholder="+7 (___) ___-__-__"
          className={`${inputClass} ${errors.phone ? "border-accent" : "border-navy/10"}`}
          aria-invalid={errors.phone ? true : undefined}
          aria-describedby={errors.phone ? "phone-error" : undefined}
          {...register("phone")}
        />
        {errors.phone && (
          <p id="phone-error" className="mt-1 sm:mt-1.5 text-[11px] sm:text-xs font-semibold text-accent">
            {errors.phone.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 sm:mb-2 block text-xs sm:text-sm font-bold text-navy">
          Сообщение
        </label>
        <textarea
          id="message"
          rows={3}
          placeholder="Коротко опишите объект или задачу"
          className={`${inputClass} resize-none ${
            errors.message ? "border-accent" : "border-navy/10"
          }`}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "message-error" : undefined}
          {...register("message")}
        />
        {errors.message && (
          <p id="message-error" className="mt-1 sm:mt-1.5 text-[11px] sm:text-xs font-semibold text-accent">
            {errors.message.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="group inline-flex w-full items-center justify-center gap-1.5 sm:gap-2 rounded-xl bg-accent px-4 sm:px-5 py-3 sm:py-3.5 text-xs sm:text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-accent-dark disabled:pointer-events-none disabled:opacity-60 min-h-[44px]"
      >
        {isSubmitting ? "Отправляем..." : "Отправить заявку"}
        <Send className="h-3.5 sm:h-4 w-3.5 sm:w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
      </button>

      <p className="mt-2 sm:mt-3 text-center text-[10px] sm:text-[11px] leading-4 sm:leading-5 text-navy/40">
        Нажимая кнопку, вы соглашаетесь на обработку персональных данных.
      </p>
    </form>
  );
}
