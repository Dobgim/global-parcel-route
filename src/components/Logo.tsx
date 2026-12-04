import { company } from "../data/company";

interface LogoProps {
  variant?: "light" | "dark";
  className?: string;
}

/** Original Global Parcel Route wordmark + globe/route mark. */
export default function Logo({ variant = "dark", className = "" }: LogoProps) {
  const textColor = variant === "light" ? "text-white" : "text-navy-800";
  const subColor = variant === "light" ? "text-white/70" : "text-slate-500";

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <img src="/logo.svg" alt="" aria-hidden="true" className="h-9 w-9" />
      <span className="flex flex-col leading-none">
        <span className={`text-lg font-extrabold tracking-tight ${textColor}`}>
          Global Parcel <span className="text-brand-500">Route</span>
        </span>
        <span className={`text-[10px] font-medium uppercase tracking-[0.18em] ${subColor}`}>
          {company.shortName} · Worldwide Delivery
        </span>
      </span>
    </span>
  );
}
