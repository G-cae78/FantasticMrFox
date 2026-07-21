import Link from "next/link";
import Image from "next/image";
import SpecPlate from "@/components/SpecPlate";
import ClientMarquee from "@/components/ClientMarquee";
import ImageCarousel from "@/components/ImageCarousel";

const HERO_SLIDES = [
  { src: "/images/FabecWork1.jpeg", alt: "A Fabec technician preparing a hydraulic hose assembly on site" },
  { src: "/images/FabecFittings2.jpg", alt: "A crate of hose ferrules ready for assembly" },
  { src: "/images/FabecWork7.jpeg", alt: "Fabec technicians at work in the yard" },
  { src: "/images/FabecFittings1.jpg", alt: "Hydraulic hose ferrules prepared before assembly" },
  { src: "/images/FabecWork9.jpeg", alt: "Fabec technicians at work in the yard skiving" },
  { src: "/images/FabecFittings3.jpg", alt: "Hammer union fittings crated and ready for dispatch" },
  { src: "/images/FabecFittings4.jpg", alt: "Threaded flange fittings packed for shipment" },
  { src: "/images/FabecHose1.jpg", alt: "A hydraulic hose ready for assembly" },
  { src: "/images/FabecHose2.jpeg", alt: "Hydraulic hose stock prepared for supply" },
  { src: "/images/FabecHose4.jpeg", alt: "Hydraulic hose inventory in the workshop" },
  { src: "/images/FabecWork4.jpeg", alt: "Fabec worksite activity showing hose and fitting handling" },
];

const GAUGE_SLIDES = [
  { src: "/images/FabecGauge1.jpeg", alt: "A hydraulic pressure gauge used in testing" },
  { src: "/images/FabecGauge2.jpeg", alt: "A hydraulic pressure gauge used in testing" },
  { src: "/images/FabecGauge1.jpeg", alt: "A hydraulic pressure gauge used in testing" },
];

const SERVICES = [
  {
    eyebrow: "Manufacture & Supply",
    title: "Hydraulic Hose",
    body: "Hoses built and supplied for oilfield service work, sized and rated to the job, not off a generic shelf.",
  },
  {
    eyebrow: "Fittings",
    title: "Fittings & Couplings",
    body: "The full range of fittings to match your hose and equipment, in stock and ready to assemble.",
  },
  {
    eyebrow: "Certified Testing",
    title: "Pressure Testing",
    body: "Every hose assembly is pressure-tested before it leaves the shop, so it holds up on location.",
  },
  {
    eyebrow: "On Site",
    title: "Hose Assembly",
    body: "Crimping and assembly done to spec, with fast turnaround when a rig can't afford downtime.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate bg-navy text-cream overflow-hidden min-h-[620px] sm:min-h-[680px] flex items-center">
        <ImageCarousel
          images={HERO_SLIDES}
          interval={4000}
          className="absolute inset-0 z-0"
          imageClassName="opacity-100 brightness-110 saturate-110 scale-105"
          priority
          sizes="100vw"
        />
        {/* Dark gradient so the heading and body text stay legible over the photos */}
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-navy via-navy/65 to-navy/15" />
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-navy/90 via-transparent to-navy/25" />

        <div className="relative z-20 mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-24 w-full">
          <div className="max-w-xl">
            <p className="font-mono text-xs tracking-widest2 uppercase text-gold mb-4">
              Port Harcourt, Rivers State, Nigeria
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.05] tracking-tight max-w-[12ch] sm:max-w-none">
              Hydraulic hose built for the field, not the shelf.
            </h1>
            <p className="mt-6 text-base sm:text-lg text-cream/80 max-w-xl leading-relaxed">
              Fabec Hydraulics manufactures and supplies hydraulic hose and
              fittings for oilfield service operations, with every assembly
              pressure-tested before it goes out the door. Over 25 years of
              hands-on experience behind every job.
            </p>
            <div className="mt-9 flex flex-col sm:flex-row sm:flex-wrap gap-4">
              <Link
                href="/contact"
                className="w-full sm:w-auto text-center bg-gold hover:bg-goldmuted text-navy font-display uppercase tracking-widest2 text-sm px-7 py-3.5 transition-colors"
              >
                Request a Quote
              </Link>
              <Link
                href="/services"
                className="w-full sm:w-auto text-center border border-cream/40 hover:border-gold hover:text-gold font-display uppercase tracking-widest2 text-sm px-7 py-3.5 transition-colors"
              >
                View Services
              </Link>
            </div>
          </div>
        </div>

        {/* <div className="hidden sm:block absolute bottom-8 right-8 bg-navydeep border-4 border-navy2 rounded-full p-2 shadow-xl z-10">
          <ImageCarousel
            images={GAUGE_SLIDES}
            interval={5000}
            className="w-32 h-32 lg:w-40 lg:h-40 rounded-full"
            sizes="160px"
          />
        </div> */}
      </section>

      {/* Trust strip */}
      <ClientMarquee />

      {/* Services preview */}
      <section className="bg-cream">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-24">
          <div className="max-w-2xl mb-12">
            <p className="font-mono text-xs tracking-widest2 uppercase text-goldmuted mb-3">
              What We Do
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink">
              Four things, done properly.
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            {SERVICES.map((s) => (
              <SpecPlate key={s.title} eyebrow={s.eyebrow} title={s.title}>
                {s.body}
              </SpecPlate>
            ))}
          </div>
          <div className="mt-10">
            <Link
              href="/services"
              className="font-display uppercase tracking-widest2 text-sm text-goldmuted hover:text-rust transition-colors"
            >
              See full service details &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* Gallery: fittings in stock */}
      <section className="bg-navy2">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-20">
          <div className="max-w-2xl mb-10">
            <p className="font-mono text-xs tracking-widest2 uppercase text-gold mb-3">
              In The Yard
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-cream">
              Fittings, on the shelf and ready to go.
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { src: "/images/FabecFittings2.jpg", alt: "A crate of hose ferrules ready for assembly" },
              { src: "/images/FabecFittings3.jpg", alt: "Hammer union fittings crated and ready for dispatch" },
              { src: "/images/FabecFittings4.jpg", alt: "Threaded flange fittings packed for shipment" },
              { src: "/images/FabecFittings6.jpg", alt: "Flange fittings arranged in a supply crate" },
            ].map((img) => (
              <div key={img.src} className="relative aspect-square overflow-hidden border border-white/10">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 23vw"
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience banner */}
      <section className="bg-navy text-cream">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-20 grid sm:grid-cols-3 gap-8 items-center">
          <div className="flex sm:justify-end">
            <div className="font-mono text-6xl sm:text-7xl font-semibold text-gold">
              25<span className="text-2xl sm:text-3xl align-top">+</span>
            </div>
          </div>
          <div className="sm:col-span-2">
            <p className="mt-4 text-cream/70 max-w-xl leading-relaxed">
              Fabec Hydraulics is run by someone who has spent over two
              decades in the fluid power and oilfield industry. That
              experience shapes every hose we build and every fitting
              we supply.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-cream2">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-14 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-6">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink text-center sm:text-left">
            Need hose, fittings, or a pressure test scheduled?
          </h2>
          <Link
            href="/contact"
            className="w-full sm:w-auto text-center bg-ink hover:bg-navy text-cream font-display uppercase tracking-widest2 text-sm px-7 py-3.5 transition-colors whitespace-nowrap"
          >
            Talk to Us
          </Link>
        </div>
      </section>
    </>
  );
}
