import Link from "next/link";
import Image from "next/image";
import SpecPlate from "@/components/SpecPlate";

export const metadata = {
  title: "About | FABEC Hydraulics and Supply Company Limited",
  description:
    "FABEC Hydraulics and Supply Company Limited, a Port Harcourt based supplier of hydraulic hose, fittings, and pressure testing, led by 25+ years of hands-on industry experience.",
};

export default function AboutPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy text-cream min-h-[320px] sm:min-h-[380px] flex items-end">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/FabecHose7.jpeg"
            alt="Flange fittings supplied by Fabec Hydraulics, arranged in a crate"
            fill
            sizes="100vw"
            className="object-cover"
            priority
          />
        </div>
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-navy via-navy/70 to-navy/20" />
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-navy/85 via-transparent to-navy/25" />

        <div className="relative z-20 mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-20 w-full">
          <p className="font-mono text-xs tracking-widest2 uppercase text-gold mb-4">
            About Us
          </p>
          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-semibold leading-[0.95] tracking-tight max-w-[10ch] sm:max-w-none">
            ABOUT US
          </h1>
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-20 grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-6 text-ink/85 leading-relaxed">
            <p>
              FABEC Hydraulics and Supply Company Limited is based in Port
              Harcourt, Rivers State, and supplies the hydraulic hose,
              fittings, and testing that oilfield service operations depend
              on to keep running. The work is straightforward in principle
              and unforgiving in practice. A hose that fails on location
              costs time, money, and can put people at risk. Every
              assembly that leaves our shop is built and tested with that
              in mind.
            </p>
            <p>
              The company is led by an owner with over 25 years of hands-on
              experience in the hydraulics and fluid power industry.
              That experience shows up in the details: the right hose
              for the pressure and fluid involved, fittings that are
              actually rated for the job, and a pressure test that means
              something because it was done properly.
            </p>
            <p>
              We work with oilfield service operators, including
              Schlumberger and Halliburton, supplying hose and fittings
              built to the standards their operations require.
            </p>
          </div>

          <div className="space-y-5">
            <SpecPlate eyebrow="Experience" title="25+ Years">
              Hands-on experience in hydraulics and fluid power,
              across the full range of oilfield service demands.
            </SpecPlate>
            <SpecPlate eyebrow="Location" title="Port Harcourt, NG">
              Based in Rivers State, positioned to serve oilfield
              operations across the Niger Delta.
            </SpecPlate>
          </div>
        </div>
      </section>

      <section className="bg-navy2 border-t border-white/10">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-14 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-6">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-cream text-center sm:text-left">
            Want to know more about what we can supply?
          </h2>
          <Link
            href="/services"
            className="w-full sm:w-auto text-center bg-gold hover:bg-goldmuted text-navy font-display uppercase tracking-widest2 text-sm px-7 py-3.5 transition-colors whitespace-nowrap"
          >
            View Services
          </Link>
        </div>
      </section>
    </>
  );
}
