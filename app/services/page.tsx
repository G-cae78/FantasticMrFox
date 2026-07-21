import Link from "next/link";
import Image from "next/image";
import ImageCarousel from "@/components/ImageCarousel";

export const metadata = {
  title: "Services | FABEC Hydraulics and Supply Company Limited",
  description:
    "Hydraulic hose manufacture and supply, fittings, hose assembly, and certified pressure testing for oilfield service operations.",
};

const SERVICES = [
  {
    eyebrow: "01 - Manufacture and Supply",
    title: "Hydraulic Hose",
    body: "We build and supply hydraulic hose for oilfield service work, matched to the pressure rating, fluid type, and environment of the job, not pulled off a generic shelf. Stock is kept on hand so a delay in the field doesn't turn into a delay on the hose.",
    images: [
      { src: "/images/FabecHose1.jpg", alt: "Hydraulic hose stock ready for supply" },
      { src: "/images/FabecHose2.jpeg", alt: "Hydraulic hose stock prepared for supply" },
      { src: "/images/FabecHose3.jpeg", alt: "Hydraulic hose stock prepared for dispatch" },
      { src: "/images/FabecHose4.jpeg", alt: "Hydraulic hose inventory in the workshop" },
      { src: "/images/FabecHose5.jpeg", alt: "Hydraulic hose stock laid out for assembly" },
      { src: "/images/FabecHose7.jpeg", alt: "Hydraulic hose stock ready for assembly" },
    ],
  },
  {
    eyebrow: "02 - Full Range",
    title: "Fittings & Couplings",
    body: "Fittings and couplings to match every hose we supply, so an assembly goes out complete and ready to install. If your equipment calls for a specific thread or connection, we can source and fit it.",
    images: [
      { src: "/images/FabecFittings1.jpg", alt: "Hydraulic hose ferrules prepared before assembly" },
      { src: "/images/FabecQuickCoupling.jpeg", alt: "A crate of hose ferrules ready for assembly" },
      { src: "/images/FabecFittings2.jpg", alt: "Hammer union fittings crated and ready for dispatch" },
      { src: "/images/FabecFittings3.jpg", alt: "Hammer union fittings crated and ready for dispatch" },
      { src: "/images/FabecFittings4.jpg", alt: "Threaded flange fittings packed for shipment" },
      { src: "/images/FabecFittings6.jpg", alt: "Flange fittings arranged in a supply crate" },
      { src: "/images/FabecFittings7.jpg", alt: "A crate of fittings prepared for supply" },
      { src: "/images/FabecFittings7.jpeg", alt: "A crate of fittings prepared for supply" },
      { src: "/images/FabecFittings8.jpeg", alt: "Flange fittings arranged and ready for supply" },
      { src: "/images/FabecFittings10.jpeg", alt: "Fittings laid out for assembly" },
      { src: "/images/FabecFittings11.jpeg", alt: "Fittings inventory ready for dispatch" },
      { src: "/images/FabecFittings12.jpeg", alt: "Fittings stocked for immediate supply" },
      { src: "/images/FabecFittings13.jpg", alt: "A supply of fittings prepared for a job" },
    ],
  },
  {
    eyebrow: "03 - Assembly",
    title: "Hose Assembly & Crimping",
    body: "Hose and fittings assembled and crimped to spec in-house, rather than shipped as loose parts for someone else to figure out on site.",
    images: [
      { src: "/images/FabecCrimp1.jpeg", alt: "A Fabec technician crimping a hydraulic hose assembly" },
      { src: "/images/FabecCrimp2.jpeg", alt: "Hydraulic hose crimping in progress" },
      { src: "/images/FabecCrimp3.jpeg", alt: "A finished hydraulic hose assembly after crimping" },
    ],
  },
  {
    eyebrow: "04 - Certified",
    title: "Pressure Testing",
    body: "Every hose assembly is pressure-tested before it leaves the shop. It is the one step that cannot be skipped, so we do not skip it. A tested hose is one you can trust on location.",
    images: [
      { src: "/images/FabecGauge1.jpeg", alt: "A hydraulic pressure gauge used in testing" },
      { src: "/images/FabecGauge2.jpeg", alt: "A hydraulic pressure gauge used during testing" },
      { src: "/images/FabecValve1.jpeg", alt: "A hydraulic valve used in pressure testing" },
    ],
  },
];

const PROCESS = [
  { step: "01", title: "Tell us the job", body: "Pressure rating, fluid, fittings, and length, whatever you know about the application." },
  { step: "02", title: "We spec the assembly", body: "We match hose, fittings, and crimp to what the job actually needs." },
  { step: "03", title: "Build & test", body: "Assembled in-house, then pressure-tested before it's signed off." },
  { step: "04", title: "Delivered ready", body: "Ready to install, with no guesswork left for you on location." },
];

export default function ServicesPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy text-cream min-h-[360px] sm:min-h-[420px] flex items-end">
        <ImageCarousel
          images={[
            { src: "/images/FabecHose7.jpeg", alt: "Hydraulic hose stock ready for assembly" },
            { src: "/images/FabecFittings8.jpeg", alt: "Flange fittings arranged and ready for supply" },
            { src: "/images/FabecCrimp1.jpeg", alt: "A Fabec technician crimping a hydraulic hose assembly" },
            { src: "/images/FabecGauge1.jpeg", alt: "A hydraulic pressure gauge used during testing" },
          ]}
          interval={5000}
          className="absolute inset-0"
          imageClassName="brightness-90 saturate-110 scale-105"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-navy via-navy/70 to-navy/20" />
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-navy/85 via-transparent to-navy/25" />

        <div className="relative z-20 mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-20 w-full">
          <p className="font-mono text-xs tracking-widest2 uppercase text-gold mb-4">
            Services
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold max-w-2xl leading-[1.02] sm:leading-tight">
            Hoses, Fittings and Certified Testing Under One Roof.
          </h1>
          <p className="mt-6 text-cream/75 max-w-xl leading-relaxed">
            Everything an oilfield service operation needs to keep its
            hydraulic lines running, supplied and tested by people who
            know what happens when a hose fails on location.
          </p>
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-20 space-y-16 sm:space-y-24">
          {SERVICES.map((s, i) => (
            <div key={s.title} className="grid lg:grid-cols-2 gap-8 lg:gap-14 items-center">
              <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                <p className="font-mono text-xs tracking-widest2 uppercase text-goldmuted mb-3">
                  {s.eyebrow}
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink mb-4">
                  {s.title}
                </h2>
                <p className="text-ink/75 leading-relaxed max-w-lg">{s.body}</p>
              </div>
              <div className={`relative aspect-[5/4] overflow-hidden border-4 border-navy2 ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                <ImageCarousel
                  images={s.images}
                  interval={3500}
                  className="absolute inset-0"
                  sizes="(max-width: 1024px) 90vw, 45vw"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-navy2 text-cream">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-20">
          <p className="font-mono text-xs tracking-widest2 uppercase text-gold mb-3">
            How It Works
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold mb-12">
            From inquiry to a tested assembly.
          </h2>
          <div className="grid md:grid-cols-4 gap-8">
            {PROCESS.map((p, i) => (
              <div key={p.step} className="relative">
                <div className="font-mono text-gold text-2xl mb-3">{p.step}</div>
                <h3 className="font-display text-lg font-medium mb-2">{p.title}</h3>
                <p className="text-sm text-cream/70 leading-relaxed">{p.body}</p>
                {i < PROCESS.length - 1 && (
                  <span className="hidden sm:block absolute top-3 -right-4 w-8 h-px bg-white/15" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-20">
          <div className="max-w-2xl mb-10">
            <p className="font-mono text-xs tracking-widest2 uppercase text-goldmuted mb-3">
              Industries We Serve
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink">
              Wherever hydraulic pressure does the work.
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { src: "/images/FabecOilAndGas.jpg", alt: "Oil and gas industry operations", label: "Oil & Gas" },
              { src: "/images/FabecConstruction.jpg", alt: "Construction industry operations", label: "Construction" },
              { src: "/images/FabecMaritime.jpg", alt: "Maritime industry operations", label: "Maritime" },
              { src: "/images/FabecCranes.JPG", alt: "Crane and heavy lifting operations", label: "Cranes & Lifting" },
            ].map((ind) => (
              <div key={ind.src} className="relative aspect-[3/4] overflow-hidden group">
                <Image
                  src={ind.src}
                  alt={ind.alt}
                  fill
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 23vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navydeep/90 via-navydeep/10 to-transparent" />
                <p className="absolute bottom-4 left-4 right-4 font-display text-lg sm:text-xl font-semibold text-cream">
                  {ind.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream2">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-14 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-6">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink text-center sm:text-left">
            Ready to spec out a job?
          </h2>
          <Link
            href="/contact"
            className="w-full sm:w-auto text-center bg-ink hover:bg-navy text-cream font-display uppercase tracking-widest2 text-sm px-7 py-3.5 transition-colors whitespace-nowrap"
          >
            Request a Quote
          </Link>
        </div>
      </section>
    </>
  );
}
