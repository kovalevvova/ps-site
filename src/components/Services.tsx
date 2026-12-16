import {
  ArrowRight,
  Check,
  FireExtinguisher,
  Flame,
  KeyRound,
  Video,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

const services = [
  {
    icon: Flame,
    title: "Пожарная сигнализация",
    description:
      "Проектирование, монтаж и обслуживание автоматических систем пожарной сигнализации и оповещения.",
    features: ["Проект и согласование", "Монтаж под ключ", "Техническое обслуживание"],
  },
  {
    icon: FireExtinguisher,
    title: "Поверка и заправка огнетушителей",
    description:
      "Проверка, перезарядка и подготовка огнетушителей к эксплуатации для организаций и предприятий.",
    features: ["Все типы огнетушителей", "Сроки от одного дня", "Документы для проверок"],
  },
  {
    icon: KeyRound,
    title: "Системы СКУД",
    description:
      "Контроль доступа, домофоны и турникеты для офисов, производств и бюджетных учреждений.",
    features: ["Карты и биометрия", "Интеграция с видео", "Удалённое управление"],
  },
  {
    icon: Video,
    title: "Видеонаблюдение",
    description:
      "IP-камеры, регистраторы и архив записей с удалённым доступом к объекту из любой точки.",
    features: ["Проектирование системы", "Монтаж и настройка", "Удалённый просмотр"],
  },
];

export function Services() {
  return (
    <section id="services" className="scroll-mt-24 bg-white py-16 sm:py-20 md:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-5 md:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Услуги"
            title={
              <>
                Полный цикл работ по{" "}
                <span className="text-accent">безопасности объекта</span>
              </>
            }
            description="Берём на себя всё — от обследования объекта и проекта до монтажа, настройки и дальнейшего обслуживания."
          />
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <Reveal key={service.title} delay={index * 0.08} className="h-full">
              <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-navy/[0.08] bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-glow sm:p-7 md:p-8">
                <div
                  className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-accent transition-transform duration-300 group-hover:scale-x-100"
                  aria-hidden="true"
                />
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                  <service.icon className="h-7 w-7" aria-hidden="true" />
                </span>
                <h3 className="mt-6 text-xl font-extrabold tracking-tight text-navy">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-navy/60">{service.description}</p>
                <ul className="mt-5 space-y-2.5">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2.5 text-sm text-navy/70">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                        <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-accent transition-colors hover:text-accent-dark"
                >
                  Обсудить задачу
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
