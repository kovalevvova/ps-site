import { ArrowUp, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/Logo";
import { navigation, site } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#141424] py-12 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-5 md:px-6 lg:px-8">
        <div className="grid gap-8 sm:gap-10 md:grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_1fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-6 text-white/45">
              {site.legalName} — системы пожарной безопасности, СКУД и
              видеонаблюдения в Усинске и Республике Коми.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-bold text-white">Навигация</h2>
            <nav className="mt-4 flex flex-col gap-2.5" aria-label="Навигация в подвале">
              {navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm text-white/45 transition-colors hover:text-accent"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <h2 className="text-sm font-bold text-white">Контакты</h2>
            <div className="mt-4 space-y-3">
              <a
                href={site.phoneHref}
                className="flex items-start gap-3 text-sm text-white/55 transition-colors hover:text-accent"
              >
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                {site.phone}
              </a>
              <div className="flex items-start gap-3 text-sm leading-6 text-white/55">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                {site.address}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-white/35 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.legalName}. ИНН {site.inn}, КПП {site.kpp}, ОГРН {site.ogrn}. Все права защищены.
          </p>
          <div className="flex items-center gap-5">
            <p>Информация на сайте не является публичной офертой.</p>
            <a
              href="#top"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 text-white/50 transition-colors hover:border-accent/30 hover:text-accent"
              aria-label="Наверх"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
