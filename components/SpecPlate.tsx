import { ReactNode } from "react";

type SpecPlateProps = {
  eyebrow: string;
  title: string;
  children: ReactNode;
  dark?: boolean;
};

/**
 * Signature card: styled like a stamped equipment nameplate,
 * rivets in each corner, a mono eyebrow spec line, and a hairline
 * inset border like a stamped plate's edge.
 */
export default function SpecPlate({ eyebrow, title, children, dark = false }: SpecPlateProps) {
  const base = dark
    ? "bg-navy2 text-cream border-white/15"
    : "bg-cream text-ink border-ink/15";

  return (
    <div className={`relative border p-6 sm:p-7 ${base}`}>
      {/* rivets */}
      <span className="absolute top-3 left-3 h-2 w-2 rounded-full bg-current opacity-20" />
      <span className="absolute top-3 right-3 h-2 w-2 rounded-full bg-current opacity-20" />
      <span className="absolute bottom-3 left-3 h-2 w-2 rounded-full bg-current opacity-20" />
      <span className="absolute bottom-3 right-3 h-2 w-2 rounded-full bg-current opacity-20" />

      {/* inset edge */}
      <span className="pointer-events-none absolute inset-2 border border-current opacity-10" />

      <p className="font-mono text-[11px] tracking-widest2 uppercase text-gold mb-2">
        {eyebrow}
      </p>
      <h3 className="font-display text-xl sm:text-2xl font-medium mb-3">
        {title}
      </h3>
      <div className="text-sm leading-relaxed opacity-80">{children}</div>
    </div>
  );
}
