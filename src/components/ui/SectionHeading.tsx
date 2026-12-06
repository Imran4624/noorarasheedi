import { GridPattern } from "./GridPattern";

export function SectionHeading({
  id,
  eyebrow,
  title,
  subtitle,
}: {
  id: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="relative mx-auto mb-12 max-w-3xl text-center md:mb-16">
      <GridPattern className="opacity-80" />
      <p className="relative text-sm font-semibold text-glow ltr:tracking-[0.22em] ltr:uppercase">{eyebrow}</p>
      <h2 id={id} className="relative mt-3 font-display text-[2.25rem] font-extrabold leading-[1.2] text-light md:text-[2.5rem] lg:text-[2.75rem]">
        {title}
      </h2>
      {subtitle ? (
        <p className="relative mt-4 text-[17px] leading-[1.7] text-muted rtl:text-lg rtl:leading-[1.9]">{subtitle}</p>
      ) : null}
    </div>
  );
}
