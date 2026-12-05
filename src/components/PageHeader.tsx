interface PageHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  image: string;
}

/** Reusable hero band for inner pages, with a background photo and dark overlay. */
export default function PageHeader({ eyebrow, title, subtitle, image }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden text-white">
      <div className="absolute inset-0">
        <img src={image} alt="" aria-hidden="true" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900/92 via-navy-800/85 to-navy-800/70" />
      </div>
      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-32">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand-500">{eyebrow}</p>
        <h1 className="mt-2 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl">{title}</h1>
        {subtitle && <p className="mt-4 max-w-2xl text-lg text-slate-200">{subtitle}</p>}
      </div>
    </section>
  );
}
