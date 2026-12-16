import type { LucideIcon } from "lucide-react";
import {
  Award,
  BadgeCheck,
  MapPin,
  ShieldCheck,
  Users,
  Zap,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

type Advantage = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const advantages: Advantage[] = [
  {
    icon: Award,
    title: "Более 10 лет опыта",
    description:
      "Знаем, как работают системы безопасности на реальных объектах, и учитываем требования проверок.",
  },
  {
    icon: MapPin,
    title: "Работаем по всей Коми",
    description:
      "Выезжаем в Усинск, Печору, Ухту, Воркуту, Инту и другие населённые пункты республики.",
  },
  {
    icon: ShieldCheck,
    title: "Гарантия на работы",
    description:
      "Закрепляем результат в договоре и отвечаем за оборудование и монтаж после сдачи объекта.",
  },
  {
    icon: Zap,
    title: "Современные технологии",
    description:
      "Подбираем актуальное оборудование с удалённым контролем, аналитикой и интеграциями.",
  },
  {
    icon: Users,
    title: "Индивидуальный подход",
    description:
      "Сначала обследуем объект и задачу, затем предлагаем решение без лишнего оборудования.",
  },
  {
    icon: BadgeCheck,
    title: "Конкурентные цены",
    description:
      "Прозрачная смета без скрытых платежей и варианты решений под бюджет вашего проекта.",
  },
];

export function Advantages() {
  return (
    <section id="advantages" className="scroll-mt-24 bg-white py-16 sm:py-20 md:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-5 md:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Преимущества"
            title={
              <>
                Почему выбирают{" "}
                <span className="text-accent">ООО РПСС</span>
              </>
            }
            description="Мы соединяем инженерный подход, аккуратный монтаж и понятный сервис — чтобы безопасность объекта не зависела от случайностей."
          />
        </Reveal>

        <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {advantages.map((advantage, index) => (
            <Reveal key={advantage.title} delay={index * 0.07} className="h-full">
              <article className="group h-full rounded-2xl border border-navy/[0.07] bg-mist p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/25 hover:bg-white hover:shadow-soft sm:p-6 md:p-7">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-accent shadow-sm transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                  <advantage.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-extrabold text-navy">{advantage.title}</h3>
                <p className="mt-2 text-sm leading-6 text-navy/55">{advantage.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
