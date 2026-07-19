const CLIENTS = ["SCHLUMBERGER", "HALIBURTON", "AOS ORWELL", "PIMO MAFUTA", "BEREAN", "TECON", "JAD CONSTRUCTION", "HYDROSERVE NIG LTD", "FEROTEX", "NYMAGX"];

// TODO: if you get permission + logo files from these companies, drop
// PNGs into public/images/clients/ and swap the <span> below for an
// <Image> tag pointing at the file. Until then, this uses a plain
// typographic wordmark rather than reproducing their actual logos.

export default function ClientMarquee() {
  // Repeat the list a few times so the strip has enough items to loop
  // seamlessly at any screen width.
  const items = [...CLIENTS, ...CLIENTS, ...CLIENTS, ...CLIENTS];

  return (
    <section className="bg-navy2 border-t border-white/10 overflow-hidden">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-10">
        <p className="text-center font-mono text-xs tracking-widest2 uppercase text-cream/40 mb-6">
          Registered Hose &amp; Fittings Vendor for Oilfield Service Operations in the Niger Delta
        </p>
      </div>

      <div className="group relative w-full">
        <div className="flex w-max animate-[marquee_120s_linear_infinite] group-hover:[animation-play-state:paused] motion-reduce:animate-none">
          {[...items, ...items].map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="font-display text-3xl sm:text-4xl tracking-wide text-cream/50 px-10 sm:px-15 whitespace-nowrap select-none"
            >
              {name}
            </span>
          ))}
        </div>
        {/* Edge fade so the loop doesn't cut off abruptly */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-navy2 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-navy2 to-transparent" />
      </div>

      <div className="pb-10" />
    </section>
  );
}
