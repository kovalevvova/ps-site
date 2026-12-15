import { ShieldCheck } from "lucide-react";
import { site } from "@/lib/site";

type LogoProps = {
  className?: string;
  compact?: boolean;
};

export function Logo({ className = "", compact = false }: LogoProps) {
  return (
    <a
      href="#top"
      className={`group inline-flex items-center gap-3 ${className}`}
      aria-label={`${site.name} — на главную`}
    >
      <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-white shadow-[0_8px_24px_-8px_rgba(233,69,96,0.9)] transition-transform duration-300 group-hover:-translate-y-0.5">
        <ShieldCheck className="h-6 w-6" strokeWidth={2.2} aria-hidden="true" />
      </span>
      <span className="leading-tight">
        <span className="block text-lg font-extrabold tracking-tight text-white">
          ООО <span className="text-accent">РПСС</span>
        </span>
        {!compact && (
          <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.22em] text-white/50">
            Региональная пожарно-спасательная служба
          </span>
        )}
      </span>
    </a>
  );
}
